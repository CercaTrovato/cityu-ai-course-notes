import {courses, topics, moduleTitles, phaseLabels, modes, wordExplanation} from './term-study-data.mjs';
import {scoreSpelling} from './term-study-model.mjs';
import {browserTermStorage, checkpointEntries, restoreCheckpoints, termSync} from './term-study-storage.mjs';

const phasePrompts = {
  look: '看词 · 先熟悉词义与课件语境',
  enCn: '英 → 中 · 选出对应的中文术语',
  cnEn: '中 → 英 · 选出对应的英文术语',
  spell: '拼写 · 按中文提示默写英文术语'
};

export async function mountTermStudy(root, adapter = browserTermStorage(), requestedCourse) {
  root.id = 'cityu-term-study';
  root.innerHTML = `
  <header class="ts-top">
    <div class="ts-top-left">
      <button class="ts-ghost ts-back" type="button" data-action="back-to-board">← 期末复习</button>
      <h1>术语检查</h1>
      <div class="ts-segment" role="group" aria-label="课程">
        <button type="button" data-course="AC6761">AC6761</button>
        <button type="button" data-course="IS5113" aria-pressed="true">IS5113</button>
      </div>
    </div>
    <div class="ts-top-right">
      <span class="ts-sync" data-sync data-sync-state="ok" role="status"></span>
      <button class="ts-ghost ts-retry-sync" type="button" data-action="sync" hidden>重试保存</button>
      <button class="ts-ghost" type="button" data-view="history">练习历史</button>
    </div>
  </header>
  <div class="ts-mobile-bar" aria-label="移动端快捷导航">
    <button class="ts-mobile-trigger" type="button" data-action="menu" aria-controls="ts-sidebar" aria-expanded="false">
      <span class="ts-mobile-meta" data-mobile-meta>节点</span>
      <strong class="ts-mobile-title" data-mobile-title>复习节点</strong>
      <span class="ts-chevron" aria-hidden="true">▾</span>
    </button>
    <button class="ts-mobile-mistakes" type="button" data-view="mistakes" aria-label="错词复习">
      <span>错词</span>
      <span class="ts-pill-count" data-mobile-count>0</span>
    </button>
  </div>
  <div class="ts-layout">
    <div class="ts-backdrop" data-action="close-menu" aria-hidden="true"></div>
    <nav class="ts-sidebar" id="ts-sidebar" aria-label="复习节点">
      <div class="ts-sheet-head">
        <strong>选择复习节点</strong>
        <button type="button" class="ts-ghost ts-sheet-close" data-action="close-menu" aria-label="关闭节点列表">关闭 ✕</button>
      </div>
      <div class="ts-views" role="group" aria-label="练习入口">
        <button type="button" data-view="study" aria-pressed="true">按节点学习</button>
        <button type="button" data-view="mistakes">错词复习 <span class="ts-pill-count" data-count>0</span></button>
      </div>
      <div class="ts-rail-head">
        <label for="ts-search">复习顺序</label>
        <span class="ts-muted" data-course-progress></span>
      </div>
      <input id="ts-search" type="search" placeholder="查节点或中英术语…" aria-label="查找节点或术语">
      <ol class="ts-nodes" data-nodes></ol>
    </nav>
    <div class="ts-main" data-workspace></div>
  </div>`;

  const state = {course:'IS5113', selected:{AC6761:'statements', IS5113:'gdpr'}, settings:{}, rounds:{}, attempts:[]};
  let historyCursor = null;
  let latest = [];
  let hasLoaded = false;
  let fetchingHistory = false;
  let view = 'study';
  let retry = null;
  let motion = '';
  let resumedBanner = false;

  const nodes = root.querySelector('[data-nodes]');
  const main = root.querySelector('[data-workspace]');
  const search = root.querySelector('#ts-search');
  const mobileTrigger = root.querySelector('[data-action="menu"]');
  const mobileMeta = root.querySelector('[data-mobile-meta]');
  const mobileTitle = root.querySelector('[data-mobile-title]');
  const courseProgress = root.querySelector('[data-course-progress]');
  const shell = root.querySelector('.ts-layout');
  const syncEl = root.querySelector('[data-sync]');
  const syncRetryBtn = root.querySelector('[data-action="sync"]');
  const expandedModules = new Set();
  const previous = new Map();

  function setSyncLabel(status) {
    syncEl.dataset.syncState = status === 'saving' ? 'saving' : status === 'error' ? 'error' : 'ok';
    syncEl.textContent = status === 'saving' ? '保存中…' : status === 'error' ? '待重试保存' :
      adapter.kind === 'browser' ? '保存在此浏览器' : status === 'init' ? '当前账号 · 私人记录' : '云端已保存';
    syncRetryBtn.hidden = status !== 'error';
  }

  const sync = termSync(adapter, setSyncLabel);

  function persist(attempt) {
    const changes = checkpointEntries(state).filter(([key, value]) => {
      const serialized = JSON.stringify(value);
      if (previous.get(key) === serialized) return false;
      previous.set(key, serialized);
      return true;
    });
    sync.enqueue(changes, attempt);
  }

  const escape = (text) => String(text).replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const newRound = () => ({id:crypto.randomUUID(), step:0, index:0, feedback:null, answered:0, correct:0});
  const currentTopic = () => topics[state.selected[state.course]];
  const currentMode = () => state.settings[currentTopic().id] || 'full';
  const roundKey = () => `${currentTopic().id}/${currentMode()}`;
  const activeRound = () => state.rounds[roundKey()] || (state.rounds[roundKey()] = newRound());
  const sizeTier = (text) => text.length > 34 ? 'long' : text.length > 20 ? 'mid' : 'short';

  function pending() {
    const seen = new Map();
    for (const entry of [...state.attempts, ...latest].sort((a, b) => b.time - a.time)) {
      if (topics[entry.topic]?.course !== state.course) continue;
      const key = `${entry.topic}/${entry.word}/${entry.phase}`;
      if (!seen.has(key)) seen.set(key, entry);
    }
    return [...seen.values()].filter((entry) => !entry.ok);
  }

  function currentStreak() {
    let count = 0;
    for (const entry of state.attempts) {
      if (topics[entry.topic]?.course !== state.course) continue;
      if (!entry.ok) break;
      count++;
    }
    return count;
  }

  function topicState(topic) {
    const complete = Object.entries(state.rounds).some(([key, round]) => key.startsWith(`${topic.id}/`) && round.done);
    if (complete) return {kind:'done', label:'✓ 已练'};
    const mode = state.settings[topic.id] || 'full';
    const round = state.rounds[`${topic.id}/${mode}`];
    if (round && !round.done && (round.step > 0 || round.index > 0 || round.answered > 0)) {
      return {kind:'active', label:`第${round.step + 1}阶`};
    }
    return {kind:'idle', label:`${topic.words.length} 词`};
  }

  function currentQuestion() {
    if (view === 'retry') {
      const item = retry?.items[retry.index];
      return item ? {...item, topic:topics[item.topic], index:retry.index, total:retry.items.length, feedback:retry.feedback, id:retry.id} : null;
    }
    const topic = currentTopic();
    const round = activeRound();
    const phase = modes[currentMode()][round.step];
    if (!phase) return null;
    const word = phase === 'cnEn' ? (round.index + 1) % topic.words.length : round.index;
    return {topic, phase, word, index:round.index, total:topic.words.length, feedback:round.feedback, id:round.id};
  }

  function optionsFor(q) {
    const indexes = q.topic.words.map((_, index) => index).filter((index) => index !== q.word);
    const start = (q.index + q.topic.questionOrder + Number(q.phase === 'cnEn')) % indexes.length;
    const others = [...indexes.slice(start), ...indexes.slice(0, start)].slice(0, 3);
    const position = (q.index * 3 + q.topic.questionOrder + Number(q.phase === 'cnEn') * 2) % (others.length + 1);
    others.splice(position, 0, q.word);
    return others;
  }

  function markDiff(edits, side) {
    return edits.map((edit) => {
      const value = escape(edit[side]);
      if (!value) return side === 'from' && edit.kind === 'missing' ? '<span class="ts-caret" aria-hidden="true">‸</span>' : '';
      if (edit.kind === 'match') return value;
      return side === 'from' ? `<del class="ts-removed">${value}</del>` : `<ins class="ts-added">${value}</ins>`;
    }).join('');
  }

  function readSpellingResult(q, wordTuple, feedback) {
    if (!feedback) return '';
    const expected = wordTuple[1];
    const variants = wordTuple[2]?.length ? ` <span class="ts-muted">（亦可：${escape(wordTuple[2].join(' / '))}）</span>` : '';
    const edits = q.phase === 'spell' && feedback.label === '拼写有误' ? scoreSpelling(feedback.answer, wordTuple, q.topic).diff : null;
    const diff = edits ? `
      <div class="ts-diff-grid">
        <span class="ts-diff-key">你的拼写</span><span class="ts-diff-val" lang="en">${markDiff(edits, 'from')}</span>
        <span class="ts-diff-key">标准写法</span><span class="ts-diff-val" lang="en">${markDiff(edits, 'to')}</span>
      </div>` : `<p class="ts-expected">课内写法　<strong lang="en">${escape(expected)}</strong>${variants}</p>`;
    return `<div class="ts-feedback" ${feedback.ok ? '' : 'data-bad'} aria-live="polite">
      <div class="ts-feedback-head">
        <span class="ts-verdict-icon" aria-hidden="true">${feedback.ok ? '✓' : '✕'}</span>
        <strong>${escape(feedback.label)}${feedback.note ? ` · ${escape(feedback.note)}` : ''}</strong>
      </div>
      ${diff}
    </div>`;
  }

  function renderNodes() {
    const term = search.value.trim().toLowerCase();
    const current = currentTopic().id;
    const allCourseTopics = courses[state.course].map(([id]) => topics[id]);
    const doneCount = allCourseTopics.filter((t) => topicState(t).kind === 'done').length;
    const totalWords = allCourseTopics.reduce((sum, t) => sum + t.words.length, 0);
    courseProgress.textContent = `已练 ${doneCount}/${allCourseTopics.length} 组 · ${totalWords} 词`;

    const visible = allCourseTopics.filter((topic) =>
      `${topic.title} ${topic.reference} ${topic.order + 1} ${topic.words.map(([zh, en]) => `${zh} ${en}`).join(' ')}`.toLowerCase().includes(term));

    const topicRow = (topic) => {
      const st = topicState(topic);
      const isCurrent = topic.id === current && view === 'study';
      return `<li><button class="ts-node" type="button" data-topic="${topic.id}" ${isCurrent ? 'aria-current="step"' : ''}>
        <span class="ts-ordinal">${String(topic.order + 1).padStart(2, '0')}</span>
        <span class="ts-node-title">${escape(topic.title)}</span>
        <span class="ts-count" data-state="${st.kind}">${st.label}</span>
      </button></li>`;
    };

    const groups = state.course === 'IS5113' ? moduleTitles.map((title, index) => {
      const module = index + 1;
      const topicsInModule = visible.filter((topic) => topic.module === module);
      if (!topicsInModule.length) return '';
      const allInModule = allCourseTopics.filter((topic) => topic.module === module);
      const doneInModule = allInModule.filter((topic) => topicState(topic).kind === 'done').length;
      const opened = Boolean(term) || currentTopic().module === module || expandedModules.has(module);
      return `<li><details data-module="${module}" ${opened ? 'open' : ''}>
        <summary>
          <span class="ts-mod-arrow" aria-hidden="true">▸</span>
          <span class="ts-ordinal">M${String(module).padStart(2, '0')}</span>
          <span class="ts-mod-title">${escape(title)}</span>
          <span class="ts-mod-count">${doneInModule}/${allInModule.length}</span>
        </summary>
        <ol>${topicsInModule.map(topicRow).join('')}</ol></details></li>`;
    }).join('') : visible.map(topicRow).join('');

    nodes.innerHTML = groups || '<li class="ts-empty-nodes ts-muted">没有匹配的节点或术语</li>';
  }

  function renderHeading() {
    const topic = currentTopic();
    const mode = currentMode();
    const steps = modes[mode];
    const round = activeRound();
    const stepIndex = round.step;
    const totalNodes = courses[state.course].length;
    const resumeTag = resumedBanner && !round.done && (round.step > 0 || round.index > 0)
      ? '<span class="ts-resume-pill">已续接上次位置</span>' : '';
    const hasProgress = !round.done && (round.step > 0 || round.index > 0 || round.answered > 0);
    return `<div class="ts-heading">
      <div class="ts-heading-main">
        <p class="ts-eyebrow"><span>${escape(topic.reference)}</span> · <span>第 ${String(topic.order + 1).padStart(2, '0')}/${String(totalNodes).padStart(2, '0')} 组</span> · <span>${topic.words.length} 词</span>${resumeTag}</p>
        <h2>${escape(topic.title)}</h2>
      </div>
      <div class="ts-heading-tools">
        ${hasProgress ? '<button type="button" class="ts-ghost ts-restart-inline" data-action="restart" title="从第 1 阶重新开始本节点">重练本组</button>' : ''}
        <div class="ts-segment ts-mode" role="group" aria-label="练习模式">
          <button type="button" data-mode="full" aria-pressed="${mode === 'full'}" title="看词 → 英选中 → 中选英 → 拼写">完整模式</button>
          <button type="button" data-mode="simple" aria-pressed="${mode === 'simple'}" title="英选中 → 中选英">极简模式</button>
        </div>
      </div>
    </div>
    <ol class="ts-steps" aria-label="练习阶段">${steps.map((phase, index) => {
      const current = index === stepIndex;
      const done = index < stepIndex;
      return `<li class="ts-step" ${current ? 'aria-current="step"' : done ? 'data-done' : ''}>
        <span class="ts-step-num" aria-hidden="true">${done ? '✓' : index + 1}</span>
        <span class="ts-step-label">${phaseLabels[phase]}</span>
        ${current ? `<span class="ts-step-pos">${round.index + 1}/${topic.words.length}</span>` : ''}
      </li>`;
    }).join('')}</ol>`;
  }

  function advanceLabel(q) {
    const last = q.index === q.total - 1;
    if (view === 'retry') return last ? '完成错词重练' : '下一道错词';
    if (!last) return q.phase === 'look' ? '下一张' : '继续';
    const nextPhase = modes[currentMode()][activeRound().step + 1];
    return nextPhase ? `进入${phaseLabels[nextPhase]}` : '查看本组成果';
  }

  function renderActivity(q) {
    const word = q.topic.words[q.word];
    const result = q.feedback;
    const progress = q.index + Number(Boolean(result));
    const pct = Math.round((progress / q.total) * 100);
    const streak = currentStreak();
    const nextText = advanceLabel(q);
    const phaseArrival = motion === 'phase-up'
      ? `<div class="ts-phase-toast" role="status">进入新阶段：<strong>${phaseLabels[q.phase]}</strong></div>` : '';

    const status = `<div class="ts-status">
      <span class="ts-phase-tag">${view === 'retry' ? `${escape(q.topic.title)} · ${phaseLabels[q.phase]}` : phasePrompts[q.phase]}</span>
      <div class="ts-status-right">
        ${streak >= 2 ? `<span class="ts-streak" title="当前课程连续答对">连对 ${streak}</span>` : ''}
        <span class="ts-counter">${q.index + 1} / ${q.total}</span>
      </div>
    </div>
    <div class="ts-meter" aria-hidden="true"><span class="ts-meter-fill" style="width:${pct}%"></span></div>
    <progress class="ts-sr-only" aria-label="当前阶段进度" value="${progress}" max="${q.total}"></progress>`;

    let cardBody = '';
    let dockBody = '';
    let dockKind = 'actions';

    if (q.phase === 'look') {
      const variants = word[2]?.length ? `<p class="ts-variants">兼容写法：<span lang="en">${escape(word[2].join(' · '))}</span></p>` : '';
      cardBody = `<div class="ts-flash">
        <p class="ts-word" data-size="${sizeTier(word[1])}" lang="en">${escape(word[1])}</p>
        ${variants}
        <div class="ts-flash-divider" aria-hidden="true"></div>
        <p class="ts-definition" lang="zh-CN">${escape(word[0])}</p>
      </div>`;
      dockBody = `<div class="ts-dock-row">
        <button type="button" class="ts-secondary" data-action="back-card" ${q.index === 0 ? 'disabled' : ''}>← 上一张</button>
        <span class="ts-kbd-hint" aria-hidden="true"><kbd>Space</kbd> / <kbd>Enter</kbd> 翻卡</span>
        <button type="button" class="ts-primary" data-action="advance">${nextText} →</button>
      </div>`;
    } else if (q.phase === 'spell') {
      cardBody = `<div class="ts-prompt-block">
        <p class="ts-word" data-size="${sizeTier(word[0])}" lang="zh-CN">${escape(word[0])}</p>
      </div>
      <label class="ts-field" for="ts-spell-input">
        <span class="ts-field-head"><span>默写完整英文术语</span><span class="ts-muted">大小写与连字符不限</span></span>
        <input id="ts-spell-input" type="text" data-spell autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="done" maxlength="120" placeholder="输入英文术语后按 Enter…" ${result ? `readonly value="${escape(result.answer)}" data-outcome="${result.ok ? 'ok' : 'bad'}"` : 'required'}>
      </label>
      ${readSpellingResult(q, word, result)}`;

      if (result) {
        dockKind = 'verdict';
        dockBody = `<div class="ts-verdict-row" data-verdict="${result.ok ? 'ok' : 'bad'}">
          <div class="ts-verdict-summary">
            <span class="ts-verdict-badge">${result.ok ? '✓ 拼写正确' : `✕ ${escape(result.label)}`}</span>
            <span class="ts-verdict-sub">${result.ok ? '可对照右侧释义巩固' : '已记入错词复习'}</span>
          </div>
          <button type="button" class="ts-primary" data-action="advance">${nextText} → <kbd aria-hidden="true">Enter</kbd></button>
        </div>`;
      } else {
        dockBody = `<div class="ts-dock-row">
          <button type="button" class="ts-secondary" data-action="reveal">看答案</button>
          <span class="ts-kbd-hint" aria-hidden="true"><kbd>Enter</kbd> 检查拼写</span>
          <button type="button" class="ts-primary" data-action="check">检查拼写</button>
        </div>`;
      }
    } else {
      const promptSide = q.phase === 'enCn' ? 1 : 0;
      const answerSide = 1 - promptSide;
      const promptText = word[promptSide];
      cardBody = `<div class="ts-prompt-block">
        <p class="ts-word" data-size="${sizeTier(promptText)}" lang="${promptSide === 1 ? 'en' : 'zh-CN'}">${escape(promptText)}</p>
      </div>
      <div class="ts-options" role="group" aria-label="${promptSide === 1 ? '中文选项' : '英文选项'}">${optionsFor(q).map((option, index) => {
        const optionText = q.topic.words[option][answerSide];
        const isRight = Boolean(result) && option === q.word;
        const isWrong = Boolean(result) && option === result.choice && !result.ok;
        const stateAttr = isRight ? 'data-result="right"' : isWrong ? 'data-result="wrong"' : result ? 'data-result="dim"' : '';
        const badgeChar = isRight ? '✓' : isWrong ? '✕' : String(index + 1);
        const tag = isRight ? '<span class="ts-option-tag">正确答案</span>' : isWrong ? '<span class="ts-option-tag">你的选择</span>' : '';
        return `<button type="button" class="ts-option" data-choice="${option}" ${result ? 'disabled' : ''} ${stateAttr}>
          <span class="ts-key" aria-hidden="true">${badgeChar}</span>
          <span class="ts-option-text" lang="${answerSide === 1 ? 'en' : 'zh-CN'}">${escape(optionText)}</span>
          ${tag}
        </button>`;
      }).join('')}</div>`;

      if (result) {
        dockKind = 'verdict';
        dockBody = `<div class="ts-verdict-row" data-verdict="${result.ok ? 'ok' : 'bad'}" aria-live="polite">
          <div class="ts-verdict-summary">
            <span class="ts-verdict-badge">${result.ok ? '✓ 答对了' : '✕ 选错了'}</span>
            <span class="ts-verdict-sub">${result.ok ? '右侧已展开中英讲义' : '已加入错词复习，请核对讲义'}</span>
          </div>
          <button type="button" class="ts-primary" data-action="advance">${nextText} → <kbd aria-hidden="true">Enter</kbd></button>
        </div>`;
      } else {
        dockKind = 'hint';
        dockBody = `<div class="ts-dock-hint" aria-hidden="true">数字键 <kbd>1</kbd>–<kbd>4</kbd> 直接作答，答后按 <kbd>Enter</kbd> 或 <kbd>Space</kbd> 下一题</div>`;
      }
    }

    const showExplanation = q.phase === 'look' || Boolean(result);
    const description = showExplanation ? wordExplanation(q.topic, q.word) : null;
    const gloss = description ? `<aside class="ts-gloss" aria-label="中英解释" ${motion === 'answer-ok' || motion === 'answer-bad' ? 'data-reveal' : ''}>
      <div class="ts-gloss-head">
        <h3>中英解释</h3>
        ${description[2] ? `<span class="ts-cite">课件 ${escape(description[2])}</span>` : `<span class="ts-cite">${escape(q.topic.course)} 术语</span>`}
      </div>
      <p class="ts-gloss-cn" lang="zh-CN">${escape(description[0])}</p>
      <div class="ts-gloss-divider" aria-hidden="true"></div>
      <p class="ts-gloss-en" lang="en">${escape(description[1])}</p>
      ${word[2]?.length ? `<p class="ts-gloss-alt">兼容拼写：<span lang="en">${escape(word[2].join(' / '))}</span></p>` : ''}
    </aside>` : `<aside class="ts-gloss ts-gloss-locked" aria-hidden="true">
      <div class="ts-gloss-head">
        <h3>中英解释</h3>
        <span class="ts-cite">答题后揭晓</span>
      </div>
      <p class="ts-locked-copy">先完成本题作答，提交后在此处原地展开双语释义与课件页码，题卡位置不会跳动。</p>
      <div class="ts-shortcut-list">
        ${q.phase === 'spell'
          ? '<span><kbd>Enter</kbd> 检查拼写</span><span><kbd>Enter</kbd> 下一题</span>'
          : '<span><kbd>1</kbd>–<kbd>4</kbd> 选择选项</span><span><kbd>Enter</kbd> / <kbd>Space</kbd> 下一题</span>'}
      </div>
    </aside>`;

    return `<div class="ts-activity" ${motion ? `data-motion="${motion}"` : ''}>
      <article class="ts-card" data-card tabindex="-1" data-phase="${q.phase}">
        ${phaseArrival}
        ${status}
        ${cardBody}
      </article>
      <footer class="ts-action-dock" data-dock="${dockKind}">${dockBody}</footer>
      ${gloss}
    </div>`;
  }

  function renderReview() {
    const q = currentQuestion();
    const title = view === 'retry'
      ? `<div class="ts-heading">
          <div class="ts-heading-main">
            <p class="ts-eyebrow">${escape(state.course)} · 错题靶向巩固</p>
            <h2>错词重练</h2>
          </div>
          <button type="button" class="ts-ghost" data-view="study">返回节点学习</button>
        </div>`
      : renderHeading();

    if (q) return `${title}${renderActivity(q)}`;

    const completed = view === 'retry' ? retry : activeRound();
    const nextId = courses[state.course][currentTopic().order + 1]?.[0];
    const nextTopic = nextId ? topics[nextId] : null;
    const mistakeCount = pending().length;
    const accuracy = completed.answered ? Math.round((completed.correct / completed.answered) * 100) : 100;
    return `${title}<article class="ts-card ts-complete-card" data-card tabindex="-1">
      <p class="ts-eyebrow">${view === 'retry' ? '错词重练结算' : `${escape(currentTopic().title)} · 本轮完成`}</p>
      <h3>${view === 'retry' ? '本轮错词重练已完成' : '本节点本轮练习完成'}</h3>
      <div class="ts-score-strip">
        <div class="ts-score-metric"><strong>${completed.correct} / ${completed.answered}</strong><span>答对题数</span></div>
        <div class="ts-score-metric"><strong>${accuracy}%</strong><span>本轮正确率</span></div>
        <div class="ts-score-metric"><strong>${mistakeCount}</strong><span>当前待复习错词</span></div>
      </div>
      <div class="ts-row">
        ${view === 'study' && nextTopic ? `<button class="ts-primary" type="button" data-topic="${nextId}">练下一组：${escape(nextTopic.title)} →</button>` : ''}
        ${mistakeCount ? `<button class="${view === 'retry' || !nextTopic ? 'ts-primary' : 'ts-secondary'}" type="button" data-action="retry">立即重刷 ${mistakeCount} 道错题</button>` : ''}
        ${view === 'study' ? '<button class="ts-secondary" type="button" data-action="restart">重练本节点</button>' : '<button class="ts-secondary" type="button" data-view="study">返回节点练习</button>'}
        <button class="ts-ghost" type="button" data-view="history">查看练习历史</button>
      </div>
    </article>`;
  }

  function renderRecords() {
    const mistakes = view === 'mistakes';
    const entries = mistakes ? pending() : state.attempts.filter((entry) => topics[entry.topic]?.course === state.course);
    const groups = new Map();
    if (!mistakes) {
      for (const entry of entries) {
        if (!groups.has(entry.round)) groups.set(entry.round, []);
        groups.get(entry.round).push(entry);
      }
    }

    function attemptLine(entry) {
      const topic = topics[entry.topic];
      const word = topic.words[entry.word];
      const expected = word[entry.phase === 'enCn' ? 0 : 1];
      const desc = wordExplanation(topic, entry.word);
      return `<div class="ts-attempt-detail">
        <p><span class="ts-attempt-badge" data-ok="${entry.ok}">${entry.ok ? '✓' : '✕'} ${phaseLabels[entry.phase]} · ${escape(entry.label)}</span></p>
        <p>你的作答：<strong>${escape(entry.answer || '—')}</strong></p>
        <p>标准答案：<strong>${escape(expected)}</strong></p>
        ${desc ? `<p class="ts-muted">${escape(desc[0])} ${desc[2] ? `（课件 ${escape(desc[2])}）` : ''}</p>` : ''}
      </div>`;
    }

    const rows = mistakes
      ? entries.map((entry) => {
          const topic = topics[entry.topic];
          const word = topic.words[entry.word];
          return `<details class="ts-record-item">
            <summary>
              <span class="ts-record-term"><strong>${escape(word[0])}</strong> <span class="ts-muted" lang="en">${escape(word[1])}</span></span>
              <span class="ts-record-meta">${escape(topic.title)} · ${phaseLabels[entry.phase]}</span>
            </summary>
            ${attemptLine(entry)}
          </details>`;
        })
      : [...groups.values()].map((group) => {
          const timestamp = new Date(group[0].time).toLocaleString('zh-CN', {timeZone:'Asia/Shanghai', month:'short', day:'numeric', hour:'2-digit', minute:'2-digit'});
          const label = group[0].mode === 'retry' ? '错词重练' : group[0].mode === 'simple' ? '极简模式' : '完整模式';
          const rightCount = group.filter((entry) => entry.ok).length;
          return `<details class="ts-record-item">
            <summary>
              <span class="ts-record-term"><strong>${escape(topics[group[0].topic].title)}</strong> <span class="ts-muted">${label} · ${timestamp}</span></span>
              <span class="ts-record-score">${rightCount}/${group.length} 正确</span>
            </summary>
            <div class="ts-record-children">${group.slice().reverse().map(attemptLine).join('')}</div>
          </details>`;
        });

    const uniqueMistakeTopics = mistakes ? new Set(entries.map((e) => e.topic)).size : 0;
    const heroAction = mistakes && entries.length ? `
      <div class="ts-mistakes-banner">
        <div>
          <strong>当前待攻克 ${entries.length} 道错题</strong>
          <p class="ts-muted">分布在 ${uniqueMistakeTopics} 个节点；答对后自动移出待复习清单</p>
        </div>
        <button class="ts-primary" type="button" data-action="retry">立即重刷 ${entries.length} 题 →</button>
      </div>` : '';

    return `<div class="ts-heading">
      <div class="ts-heading-main">
        <p class="ts-eyebrow">${escape(state.course)} · ${mistakes ? '错题靶向清单' : '作答归档记录'}</p>
        <h2>${mistakes ? '错词复习' : '练习历史'}</h2>
      </div>
      <button type="button" class="ts-secondary" data-view="study">← 返回节点练习</button>
    </div>
    <article class="ts-card ts-records-card" data-card tabindex="-1">
      ${heroAction}
      ${entries.length ? `<div class="ts-history">${rows.join('')}</div>` : `<div class="ts-empty-state"><p>${mistakes ? '太棒了，当前课程没有待复习的错词。' : '完成作答后，每轮练习记录会显示在这里。'}</p><button type="button" class="ts-primary" data-view="study">开始按节点刷词 →</button></div>`}
      ${!mistakes && historyCursor ? `<div class="ts-row"><button type="button" class="ts-secondary" data-action="older">查看更早的记录</button></div>` : ''}
    </article>`;
  }

  function scrollActiveNodeIntoView() {
    const activeNode = nodes.querySelector('[aria-current="step"]');
    if (!activeNode) return;
    const containerRect = nodes.getBoundingClientRect();
    const itemRect = activeNode.getBoundingClientRect();
    if (containerRect.height > 0 && (itemRect.top < containerRect.top || itemRect.bottom > containerRect.bottom)) {
      activeNode.scrollIntoView({block:'nearest'});
    }
  }

  function setMenu(open) {
    shell.toggleAttribute('data-menu', open);
    mobileTrigger.setAttribute('aria-expanded', String(open));
    if (open) requestAnimationFrame(scrollActiveNodeIntoView);
  }

  function syncFocusAfterRender(targetKind) {
    requestAnimationFrame(() => {
      if (!root.isConnected) return;
      if (targetKind === 'spell') {
        const input = main.querySelector('[data-spell]:not([readonly])');
        if (input) {
          input.focus({preventScroll:true});
          return;
        }
      }
      if (targetKind === 'card') {
        main.querySelector('[data-card]')?.focus({preventScroll:true});
      }
    });
  }

  function render() {
    const topic = currentTopic();
    const mistakeCount = pending().length;
    root.querySelectorAll('[data-course]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.course === state.course));
    });
    root.querySelectorAll('.ts-top [data-view], .ts-views [data-view], .ts-mobile-bar [data-view]').forEach((button) => {
      const selected = view === 'retry' ? 'mistakes' : view;
      button.setAttribute('aria-pressed', String(button.dataset.view === selected));
    });

    const st = topicState(topic);
    mobileMeta.textContent = `${String(topic.order + 1).padStart(2, '0')}/${String(courses[state.course].length).padStart(2, '0')} · ${st.label}`;
    mobileTitle.textContent = topic.title;

    root.querySelectorAll('[data-count], [data-mobile-count]').forEach((badge) => {
      badge.textContent = String(mistakeCount);
      badge.toggleAttribute('data-alert', mistakeCount > 0);
    });

    renderNodes();
    main.innerHTML = `<div class="ts-work">${view === 'study' || view === 'retry' ? renderReview() : renderRecords()}</div>`;
    motion = '';
  }

  function record(q, feedback, answer, choice) {
    resumedBanner = false;
    const entry = {
      id:crypto.randomUUID(),
      topic:q.topic.id,
      word:q.word,
      phase:q.phase,
      round:q.id,
      mode:view === 'retry' ? 'retry' : currentMode(),
      time:Date.now(),
      ok:feedback.ok,
      label:feedback.label,
      answer
    };
    state.attempts.unshift(entry);
    const round = view === 'retry' ? retry : activeRound();
    round.feedback = {ok:feedback.ok, label:feedback.label, note:feedback.note ?? '', answer, choice:choice ?? null};
    round.answered++;
    if (feedback.ok) round.correct++;
    motion = feedback.ok ? 'answer-ok' : 'answer-bad';
    persist(entry);
    render();
    syncFocusAfterRender('card');
  }

  function checkSpelling(reveal = false) {
    const input = main.querySelector('[data-spell]');
    const q = currentQuestion();
    if (!input || !q || q.feedback) return;
    const typed = input.value.trim();
    if (!typed && !reveal) {
      input.reportValidity();
      input.focus();
      return;
    }
    const feedback = reveal ? {ok:false, label:'已查看答案'} : scoreSpelling(typed, q.topic.words[q.word], q.topic);
    record(q, feedback, typed);
  }

  function advance() {
    resumedBanner = false;
    let steppedPhase = false;
    if (view === 'retry') {
      retry.index++;
      retry.feedback = null;
    } else {
      const round = activeRound();
      round.index++;
      round.feedback = null;
      if (round.index === currentTopic().words.length) {
        round.index = 0;
        round.step++;
        round.done = round.step === modes[currentMode()].length;
        steppedPhase = !round.done;
      }
    }
    motion = steppedPhase ? 'phase-up' : 'card-next';
    persist();
    render();
    const nextQ = currentQuestion();
    syncFocusAfterRender(nextQ?.phase === 'spell' ? 'spell' : 'card');
  }

  function goBackCard() {
    const q = currentQuestion();
    if (view !== 'study' || !q || q.phase !== 'look' || q.index <= 0) return;
    resumedBanner = false;
    activeRound().index--;
    motion = 'card-prev';
    persist();
    render();
    syncFocusAfterRender('card');
  }

  function startRetry() {
    const items = pending();
    if (!items.length) return;
    resumedBanner = false;
    retry = {...newRound(), items};
    view = 'retry';
    motion = 'card-next';
    setMenu(false);
    render();
    const q = currentQuestion();
    syncFocusAfterRender(q?.phase === 'spell' ? 'spell' : 'card');
  }

  search.addEventListener('input', renderNodes);
  nodes.addEventListener('click', (event) => {
    const group = event.target.closest('summary')?.parentElement;
    if (!group?.matches('details[data-module]') || search.value.trim()) return;
    const module = Number(group.dataset.module);
    if (group.open) expandedModules.delete(module);
    else expandedModules.add(module);
  });

  function onKeyDown(event) {
    if (!root.isConnected) {
      window.removeEventListener('keydown', onKeyDown);
      return;
    }
    if (!hasLoaded || event.isComposing || event.keyCode === 229 || event.altKey || event.ctrlKey || event.metaKey) return;
    if (document.querySelector('dialog[open], #file-panel:not([hidden])')) return;

    if (event.key === 'Escape') {
      if (shell.hasAttribute('data-menu')) {
        event.preventDefault();
        setMenu(false);
        mobileTrigger.focus({preventScroll:true});
        return;
      }
      if (event.target === search && search.value) {
        event.preventDefault();
        search.value = '';
        renderNodes();
        return;
      }
    }

    const target = event.target instanceof Element ? event.target : null;
    if (target?.matches('input:not([data-spell]), textarea, select')) return;

    const q = (view === 'study' || view === 'retry') ? currentQuestion() : null;

    if (target?.matches('[data-spell]')) {
      if (event.key === 'Enter') {
        event.preventDefault();
        event.stopPropagation();
        if (q && !q.feedback) checkSpelling(false);
        else if (q?.feedback) advance();
      }
      return;
    }

    const focusedControl = target?.closest('button, summary, a');
    const isNeutralOrAdvance = !focusedControl || focusedControl.dataset.action === 'advance';

    if (q) {
      if (q.phase === 'look') {
        if ((event.key === ' ' || event.key === 'Enter') && isNeutralOrAdvance) {
          event.preventDefault();
          advance();
          return;
        }
        if (event.key === 'ArrowRight') {
          event.preventDefault();
          advance();
          return;
        }
        if (event.key === 'ArrowLeft' && q.index > 0) {
          event.preventDefault();
          goBackCard();
          return;
        }
        return;
      }

      if (!q.feedback && (q.phase === 'enCn' || q.phase === 'cnEn') && /^[1-4]$/.test(event.key)) {
        const choiceBtn = main.querySelectorAll('[data-choice]:enabled')[Number(event.key) - 1];
        if (choiceBtn) {
          event.preventDefault();
          choiceBtn.click();
        }
        return;
      }

      if (q.feedback && (event.key === 'Enter' || event.key === ' ' || event.key === 'ArrowRight') && isNeutralOrAdvance) {
        event.preventDefault();
        advance();
        return;
      }
      return;
    }

    if (event.key === 'Enter' && !focusedControl) {
      if (view === 'mistakes' && pending().length) {
        event.preventDefault();
        startRetry();
      } else if (view === 'study' || view === 'retry') {
        const primary = main.querySelector('.ts-complete-card .ts-primary');
        if (primary) {
          event.preventDefault();
          primary.click();
        }
      }
    }
  }

  window.addEventListener('keydown', onKeyDown);

  root.addEventListener('click', (event) => {
    const closeBackdrop = event.target.closest('[data-action="close-menu"]');
    if (closeBackdrop) {
      setMenu(false);
      return;
    }
    const button = event.target.closest('button');
    if (!button || button.disabled) return;
    const {action, course, topic, mode, choice, view:destination} = button.dataset;

    if (action === 'back-to-board') {
      document.querySelector('[data-global="review"]')?.click();
      return;
    }
    if (action === 'load') { void load(); return; }
    if (action === 'sync') { void sync.flush(); return; }
    if (action === 'older') { void older(button); return; }
    if (!hasLoaded) return;

    if (action === 'menu') {
      setMenu(!shell.hasAttribute('data-menu'));
      return;
    }
    if (choice !== undefined) {
      const q = currentQuestion();
      if (!q || q.feedback) return;
      const chosen = Number(choice);
      const ok = chosen === q.word;
      record(q, {ok, label:ok ? '答对了' : '选错了'}, q.topic.words[chosen][q.phase === 'enCn' ? 0 : 1], chosen);
      return;
    }
    if (action === 'check' || action === 'reveal') {
      checkSpelling(action === 'reveal');
      return;
    }
    if (action === 'advance') {
      advance();
      return;
    }
    if (action === 'back-card') {
      goBackCard();
      return;
    }
    if (action === 'retry') {
      startRetry();
      return;
    }

    resumedBanner = false;
    if (course) {
      state.course = course;
      view = 'study';
      search.value = '';
      motion = 'card-next';
    }
    if (topic) {
      state.selected[state.course] = topic;
      view = 'study';
      motion = 'card-next';
      setMenu(false);
    }
    if (destination) {
      view = destination;
      setMenu(false);
    }
    if (mode) {
      state.settings[currentTopic().id] = mode;
      motion = 'card-next';
    }
    if (action === 'restart') {
      state.rounds[roundKey()] = newRound();
      motion = 'card-next';
    }

    if (course || topic || mode || action === 'restart') persist();
    render();

    if (course || topic || action === 'restart' || destination === 'study') {
      const q = currentQuestion();
      syncFocusAfterRender(q?.phase === 'spell' ? 'spell' : 'card');
      requestAnimationFrame(scrollActiveNodeIntoView);
    } else if (mode) {
      main.querySelector(`[data-mode="${mode}"]`)?.focus({preventScroll:true});
    }
  });

  async function older(button) {
    if (fetchingHistory || !historyCursor) return;
    fetchingHistory = true;
    button.disabled = true;
    try {
      const page = await adapter.read(historyCursor);
      const seen = new Set(state.attempts.map(({id}) => id));
      state.attempts.push(...page.attempts.filter(({id}) => !seen.has(id)));
      historyCursor = page.before;
      render();
    } catch {
      button.textContent = '读取失败，重新加载';
      button.disabled = false;
    } finally {
      fetchingHistory = false;
    }
  }

  async function load() {
    main.innerHTML = '<div class="ts-loading" role="status">正在读取术语练习…</div>';
    try {
      const saved = await adapter.read();
      if (!root.isConnected) return;
      restoreCheckpoints(state, saved.checkpoints);
      latest = saved.latest;
      state.attempts = saved.attempts;
      historyCursor = saved.before;
      for (const [key, value] of checkpointEntries(state)) previous.set(key, JSON.stringify(value));
      if (Object.hasOwn(courses, requestedCourse)) state.course = requestedCourse;
      const initialRound = activeRound();
      resumedBanner = !initialRound.done && (initialRound.step > 0 || initialRound.index > 0);
      hasLoaded = true;
      setSyncLabel('init');
      render();
      const q = currentQuestion();
      syncFocusAfterRender(q?.phase === 'spell' && !q.feedback ? 'spell' : 'card');
      requestAnimationFrame(scrollActiveNodeIntoView);
    } catch {
      if (root.isConnected) {
        main.innerHTML = '<div class="ts-card"><p role="alert">暂时无法读取练习进度。</p><div class="ts-row"><button type="button" class="ts-primary" data-action="load">重试读取</button></div></div>';
      }
    }
  }

  await load();
}
