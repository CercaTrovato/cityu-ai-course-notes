import {courses, topics, courseMeta, courseModules, phaseLabels, modes, wordExplanation} from './term-study-data.mjs';
import {scoreSpelling} from './term-study-model.mjs';
import {browserTermStorage, checkpointEntries, restoreCheckpoints, termSync} from './term-study-storage.mjs';

const phasePrompts = {
  look: '看词 · 先熟悉词义与英文应试表达',
  enCn: '英 → 中 · 选出对应的中文统一译名',
  cnEn: '中 → 英 · 选出对应的英文考场术语',
  spell: '拼写 · 按中文提示默写英文术语'
};

const courseOrder = ['AC6761', 'IS6400', 'IS5113', 'EF5560', 'IS5542'];

export async function mountTermStudy(root, adapter = browserTermStorage(), requestedCourse) {
  root.id = 'cityu-term-study';
  const escape = (text) => String(text ?? '').replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

  const courseButtons = courseOrder.filter((code) => Object.hasOwn(courses, code)).map((code) => {
    const meta = courseMeta[code] || {short: code, name: code};
    return `<button type="button" data-course="${code}" aria-pressed="false" title="${escape(meta.name)}（考试 ${escape(meta.exam || '')}）">
      <span class="ts-c-code">${escape(code)}</span>
      <span class="ts-c-short">${escape(meta.short)}</span>
    </button>`;
  }).join('');

  root.innerHTML = `
  <header class="ts-top">
    <div class="ts-top-left">
      <button class="ts-ghost ts-back" type="button" data-action="back-to-board">← 期末复习</button>
      <div class="ts-brand-title">
        <h1>术语百词斩</h1>
        <span class="ts-brand-tag">五课应试版</span>
      </div>
    </div>
    <div class="ts-segment ts-course-tabs" role="group" aria-label="课程切换">
      ${courseButtons}
    </div>
    <div class="ts-top-right">
      <span class="ts-sync" data-sync data-sync-state="ok" role="status"></span>
      <button class="ts-ghost ts-retry-sync" type="button" data-action="sync" hidden>重试保存</button>
      <button class="ts-ghost" type="button" data-view="slashed">已斩词库 <span class="ts-pill-count" data-slashed-top>0</span></button>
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
    <button class="ts-mobile-mistakes" type="button" data-view="slashed" aria-label="已斩词库">
      <span>已斩</span>
      <span class="ts-pill-count" data-mobile-slashed>0</span>
    </button>
  </div>
  <div class="ts-layout">
    <div class="ts-backdrop" data-action="close-menu" aria-hidden="true"></div>
    <nav class="ts-sidebar" id="ts-sidebar" aria-label="复习节点">
      <div class="ts-sheet-head">
        <strong>选择章节与词组</strong>
        <button type="button" class="ts-ghost ts-sheet-close" data-action="close-menu" aria-label="关闭节点列表">关闭 ✕</button>
      </div>
      <div class="ts-course-brief" data-course-brief></div>
      <div class="ts-views" role="group" aria-label="练习入口">
        <button type="button" data-view="study" aria-pressed="true">按讲刷词</button>
        <button type="button" data-view="mistakes">错词 <span class="ts-pill-count" data-count>0</span></button>
        <button type="button" data-view="slashed">已斩 <span class="ts-pill-count" data-slashed-rail>0</span></button>
      </div>
      <div class="ts-rail-head">
        <label for="ts-search">章节与词组</label>
        <span class="ts-muted" data-course-progress></span>
      </div>
      <input id="ts-search" type="search" placeholder="搜章节或中英术语…" aria-label="查找章节或术语">
      <ol class="ts-nodes" data-nodes></ol>
    </nav>
    <div class="ts-main" data-workspace></div>
  </div>`;

  const defaultSelected = Object.fromEntries(Object.entries(courses).map(([code, rows]) => [code, rows[0][0]]));
  if (topics.statements) defaultSelected.AC6761 = 'statements';
  if (topics.gdpr) defaultSelected.IS5113 = 'gdpr';

  const state = {course:'IS5113', selected:defaultSelected, settings:{}, rounds:{}, ignored:{}, attempts:[]};
  let historyCursor = null;
  let latest = [];
  let hasLoaded = false;
  let fetchingHistory = false;
  let view = 'study';
  let sideTab = 'matrix';
  let retry = null;
  let motion = '';
  let resumedBanner = false;
  let spellHintShown = false;
  let undoSlash = null;

  const nodes = root.querySelector('[data-nodes]');
  const main = root.querySelector('[data-workspace]');
  const search = root.querySelector('#ts-search');
  const mobileTrigger = root.querySelector('[data-action="menu"]');
  const mobileMeta = root.querySelector('[data-mobile-meta]');
  const mobileTitle = root.querySelector('[data-mobile-title]');
  const courseProgress = root.querySelector('[data-course-progress]');
  const courseBrief = root.querySelector('[data-course-brief]');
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
    if (changes.length || attempt) sync.enqueue(changes, attempt);
  }

  const newRound = () => ({id:crypto.randomUUID(), step:0, index:0, feedback:null, answered:0, correct:0});
  const currentTopic = () => {
    const chosenId = state.selected[state.course];
    if (chosenId && topics[chosenId]?.course === state.course) return topics[chosenId];
    const fallback = courses[state.course][0][0];
    state.selected[state.course] = fallback;
    return topics[fallback];
  };
  const currentMode = () => state.settings[currentTopic().id] || 'full';
  const roundKey = () => `${currentTopic().id}/${currentMode()}`;
  const activeRound = () => state.rounds[roundKey()] || (state.rounds[roundKey()] = newRound());
  const sizeTier = (text) => text.length > 34 ? 'long' : text.length > 20 ? 'mid' : 'short';

  function ignoredList(topicId) {
    return state.ignored[topicId] || [];
  }

  function isWordIgnored(topicId, wordIndex) {
    return ignoredList(topicId).includes(wordIndex);
  }

  function activeIndices(topic) {
    const skipped = new Set(ignoredList(topic.id));
    const list = [];
    for (let i = 0; i < topic.words.length; i++) {
      if (!skipped.has(i)) list.push(i);
    }
    return list;
  }

  function courseSlashedEntries(courseCode = state.course) {
    const out = [];
    for (const [id] of courses[courseCode] || []) {
      const topic = topics[id];
      for (const wordIndex of ignoredList(id)) {
        if (wordIndex >= 0 && wordIndex < topic.words.length) {
          out.push({topic, wordIndex, word: topic.words[wordIndex]});
        }
      }
    }
    return out;
  }

  function latestAttemptsByWord(courseCode = state.course) {
    const map = new Map();
    for (const entry of [...state.attempts, ...latest].sort((a, b) => b.time - a.time)) {
      const t = topics[entry.topic];
      if (!t || t.course !== courseCode) continue;
      const phaseKey = `${entry.topic}/${entry.word}/${entry.phase}`;
      if (!map.has(phaseKey)) map.set(phaseKey, entry);
    }
    return map;
  }

  function pending() {
    const seen = latestAttemptsByWord(state.course);
    return [...seen.values()].filter((entry) => !entry.ok && !isWordIgnored(entry.topic, entry.word));
  }

  function wordStatusMapForTopic(topic) {
    const statusMap = new Map();
    const seen = latestAttemptsByWord(topic.course);
    for (let i = 0; i < topic.words.length; i++) {
      if (isWordIgnored(topic.id, i)) {
        statusMap.set(i, 'slashed');
        continue;
      }
      const phases = ['enCn', 'cnEn', 'spell'].map((p) => seen.get(`${topic.id}/${i}/${p}`)).filter(Boolean);
      if (!phases.length) statusMap.set(i, 'idle');
      else if (phases.some((e) => !e.ok)) statusMap.set(i, 'weak');
      else if (phases.length >= 2 || phases.some((e) => e.phase === 'spell' && e.ok)) statusMap.set(i, 'mastered');
      else statusMap.set(i, 'learning');
    }
    return statusMap;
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
    const active = activeIndices(topic);
    if (!active.length) return {kind:'slashed', label:'已全斩'};
    const complete = Object.entries(state.rounds).some(([key, round]) => key.startsWith(`${topic.id}/`) && round.done && round.answered > 0);
    if (complete) return {kind:'done', label:'✓ 已练'};
    const mode = state.settings[topic.id] || 'full';
    const round = state.rounds[`${topic.id}/${mode}`];
    if (round && !round.done && (round.step > 0 || round.index > 0 || round.answered > 0)) {
      return {kind:'active', label:`第${round.step + 1}阶`};
    }
    const skippedCount = topic.words.length - active.length;
    return {kind:'idle', label: skippedCount > 0 ? `${active.length}/${topic.words.length}词` : `${topic.words.length} 词`};
  }

  function currentQuestion() {
    if (view === 'retry') {
      const item = retry?.items[retry.index];
      return item ? {...item, topic:topics[item.topic], index:retry.index, total:retry.items.length, feedback:retry.feedback, id:retry.id} : null;
    }
    const topic = currentTopic();
    const active = activeIndices(topic);
    if (!active.length) return null;
    const round = activeRound();
    const steps = modes[currentMode()];
    if (round.done || round.step >= steps.length) return null;
    const pos = Math.min(round.index, active.length - 1);
    if (pos !== round.index) round.index = pos;
    const phase = steps[round.step];
    if (!phase) return null;
    const word = phase === 'cnEn' ? active[(pos + 1) % active.length] : active[pos];
    return {topic, phase, word, index:pos, total:active.length, active, feedback:round.feedback, id:round.id};
  }

  function optionsFor(q) {
    const indexes = q.topic.words.map((_, index) => index).filter((index) => index !== q.word);
    const start = (q.index + q.topic.questionOrder + Number(q.phase === 'cnEn')) % indexes.length;
    const others = [...indexes.slice(start), ...indexes.slice(0, start)].slice(0, 3);
    const position = (q.index * 3 + q.topic.questionOrder + Number(q.phase === 'cnEn') * 2) % (others.length + 1);
    others.splice(position, 0, q.word);
    return others;
  }

  function dismissWord(topicId, wordIndex) {
    const topic = topics[topicId];
    if (!topic || wordIndex < 0 || wordIndex >= topic.words.length) return;
    if (isWordIgnored(topicId, wordIndex)) return;
    resumedBanner = false;
    spellHintShown = false;
    const nextIgnored = [...new Set([...ignoredList(topicId), wordIndex])].sort((a, b) => a - b);
    state.ignored[topicId] = nextIgnored;
    const tuple = topic.words[wordIndex];
    undoSlash = {topicId, wordIndex, zh: tuple[0], en: tuple[1]};

    if (view === 'retry' && retry) {
      const currentItem = retry.items[retry.index];
      const beforeCount = retry.items.slice(0, retry.index).filter((it) => !(it.topic === topicId && it.word === wordIndex)).length;
      retry.items = retry.items.filter((it, idx) => idx < retry.index ? !(it.topic === topicId && it.word === wordIndex) : !(it.topic === topicId && it.word === wordIndex));
      retry.index = beforeCount;
      if (currentItem && currentItem.topic === topicId && currentItem.word === wordIndex) {
        retry.feedback = null;
      }
    } else if (topicId === currentTopic().id) {
      const round = activeRound();
      const remaining = activeIndices(topic);
      round.feedback = null;
      if (!remaining.length) {
        round.index = 0;
        round.step = modes[currentMode()].length;
        round.done = true;
      } else if (round.index >= remaining.length) {
        round.index = 0;
        round.step++;
        round.done = round.step >= modes[currentMode()].length;
      }
    }

    motion = 'card-slash';
    persist();
    render();
    const nextQ = currentQuestion();
    syncFocusAfterRender(nextQ?.phase === 'spell' ? 'spell' : 'card');
  }

  function restoreWord(topicId, wordIndex) {
    const topic = topics[topicId];
    if (!topic) return;
    const prev = ignoredList(topicId);
    if (!prev.includes(wordIndex)) return;
    state.ignored[topicId] = prev.filter((idx) => idx !== wordIndex);
    if (undoSlash && undoSlash.topicId === topicId && undoSlash.wordIndex === wordIndex) {
      undoSlash = null;
    }
    if (topicId === currentTopic().id) {
      for (const mode of Object.keys(modes)) {
        const r = state.rounds[`${topicId}/${mode}`];
        if (r && r.done && r.answered === 0) {
          state.rounds[`${topicId}/${mode}`] = newRound();
        }
      }
    }
    motion = 'card-prev';
    persist();
    render();
  }

  function restoreAllInTopic(topicId) {
    const topic = topics[topicId];
    if (!topic || !ignoredList(topicId).length) return;
    state.ignored[topicId] = [];
    if (undoSlash?.topicId === topicId) undoSlash = null;
    for (const mode of Object.keys(modes)) {
      const r = state.rounds[`${topicId}/${mode}`];
      if (r && r.done && r.answered === 0) {
        state.rounds[`${topicId}/${mode}`] = newRound();
      }
    }
    motion = 'card-prev';
    persist();
    render();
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

  function morphologyAnchors(enTerm, aliases = []) {
    const words = enTerm.trim().split(/\s+/);
    const letters = enTerm.replace(/[^A-Za-z0-9]/g, '').length;
    const chips = [`${words.length === 1 ? '单词' : `${words.length} 词词组`} · ${letters} 字符`];
    if (/[-]/.test(enTerm)) chips.push('含连字符（空格亦可）');
    const doubles = [...new Set([...enTerm.matchAll(/([A-Za-z])\1/g)].map((m) => m[0].toLowerCase()))];
    if (doubles.length) chips.push(`双写注意：${doubles.join(' / ')}`);
    if (/^[A-Z0-9-]{3,}$/.test(enTerm)) chips.push('全大写缩写词');
    if (aliases.length) chips.push(`兼容写法：${aliases.join(' · ')}`);
    return chips;
  }

  function maskedSpellingSkeleton(enTerm) {
    return enTerm.split(/(\s+|[-/])/).map((part) => {
      if (!part || /^(\s+|[-/])$/.test(part)) return part;
      if (part.length <= 1) return part;
      return part[0] + '_'.repeat(Math.min(part.length - 1, 10));
    }).join('');
  }

  function renderNodes() {
    const term = search.value.trim().toLowerCase();
    const current = currentTopic().id;
    const allCourseTopics = courses[state.course].map(([id]) => topics[id]);
    const doneCount = allCourseTopics.filter((t) => {
      const st = topicState(t).kind;
      return st === 'done' || st === 'slashed';
    }).length;
    const totalWords = allCourseTopics.reduce((sum, t) => sum + t.words.length, 0);
    const slashedCount = courseSlashedEntries(state.course).length;
    const activeWords = totalWords - slashedCount;
    const meta = courseMeta[state.course] || {name: state.course, exam: '', note: ''};

    courseBrief.innerHTML = `<div class="ts-brief-top">
      <strong>${escape(meta.name)}</strong>
      ${meta.exam ? `<span class="ts-exam-pill">考试 ${escape(meta.exam)}</span>` : ''}
    </div>
    <p class="ts-brief-note">${escape(meta.note)}</p>
    <div class="ts-brief-bar" aria-hidden="true"><span style="width:${Math.round((doneCount / Math.max(allCourseTopics.length, 1)) * 100)}%"></span></div>`;

    courseProgress.textContent = `已过 ${doneCount}/${allCourseTopics.length} 组 · 在背 ${activeWords}${slashedCount ? ` · 已斩 ${slashedCount}` : ''}`;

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

    const mods = courseModules[state.course] || [];
    const groups = mods.length ? mods.map(([module, codeLabel, title]) => {
      const topicsInModule = visible.filter((topic) => topic.module === module);
      if (!topicsInModule.length) return '';
      const allInModule = allCourseTopics.filter((topic) => topic.module === module);
      const doneInModule = allInModule.filter((topic) => {
        const k = topicState(topic).kind;
        return k === 'done' || k === 'slashed';
      }).length;
      const opened = Boolean(term) || currentTopic().module === module || expandedModules.has(`${state.course}:${module}`);
      return `<li><details data-module="${module}" ${opened ? 'open' : ''}>
        <summary>
          <span class="ts-mod-arrow" aria-hidden="true">▸</span>
          <span class="ts-ordinal">${escape(codeLabel)}</span>
          <span class="ts-mod-title">${escape(title)}</span>
          <span class="ts-mod-count">${doneInModule}/${allInModule.length}</span>
        </summary>
        <ol>${topicsInModule.map(topicRow).join('')}</ol></details></li>`;
    }).join('') : visible.map(topicRow).join('');

    nodes.innerHTML = groups || '<li class="ts-empty-nodes ts-muted">没有匹配的章节或术语</li>';
  }

  function renderHeading() {
    const topic = currentTopic();
    const mode = currentMode();
    const steps = modes[mode];
    const round = activeRound();
    const stepIndex = round.step;
    const totalNodes = courses[state.course].length;
    const active = activeIndices(topic);
    const skipped = topic.words.length - active.length;
    const resumeTag = resumedBanner && !round.done && (round.step > 0 || round.index > 0)
      ? '<span class="ts-resume-pill">已续接上次位置</span>' : '';
    const skippedTag = skipped > 0 ? `<span class="ts-slashed-pill">已斩 ${skipped} 词</span>` : '';
    const hasProgress = !round.done && (round.step > 0 || round.index > 0 || round.answered > 0);
    return `<div class="ts-heading">
      <div class="ts-heading-main">
        <p class="ts-eyebrow"><span>${escape(topic.reference)}</span> · <span>第 ${String(topic.order + 1).padStart(2, '0')}/${String(totalNodes).padStart(2, '0')} 组</span> · <span>在背 ${active.length}/${topic.words.length} 词</span>${skippedTag}${resumeTag}</p>
        <h2>${escape(topic.title)}</h2>
      </div>
      <div class="ts-heading-tools">
        ${hasProgress ? '<button type="button" class="ts-ghost ts-restart-inline" data-action="restart" title="从第 1 阶重新开始本组">重练本组</button>' : ''}
        <div class="ts-segment ts-mode" role="group" aria-label="练习模式">
          <button type="button" data-mode="full" aria-pressed="${mode === 'full'}" title="看词 → 英选中 → 中选英 → 拼写">完整模式</button>
          <button type="button" data-mode="simple" aria-pressed="${mode === 'simple'}" title="英选中 → 中选英">极简模式</button>
        </div>
      </div>
    </div>
    <ol class="ts-steps" aria-label="练习阶段">${steps.map((phase, index) => {
      const current = index === stepIndex && active.length > 0;
      const done = index < stepIndex || !active.length;
      return `<li class="ts-step" ${current ? 'aria-current="step"' : done ? 'data-done' : ''}>
        <span class="ts-step-num" aria-hidden="true">${done ? '✓' : index + 1}</span>
        <span class="ts-step-label">${phaseLabels[phase]}</span>
        ${current ? `<span class="ts-step-pos">${Math.min(round.index + 1, active.length)}/${active.length}</span>` : ''}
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

  function renderCompanion(q) {
    const word = q.topic.words[q.word];
    const result = q.feedback;
    const showExplanation = q.phase === 'look' || Boolean(result);
    const description = showExplanation ? wordExplanation(q.topic, q.word) : null;

    // Upper Bento: Gloss + Memory Anchors OR Zero-Spoiler Battle & Clue Card
    let upperCard = '';
    if (description) {
      const chips = morphologyAnchors(word[1], word[2] || []);
      const siblings = q.topic.words
        .map((tuple, idx) => ({tuple, idx}))
        .filter(({idx}) => idx !== q.word && !isWordIgnored(q.topic.id, idx))
        .slice(0, 3);
      upperCard = `<section class="ts-gloss" aria-label="讲义双语精讲" ${motion === 'answer-ok' || motion === 'answer-bad' ? 'data-reveal' : ''}>
        <div class="ts-gloss-head">
          <h3>讲义双语精讲</h3>
          ${description[2] ? `<span class="ts-cite">${escape(description[2])}</span>` : `<span class="ts-cite">${escape(q.topic.course)} 核心术语</span>`}
        </div>
        <div class="ts-gloss-block">
          <span class="ts-gloss-kicker">中文核心释义</span>
          <p class="ts-gloss-cn" lang="zh-CN">${escape(description[0])}</p>
        </div>
        <div class="ts-gloss-divider" aria-hidden="true"></div>
        <div class="ts-gloss-block">
          <span class="ts-gloss-kicker">英文应试定义 · Exam Definition</span>
          <p class="ts-gloss-en" lang="en">${escape(description[1])}</p>
        </div>
        <div class="ts-anchor-strip" aria-label="拼写与记忆锚点">
          ${chips.map((chip) => `<span class="ts-anchor-chip">${escape(chip)}</span>`).join('')}
        </div>
        ${siblings.length ? `<div class="ts-sibling-box">
          <span class="ts-gloss-kicker">同组相邻概念对照</span>
          <div class="ts-sibling-list">
            ${siblings.map(({tuple}) => `<span class="ts-sibling-pill"><strong>${escape(tuple[0])}</strong> <em lang="en">${escape(tuple[1])}</em></span>`).join('')}
          </div>
        </div>` : ''}
      </section>`;
    } else {
      const round = view === 'retry' ? retry : activeRound();
      const acc = round.answered ? `${Math.round((round.correct / round.answered) * 100)}%` : '—';
      const streak = currentStreak();
      const enWords = word[1].trim().split(/\s+/).length;
      const enLetters = word[1].replace(/[^A-Za-z0-9]/g, '').length;
      const clueBody = q.phase === 'spell'
        ? `<div class="ts-clue-card">
            <div class="ts-clue-top">
              <span class="ts-gloss-kicker">无剧透词形线索</span>
              <button type="button" class="ts-hint-btn" data-action="spell-hint" aria-pressed="${spellHintShown}">${spellHintShown ? '已显示首字母骨架' : '💡 提示首字母'}</button>
            </div>
            <p class="ts-clue-text">目标术语共 <strong>${enWords}</strong> 个词、<strong>${enLetters}</strong> 个字母数字${/[-]/.test(word[1]) ? '（含连字符，输入空格亦算对）' : ''}。</p>
            ${spellHintShown ? `<p class="ts-skeleton" lang="en">${escape(maskedSpellingSkeleton(word[1]))}</p>` : ''}
          </div>`
        : q.phase === 'cnEn'
          ? `<div class="ts-clue-card">
              <span class="ts-gloss-kicker">答题策略线索</span>
              <p class="ts-clue-text">所属章节：<strong>${escape(q.topic.reference)} · ${escape(q.topic.title)}</strong>。目标英文为 <strong>${enWords}</strong> 个词，提交后即刻展开双语讲义定义。</p>
            </div>`
          : `<div class="ts-clue-card">
              <span class="ts-gloss-kicker">答题策略线索</span>
              <p class="ts-clue-text">所属章节：<strong>${escape(q.topic.reference)} · ${escape(q.topic.title)}</strong>。先抓英文词根核心动作，再排除偷换对象或分母的干扰项。</p>
            </div>`;

      upperCard = `<section class="ts-gloss ts-gloss-battle" aria-label="本轮通关态势">
        <div class="ts-gloss-head">
          <h3>本轮通关态势</h3>
          <span class="ts-cite">提交后揭晓释义</span>
        </div>
        <div class="ts-battle-metrics">
          <div class="ts-battle-tile"><strong>${acc}</strong><span>本轮正确率</span></div>
          <div class="ts-battle-tile"><strong>${streak}</strong><span>当前连对</span></div>
          <div class="ts-battle-tile"><strong>${q.index + 1}/${q.total}</strong><span>本阶进度</span></div>
        </div>
        ${clueBody}
        <div class="ts-shortcut-list" aria-hidden="true">
          ${q.phase === 'spell'
            ? '<span><kbd>Enter</kbd> 检查拼写 / 下一题</span><span>点击卡片右上 <kbd>✕</kbd> 斩掉熟词</span>'
            : '<span><kbd>1</kbd>–<kbd>4</kbd> 数字键秒选</span><span><kbd>Enter</kbd> 下一题 · <kbd>X</kbd> 斩掉免背</span>'}
        </div>
      </section>`;
    }

    // Lower-Right Bento: Interactive Word Matrix / Slashed Words / Course Mistakes
    const topic = q.topic;
    const statusMap = wordStatusMapForTopic(topic);
    const activeList = activeIndices(topic);
    const topicSlashed = ignoredList(topic.id);
    const mistakes = pending();
    const activeSideTab = sideTab;

    let deckBody = '';
    if (activeSideTab === 'matrix') {
      const stepOrder = q.phase === 'cnEn' && activeList.length
        ? activeList.map((_, pos) => activeList[(pos + 1) % activeList.length])
        : activeList;
      const posByWord = new Map(stepOrder.map((wIdx, pos) => [wIdx, pos]));

      const tiles = topic.words.map((tuple, wIdx) => {
        const st = statusMap.get(wIdx) || 'idle';
        const isCurrent = wIdx === q.word;
        if (st === 'slashed') {
          const revealSlashed = q.phase === 'look' || Boolean(result);
          return `<div class="ts-matrix-tile" data-tile-state="slashed">
            <span class="ts-tile-dot" aria-hidden="true">✕</span>
            <span class="ts-tile-text">${revealSlashed ? escape(tuple[0]) : `词卡 #${String(wIdx + 1).padStart(2, '0')}（已斩）`}</span>
            <button type="button" class="ts-tile-mini" data-restore-topic="${topic.id}" data-restore-word="${wIdx}" title="恢复背诵此词">恢复</button>
          </div>`;
        }
        const stepPos = posByWord.get(wIdx) ?? 0;
        const canRevealName = q.phase === 'look' || stepPos < q.index || (stepPos === q.index && Boolean(result));
        if (q.phase === 'look' && view === 'study') {
          return `<div class="ts-matrix-tile" data-tile-state="${isCurrent ? 'current' : st}">
            <button type="button" class="ts-tile-jump" data-jump-pos="${stepPos}" title="${escape(tuple[1])} — 点击跳到此词卡">
              <span class="ts-tile-dot" aria-hidden="true"></span>
              <span class="ts-tile-copy">
                <strong>${escape(tuple[0])}</strong>
                <small lang="en">${escape(tuple[1])}</small>
              </span>
            </button>
            <button type="button" class="ts-tile-slash" data-slash-topic="${topic.id}" data-slash-word="${wIdx}" title="斩掉此词（不再背诵）" aria-label="斩掉 ${escape(tuple[0])}">✕</button>
          </div>`;
        }
        return `<div class="ts-matrix-tile" data-tile-state="${isCurrent ? 'current' : canRevealName ? st : 'masked'}">
          <span class="ts-tile-dot" aria-hidden="true"></span>
          <span class="ts-tile-copy">
            <strong>${canRevealName ? escape(tuple[0]) : isCurrent ? `#${String(stepPos + 1).padStart(2, '0')} 当前作答` : `#${String(stepPos + 1).padStart(2, '0')} 待答词卡`}</strong>
            ${canRevealName ? `<small lang="en">${escape(tuple[1])}</small>` : '<small>答完揭晓词面</small>'}
          </span>
        </div>`;
      }).join('');

      deckBody = `<div class="ts-matrix-grid">${tiles}</div>
      <div class="ts-matrix-legend">
        <span><i data-dot="current"></i>当前</span>
        <span><i data-dot="mastered"></i>已掌握</span>
        <span><i data-dot="weak"></i>待攻克</span>
        <span><i data-dot="slashed"></i>已斩免背</span>
      </div>`;
    } else if (activeSideTab === 'slashed') {
      const courseSlashed = courseSlashedEntries(state.course);
      deckBody = courseSlashed.length ? `
        ${topicSlashed.length >= 2 ? `<div class="ts-deck-bar"><span>本组已斩 ${topicSlashed.length} 词</span><button type="button" class="ts-ghost ts-mini-btn" data-restore-all="${topic.id}">恢复本组全部</button></div>` : ''}
        <div class="ts-mini-list">
          ${courseSlashed.slice(0, 12).map(({topic: t, wordIndex, word: tuple}) => `<div class="ts-mini-row">
            <div class="ts-mini-term"><strong>${escape(tuple[0])}</strong><small lang="en">${escape(tuple[1])} · ${escape(t.title)}</small></div>
            <button type="button" class="ts-secondary ts-mini-btn" data-restore-topic="${t.id}" data-restore-word="${wordIndex}">↺ 恢复</button>
          </div>`).join('')}
        </div>
        ${courseSlashed.length > 12 ? `<button type="button" class="ts-ghost ts-full-link" data-view="slashed">查看本课全部 ${courseSlashed.length} 个已斩术语 →</button>` : ''}`
        : `<p class="ts-deck-empty">遇到已经滚瓜烂熟或不打算背的术语，点词卡右上角的 <strong>✕ 斩掉</strong>（或按 <kbd>X</kbd>）即可收入此处，随时可恢复。</p>`;
    } else {
      deckBody = mistakes.length ? `
        <div class="ts-deck-bar">
          <span>本课待攻克 <strong>${mistakes.length}</strong> 题</span>
          <button type="button" class="ts-primary ts-mini-cta" data-action="retry">靶向重刷 →</button>
        </div>
        <div class="ts-mini-list">
          ${mistakes.slice(0, 8).map((entry) => {
            const t = topics[entry.topic];
            const tuple = t.words[entry.word];
            return `<div class="ts-mini-row">
              <div class="ts-mini-term"><strong>${escape(tuple[0])}</strong><small>${escape(t.title)} · ${phaseLabels[entry.phase]}</small></div>
              <button type="button" class="ts-ghost ts-mini-btn" data-slash-topic="${t.id}" data-slash-word="${entry.word}" title="斩掉此词，不再列入错词">✕ 斩掉</button>
            </div>`;
          }).join('')}
        </div>`
        : `<p class="ts-deck-empty">当前课程没有待复习错词！继续保持节奏刷下一组吧。</p>`;
    }

    const courseSlashedTotal = courseSlashedEntries(state.course).length;
    const lowerCard = `<section class="ts-deck-panel" aria-label="本组词阵与斩词管理">
      <div class="ts-deck-tabs" role="tablist" aria-label="右下工作台切换">
        <button type="button" role="tab" data-side-tab="matrix" aria-selected="${activeSideTab === 'matrix'}">本组词阵 <span>${activeList.length}/${topic.words.length}</span></button>
        <button type="button" role="tab" data-side-tab="slashed" aria-selected="${activeSideTab === 'slashed'}">已斩免背 <span>${courseSlashedTotal}</span></button>
        <button type="button" role="tab" data-side-tab="weak" aria-selected="${activeSideTab === 'weak'}">错词舱 <span>${mistakes.length}</span></button>
      </div>
      <div class="ts-deck-body">${deckBody}</div>
    </section>`;

    return `<div class="ts-companion">${upperCard}${lowerCard}</div>`;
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
    const undoBanner = undoSlash
      ? `<div class="ts-undo-bar" role="status">
          <span>已斩掉「<strong>${escape(undoSlash.zh)}</strong>」不再背诵</span>
          <button type="button" class="ts-undo-btn" data-restore-topic="${undoSlash.topicId}" data-restore-word="${undoSlash.wordIndex}">↺ 撤销斩词</button>
        </div>` : '';

    const status = `<div class="ts-status">
      <span class="ts-phase-tag">${view === 'retry' ? `${escape(q.topic.title)} · ${phaseLabels[q.phase]}` : phasePrompts[q.phase]}</span>
      <div class="ts-status-right">
        ${streak >= 2 ? `<span class="ts-streak" title="当前课程连续答对">🔥 连对 ${streak}</span>` : ''}
        <span class="ts-counter">${q.index + 1} / ${q.total}</span>
        <button type="button" class="ts-slash-btn" data-slash-topic="${q.topic.id}" data-slash-word="${q.word}" title="已经掌握或不需背？点此斩掉跳过${q.phase === 'spell' ? '' : '（快捷键 X）'}">
          <span class="ts-slash-icon" aria-hidden="true">✕</span>
          <span>斩掉不背</span>
          ${q.phase === 'spell' ? '' : '<kbd aria-hidden="true">X</kbd>'}
        </button>
      </div>
    </div>
    <div class="ts-meter" aria-hidden="true"><span class="ts-meter-fill" style="width:${pct}%"></span></div>
    <progress class="ts-sr-only" aria-label="当前阶段进度" value="${progress}" max="${q.total}"></progress>`;

    let cardBody = '';
    let dockBody = '';
    let dockKind = 'actions';

    if (q.phase === 'look') {
      const variants = word[2]?.length ? `<p class="ts-variants">考场兼容写法 / 缩写：<span lang="en">${escape(word[2].join(' · '))}</span></p>` : '';
      cardBody = `<div class="ts-flash">
        <p class="ts-word" data-size="${sizeTier(word[1])}" lang="en">${escape(word[1])}</p>
        ${variants}
        <div class="ts-flash-divider" aria-hidden="true"></div>
        <p class="ts-definition" lang="zh-CN">${escape(word[0])}</p>
      </div>`;
      dockBody = `<div class="ts-dock-row">
        <button type="button" class="ts-secondary" data-action="back-card" ${q.index === 0 ? 'disabled' : ''}>← 上一张</button>
        <span class="ts-kbd-hint" aria-hidden="true"><kbd>Space</kbd> 下一张 · <kbd>X</kbd> 斩掉免背</span>
        <button type="button" class="ts-primary" data-action="advance">${nextText} →</button>
      </div>`;
    } else if (q.phase === 'spell') {
      cardBody = `<div class="ts-prompt-block">
        <p class="ts-word" data-size="${sizeTier(word[0])}" lang="zh-CN">${escape(word[0])}</p>
      </div>
      <label class="ts-field" for="ts-spell-input">
        <span class="ts-field-head"><span>默写英文术语${word[2]?.length ? '（全称或常用缩写均可）' : ''}</span><span class="ts-muted">大小写与连字符不限</span></span>
        <input id="ts-spell-input" type="text" data-spell autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="done" maxlength="120" placeholder="输入英文术语后按 Enter…" ${result ? `readonly value="${escape(result.answer)}" data-outcome="${result.ok ? 'ok' : 'bad'}"` : 'required'}>
      </label>
      ${readSpellingResult(q, word, result)}`;

      if (result) {
        dockKind = 'verdict';
        dockBody = `<div class="ts-verdict-row" data-verdict="${result.ok ? 'ok' : 'bad'}">
          <div class="ts-verdict-summary">
            <span class="ts-verdict-badge">${result.ok ? '✓ 拼写正确' : `✕ ${escape(result.label)}`}</span>
            <span class="ts-verdict-sub">${result.ok ? '可对照右侧应试英文定义巩固' : '已记入错词舱，也可点右上 ✕ 斩掉免背'}</span>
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
            <span class="ts-verdict-sub">${result.ok ? '右侧已展开讲义双语精讲' : '已加入错词舱，请核对右侧讲义'}</span>
          </div>
          <button type="button" class="ts-primary" data-action="advance">${nextText} → <kbd aria-hidden="true">Enter</kbd></button>
        </div>`;
      } else {
        dockKind = 'hint';
        dockBody = `<div class="ts-dock-hint" aria-hidden="true">数字键 <kbd>1</kbd>–<kbd>4</kbd> 秒选 · 答后 <kbd>Enter</kbd> 下一题 · <kbd>X</kbd> 斩掉免背</div>`;
      }
    }

    return `<div class="ts-activity" ${motion ? `data-motion="${motion}"` : ''}>
      <article class="ts-card" data-card tabindex="-1" data-phase="${q.phase}">
        ${undoBanner}
        ${phaseArrival}
        ${status}
        ${cardBody}
      </article>
      <footer class="ts-action-dock" data-dock="${dockKind}">${dockBody}</footer>
      ${renderCompanion(q)}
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
          <button type="button" class="ts-ghost" data-view="study">返回章节刷词</button>
        </div>`
      : renderHeading();

    if (q) return `${title}${renderActivity(q)}`;

    const topic = currentTopic();
    const active = activeIndices(topic);
    const nextId = courses[state.course][topic.order + 1]?.[0];
    const nextTopic = nextId ? topics[nextId] : null;
    const mistakeCount = pending().length;

    if (view === 'study' && !active.length) {
      return `${title}<article class="ts-card ts-complete-card" data-card tabindex="-1">
        <p class="ts-eyebrow">${escape(topic.title)} · 已全部免背</p>
        <h3>本组 ${topic.words.length} 个术语已全部斩掉</h3>
        <p class="ts-muted">你已将本组所有词条标记为免背略过，可以直接进入下一组，或随时恢复其中任意术语重新练习。</p>
        <div class="ts-row">
          ${nextTopic ? `<button class="ts-primary" type="button" data-topic="${nextId}">刷下一组：${escape(nextTopic.title)} →</button>` : ''}
          <button class="ts-secondary" type="button" data-restore-all="${topic.id}">↺ 恢复本组全部 ${topic.words.length} 词</button>
          <button class="ts-ghost" type="button" data-view="slashed">管理本课已斩词库</button>
        </div>
      </article>`;
    }

    const completed = view === 'retry' ? retry : activeRound();
    const accuracy = completed.answered ? Math.round((completed.correct / completed.answered) * 100) : 100;
    return `${title}<article class="ts-card ts-complete-card" data-card tabindex="-1">
      <p class="ts-eyebrow">${view === 'retry' ? '错词重练结算' : `${escape(topic.title)} · 本轮通关`}</p>
      <h3>${view === 'retry' ? '本轮错词重练已完成' : '本组四步记忆闭环已完成'}</h3>
      <div class="ts-score-strip">
        <div class="ts-score-metric"><strong>${completed.correct} / ${completed.answered}</strong><span>答对题数</span></div>
        <div class="ts-score-metric"><strong>${accuracy}%</strong><span>本轮正确率</span></div>
        <div class="ts-score-metric"><strong>${mistakeCount}</strong><span>待攻克错词</span></div>
      </div>
      <div class="ts-row">
        ${view === 'study' && nextTopic ? `<button class="ts-primary" type="button" data-topic="${nextId}">继续下一组：${escape(nextTopic.title)} →</button>` : ''}
        ${mistakeCount ? `<button class="${view === 'retry' || !nextTopic ? 'ts-primary' : 'ts-secondary'}" type="button" data-action="retry">立即重刷 ${mistakeCount} 道错题</button>` : ''}
        ${view === 'study' ? '<button class="ts-secondary" type="button" data-action="restart">重刷本组</button>' : '<button class="ts-secondary" type="button" data-view="study">返回章节刷词</button>'}
        <button class="ts-ghost" type="button" data-view="history">查看练习历史</button>
      </div>
    </article>`;
  }

  function renderSlashedView() {
    const entries = courseSlashedEntries(state.course);
    const byTopic = new Map();
    for (const item of entries) {
      if (!byTopic.has(item.topic.id)) byTopic.set(item.topic.id, []);
      byTopic.get(item.topic.id).push(item);
    }
    return `<div class="ts-heading">
      <div class="ts-heading-main">
        <p class="ts-eyebrow">${escape(state.course)} · 个性化免背管理</p>
        <h2>已斩词库（免背清单）</h2>
      </div>
      <button type="button" class="ts-secondary" data-view="study">← 返回章节刷词</button>
    </div>
    <article class="ts-card ts-records-card" data-card tabindex="-1">
      ${entries.length ? `
        <div class="ts-mistakes-banner">
          <div>
            <strong>当前课程共斩掉 ${entries.length} 个免背术语</strong>
            <p class="ts-muted">已斩术语在刷词和错词复习中都会自动略过；考前若想查漏补缺，可逐个或整组恢复。</p>
          </div>
        </div>
        <div class="ts-history">
          ${[...byTopic.entries()].map(([tid, list]) => {
            const t = topics[tid];
            return `<details class="ts-record-item" open>
              <summary>
                <span class="ts-record-term"><strong>${escape(t.title)}</strong> <span class="ts-muted">${escape(t.reference)} · 已斩 ${list.length}/${t.words.length} 词</span></span>
                <button type="button" class="ts-ghost ts-mini-btn" data-restore-all="${t.id}">全部恢复</button>
              </summary>
              <div class="ts-record-children">
                ${list.map(({wordIndex, word: tuple}) => {
                  const desc = wordExplanation(t, wordIndex);
                  return `<div class="ts-slashed-row">
                    <div>
                      <p><strong>${escape(tuple[0])}</strong> · <span lang="en">${escape(tuple[1])}</span></p>
                      ${desc ? `<p class="ts-muted">${escape(desc[0])}</p>` : ''}
                    </div>
                    <button type="button" class="ts-secondary ts-mini-btn" data-restore-topic="${t.id}" data-restore-word="${wordIndex}">↺ 恢复背诵</button>
                  </div>`;
                }).join('')}
              </div>
            </details>`;
          }).join('')}
        </div>`
        : `<div class="ts-empty-state">
          <p>当前课程还没有斩掉的术语。刷词时点卡片右上角的 <strong>✕ 斩掉不背</strong>（或按键盘 <kbd>X</kbd>），即可跳过不需要背的熟词。</p>
          <button type="button" class="ts-primary" data-view="study">返回继续刷词 →</button>
        </div>`}
    </article>`;
  }

  function renderRecords() {
    if (view === 'slashed') return renderSlashedView();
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
        ${desc ? `<p class="ts-muted">${escape(desc[0])} ${desc[2] ? `（${escape(desc[2])}）` : ''}</p>` : ''}
      </div>`;
    }

    const rows = mistakes
      ? entries.map((entry) => {
          const topic = topics[entry.topic];
          const word = topic.words[entry.word];
          return `<details class="ts-record-item">
            <summary>
              <span class="ts-record-term"><strong>${escape(word[0])}</strong> <span class="ts-muted" lang="en">${escape(word[1])}</span></span>
              <span class="ts-record-actions">
                <span class="ts-record-meta">${escape(topic.title)} · ${phaseLabels[entry.phase]}</span>
                <button type="button" class="ts-ghost ts-mini-btn" data-slash-topic="${topic.id}" data-slash-word="${entry.word}" title="不需背此词？点此斩掉">✕ 斩掉</button>
              </span>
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
          <p class="ts-muted">分布在 ${uniqueMistakeTopics} 个词组；答对自动移出，不需背的词也可直接点「✕ 斩掉」</p>
        </div>
        <button class="ts-primary" type="button" data-action="retry">立即重刷 ${entries.length} 题 →</button>
      </div>` : '';

    return `<div class="ts-heading">
      <div class="ts-heading-main">
        <p class="ts-eyebrow">${escape(state.course)} · ${mistakes ? '错题靶向清单' : '作答归档记录'}</p>
        <h2>${mistakes ? '错词复习' : '练习历史'}</h2>
      </div>
      <button type="button" class="ts-secondary" data-view="study">← 返回章节刷词</button>
    </div>
    <article class="ts-card ts-records-card" data-card tabindex="-1">
      ${heroAction}
      ${entries.length ? `<div class="ts-history">${rows.join('')}</div>` : `<div class="ts-empty-state"><p>${mistakes ? '太棒了，当前课程没有待复习的错词。' : '完成作答后，每轮练习记录会显示在这里。'}</p><button type="button" class="ts-primary" data-view="study">开始按讲刷词 →</button></div>`}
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
    const slashedCount = courseSlashedEntries(state.course).length;

    root.querySelectorAll('[data-course]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.course === state.course));
    });
    root.querySelectorAll('.ts-top [data-view], .ts-views [data-view], .ts-mobile-bar [data-view]').forEach((button) => {
      const selected = view === 'retry' ? 'mistakes' : view;
      button.setAttribute('aria-pressed', String(button.dataset.view === selected));
    });

    const st = topicState(topic);
    mobileMeta.textContent = `${state.course} · ${String(topic.order + 1).padStart(2, '0')}/${String(courses[state.course].length).padStart(2, '0')}`;
    mobileTitle.textContent = `${topic.title}（${st.label}）`;

    root.querySelectorAll('[data-count], [data-mobile-count]').forEach((badge) => {
      badge.textContent = String(mistakeCount);
      badge.toggleAttribute('data-alert', mistakeCount > 0);
    });
    root.querySelectorAll('[data-slashed-top], [data-slashed-rail], [data-mobile-slashed]').forEach((badge) => {
      badge.textContent = String(slashedCount);
    });

    renderNodes();
    main.innerHTML = `<div class="ts-work">${view === 'study' || view === 'retry' ? renderReview() : renderRecords()}</div>`;
    motion = '';
  }

  function record(q, feedback, answer, choice) {
    resumedBanner = false;
    spellHintShown = false;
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
    spellHintShown = false;
    undoSlash = null;
    let steppedPhase = false;
    if (view === 'retry') {
      retry.index++;
      retry.feedback = null;
    } else {
      const topic = currentTopic();
      const active = activeIndices(topic);
      const round = activeRound();
      round.index++;
      round.feedback = null;
      if (round.index >= active.length) {
        round.index = 0;
        round.step++;
        round.done = round.step >= modes[currentMode()].length;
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
    undoSlash = null;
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
    spellHintShown = false;
    undoSlash = null;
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
    const key = `${state.course}:${group.dataset.module}`;
    if (group.open) expandedModules.delete(key);
    else expandedModules.add(key);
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
      if ((event.key === 'x' || event.key === 'X' || event.key === 'Delete') && !focusedControl) {
        event.preventDefault();
        dismissWord(q.topic.id, q.word);
        return;
      }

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
    if (button.closest('summary')) event.preventDefault();

    const {
      action, course, topic, mode, choice, view:destination,
      slashTopic, slashWord, restoreTopic, restoreWord: restoreWordIdx,
      restoreAll, sideTab: nextSideTab, jumpPos
    } = button.dataset;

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
    if (nextSideTab) {
      sideTab = nextSideTab;
      render();
      return;
    }
    if (action === 'spell-hint') {
      const input = main.querySelector('[data-spell]');
      const currentTyped = input ? input.value : '';
      spellHintShown = !spellHintShown;
      render();
      const newInput = main.querySelector('[data-spell]');
      if (newInput) {
        newInput.value = currentTyped;
        newInput.focus({preventScroll:true});
      }
      return;
    }
    if (jumpPos !== undefined) {
      const q = currentQuestion();
      if (view === 'study' && q && q.phase === 'look') {
        const pos = Number(jumpPos);
        if (Number.isInteger(pos) && pos >= 0 && pos < q.total) {
          activeRound().index = pos;
          motion = 'card-next';
          persist();
          render();
          syncFocusAfterRender('card');
        }
      }
      return;
    }
    if (slashTopic && slashWord !== undefined) {
      dismissWord(slashTopic, Number(slashWord));
      return;
    }
    if (restoreTopic && restoreWordIdx !== undefined) {
      restoreWord(restoreTopic, Number(restoreWordIdx));
      return;
    }
    if (restoreAll) {
      restoreAllInTopic(restoreAll);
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
    spellHintShown = false;
    undoSlash = null;

    if (course && Object.hasOwn(courses, course)) {
      state.course = course;
      view = 'study';
      search.value = '';
      motion = 'card-next';
    }
    if (topic && topics[topic]) {
      state.course = topics[topic].course;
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
    main.innerHTML = '<div class="ts-loading" role="status">正在读取五课词库与学习记录…</div>';
    try {
      const saved = await adapter.read();
      if (!root.isConnected) return;
      restoreCheckpoints(state, saved.checkpoints);
      if (!Object.hasOwn(courses, state.course)) state.course = 'IS5113';
      latest = saved.latest;
      state.attempts = saved.attempts;
      historyCursor = saved.before;
      for (const [key, value] of checkpointEntries(state)) previous.set(key, JSON.stringify(value));
      if (requestedCourse && Object.hasOwn(courses, requestedCourse)) {
        state.course = requestedCourse;
        persist();
      }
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
