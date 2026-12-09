import {courses, topics, moduleTitles, phaseLabels, modes, wordExplanation} from './term-study-data.mjs';
import {scoreSpelling} from './term-study-model.mjs';
import {browserTermStorage, checkpointEntries, restoreCheckpoints, termSync} from './term-study-storage.mjs';

export async function mountTermStudy(root, adapter = browserTermStorage(), requestedCourse) {
  root.id = 'cityu-term-study';
  root.innerHTML = `
  <header class="ts-top">
    <button class="ts-link" type="button" data-action="back-to-board">← 期末复习</button>
    <h1>术语检查</h1>
    <div class="ts-segment" role="group" aria-label="课程">
      <button type="button" data-course="AC6761">AC6761</button>
      <button type="button" data-course="IS5113" aria-pressed="true">IS5113</button>
    </div>
    <div class="ts-top-gap"></div>
    <span class="ts-muted ts-sync" data-sync role="status"></span>
    <button class="ts-link" type="button" data-action="sync" hidden>重试保存</button>
    <button class="ts-link" type="button" data-view="history">练习历史</button>
  </header>
  <div class="ts-layout">
    <button class="ts-mobile" type="button" data-action="menu" aria-controls="ts-sidebar" aria-expanded="false">复习节点</button>
    <nav class="ts-sidebar" id="ts-sidebar" aria-label="复习节点">
      <div class="ts-views" role="group" aria-label="练习入口">
        <button type="button" data-view="study" aria-pressed="true">按节点学习</button>
        <button type="button" data-view="mistakes">错词复习 <span data-count>0</span></button>
      </div>
      <label for="ts-search">复习顺序</label>
      <input id="ts-search" type="search" placeholder="查节点或术语" aria-label="查找节点或术语">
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
  const nodes = root.querySelector('[data-nodes]');
  const main = root.querySelector('[data-workspace]');
  const search = root.querySelector('#ts-search');
  const mobile = root.querySelector('[data-action="menu"]');
  const shell = root.querySelector('.ts-layout');
  const expandedModules = new Set();
  const previous = new Map();
  const sync = termSync(adapter, (status) => {
    root.querySelector('[data-sync]').textContent = status === 'saving' ? '保存中…' : status === 'error' ? '还有记录待保存' :
      adapter.kind === 'browser' ? '保存在此浏览器' : '云端已保存';
    root.querySelector('[data-action="sync"]').hidden = status !== 'error';
  });

  function persist(attempt) {
    const changes = checkpointEntries(state).filter(([key,value]) => {
      const serialized = JSON.stringify(value);
      if (previous.get(key) === serialized) return false;
      previous.set(key,serialized);
      return true;
    });
    sync.enqueue(changes, attempt);
  }

  const escape = (text) => String(text).replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const newRound = () => ({id:crypto.randomUUID(),step:0,index:0,feedback:null,answered:0,correct:0});
  const currentTopic = () => topics[state.selected[state.course]];
  const currentMode = () => state.settings[currentTopic().id] || 'full';
  const roundKey = () => `${currentTopic().id}/${currentMode()}`;
  const activeRound = () => state.rounds[roundKey()] || (state.rounds[roundKey()] = newRound());

  function pending() {
    const seen = new Map();
    for (const entry of [...state.attempts,...latest].sort((a,b) => b.time-a.time)) {
      if (topics[entry.topic]?.course !== state.course) continue;
      const key = `${entry.topic}/${entry.word}/${entry.phase}`;
      if (!seen.has(key)) seen.set(key, entry);
    }
    return [...seen.values()].filter((entry) => !entry.ok);
  }

  function currentQuestion() {
    if (view === 'retry') {
      const item = retry.items[retry.index];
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
    const others = [...indexes.slice(start),...indexes.slice(0,start)].slice(0,3);
    const position = (q.index * 3 + q.topic.questionOrder + Number(q.phase === 'cnEn') * 2) % (others.length + 1);
    others.splice(position, 0, q.word);
    return others;
  }

  function markDiff(edits, side) {
    return edits.map((edit) => {
      const value = escape(edit[side]);
      if (!value || edit.kind === 'match') return value;
      return side === 'from' ? `<del class="ts-removed">${value}</del>` : `<ins class="ts-added">${value}</ins>`;
    }).join('');
  }

  function readResult(q, expected, feedback) {
    if (!feedback) return '';
    const edits = q.phase === 'spell' && feedback.label === '拼写有误' ? scoreSpelling(feedback.answer, q.topic.words[q.word], q.topic).diff : null;
    const diff = edits ? `
      <p>你的拼写　<span lang="en">${markDiff(edits, 'from')}</span></p>
      <p>对应写法　<span lang="en">${markDiff(edits, 'to')}</span></p>` : '';
    return `<div class="ts-feedback" ${feedback.ok ? '' : 'data-bad'} aria-live="polite">
      <strong>${escape(feedback.label)}${feedback.note ? ` · ${escape(feedback.note)}` : ''}</strong>
      ${diff}<p>${q.phase === 'spell' ? '课内写法' : '正确答案'}　${escape(expected)}</p>
    </div>`;
  }

  function renderNodes() {
    const term = search.value.trim().toLowerCase();
    const current = currentTopic().id;
    const visible = courses[state.course].map(([id]) => topics[id]).filter((topic) =>
      `${topic.title} ${topic.reference} ${topic.order + 1} ${topic.words.map(([zh, en]) => `${zh} ${en}`).join(' ')}`.toLowerCase().includes(term));
    const topicRow = (topic) => {
      const complete = Object.entries(state.rounds).some(([key, round]) => key.startsWith(`${topic.id}/`) && round.done);
      return `<li><button class="ts-node" type="button" data-topic="${topic.id}" ${topic.id === current && view === 'study' ? 'aria-current="step"' : ''}>
        <span class="ts-ordinal">${String(topic.order + 1).padStart(2, '0')}</span>
        <span>${topic.title}</span><span class="ts-count">${complete ? '已练' : topic.words.length + ' 词'}</span>
      </button></li>`;
    };
    const groups = state.course === 'IS5113' ? moduleTitles.map((title, index) => {
      const module = index + 1;
      const topicsInModule = visible.filter((topic) => topic.module === module);
      if (!topicsInModule.length) return '';
      const opened = term || currentTopic().module === module || expandedModules.has(module);
      return `<li><details data-module="${module}" ${opened ? 'open' : ''}>
        <summary><span class="ts-ordinal">M${String(module).padStart(2,'0')}</span> ${title}</summary>
        <ol>${topicsInModule.map(topicRow).join('')}</ol></details></li>`;
    }).join('') : visible.map(topicRow).join('');
    nodes.innerHTML = groups || '<li class="ts-muted">没有匹配的节点或术语</li>';
  }

  function renderHeading() {
    const topic = currentTopic();
    const mode = currentMode();
    const steps = modes[mode];
    const stepIndex = activeRound().step;
    return `<div class="ts-heading"><div><p class="ts-muted">${topic.reference}</p><h2>${topic.title}</h2></div>
      <div class="ts-segment ts-mode" role="group" aria-label="练习模式">
        <button type="button" data-mode="full" aria-pressed="${mode === 'full'}">完整模式</button>
        <button type="button" data-mode="simple" aria-pressed="${mode === 'simple'}">极简模式</button>
      </div></div>
      <ol class="ts-steps" aria-label="练习阶段">${steps.map((phase, index) =>
        `<li class="ts-step" ${index === stepIndex ? 'aria-current="step"' : index < stepIndex ? 'data-done' : ''}>${index + 1} ${phaseLabels[phase]}</li>`).join('')}</ol>`;
  }

  function renderQuestion(q) {
    const word = q.topic.words[q.word];
    const result = q.feedback;
    const progress = q.index + Number(Boolean(result));
    const status = `<div class="ts-status ts-muted"><span>${view === 'retry' ? q.topic.title + ' · ' : ''}${phaseLabels[q.phase]}</span><span>${q.index + 1} / ${q.total}</span></div>
      <progress aria-label="当前阶段进度" value="${progress}" max="${q.total}"></progress>`;
    const last = q.index === q.total - 1;
    const next = `<button type="button" class="ts-primary" data-action="advance">${q.phase === 'look' ? last ? '开始英选中' : '下一张' : last && view === 'retry' ? '完成复习' : '继续'}</button>`;
    if (q.phase === 'look') {
      return `<article class="ts-card">${status}
        <div class="ts-flash"><p class="ts-word" lang="en">${escape(word[1])}</p><p class="ts-definition">${escape(word[0])}</p></div>
        <div class="ts-row">${next}${q.index ? '<button type="button" data-action="back-card">上一张</button>' : ''}</div>
      </article>`;
    }
    if (q.phase === 'spell') {
      return `<article class="ts-card">${status}
        <p class="ts-word">${escape(word[0])}</p>
        <label class="ts-field">按中文提示拼写完整英文术语<input type="text" data-spell autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="120" ${result ? `readonly value="${escape(result.answer)}"` : 'required'}></label>
        ${readResult(q, word[1], result)}
        <div class="ts-row">${result ? next : '<button type="button" class="ts-primary" data-action="check">检查拼写</button><button type="button" data-action="reveal">看答案</button>'}</div>
      </article>`;
    }
    const promptSide = q.phase === 'enCn' ? 1 : 0;
    const answerSide = 1 - promptSide;
    return `<article class="ts-card">${status}
      <p class="ts-word" lang="${promptSide === 1 ? 'en' : 'zh-CN'}">${escape(word[promptSide])}</p>
      <p>${promptSide === 1 ? '选出对应的中文' : '选出对应的英文'}</p>
      <div class="ts-options">${optionsFor(q).map((option, index) => `<button type="button" class="ts-option" data-choice="${option}" ${result ? 'disabled' : ''} ${result && option === q.word ? 'data-result="right"' : result && option === result.choice ? 'data-result="wrong"' : ''}>
        <span class="ts-muted" aria-hidden="true">${index + 1}</span><span lang="${answerSide === 1 ? 'en' : 'zh-CN'}">${escape(q.topic.words[option][answerSide])}</span>
      </button>`).join('')}</div>
      ${readResult(q, word[answerSide], result)}${result ? `<div class="ts-row">${next}</div>` : ''}
    </article>`;
  }

  function renderReview() {
    const q = currentQuestion();
    const title = view === 'retry' ? '<h2>错词复习</h2>' : renderHeading();
    if (q) {
      const description = q.phase === 'look' || q.feedback ? wordExplanation(q.topic, q.word) : null;
      const explanation = description ? `<aside class="ts-gloss" aria-label="中英解释">
        <h3>中英解释</h3><p class="ts-gloss-cn" lang="zh-CN">${escape(description[0])}</p>
        <p class="ts-gloss-en" lang="en">${escape(description[1])}</p>
        ${description[2] ? `<span class="ts-muted">课件 ${escape(description[2])}</span>` : ''}
      </aside>` : '';
      return `${title}<div class="ts-activity${explanation ? ' ts-activity-with-gloss' : ''}">${renderQuestion(q)}${explanation}</div>`;
    }
    const completed = view === 'retry' ? retry : activeRound();
    const next = courses[state.course][currentTopic().order + 1]?.[0];
    return `${title}<article class="ts-card">
      <h3>${view === 'retry' ? '本轮错词复习完成' : '本节点本轮练习完成'}</h3>
      <p>${completed.correct} / ${completed.answered} 题答对</p>
      <div class="ts-row">
        ${view === 'study' && next ? `<button class="ts-primary" type="button" data-topic="${next}">练下一个节点</button>` : ''}
        ${view === 'study' ? '<button type="button" data-action="restart">重练本节点</button>' : ''}
        <button type="button" data-view="mistakes">查看待复习</button><button type="button" data-view="history">练习历史</button>
      </div>
    </article>`;
  }

  function renderRecords() {
    const mistakes = view === 'mistakes';
    const entries = mistakes ? pending() : state.attempts.filter((entry) => topics[entry.topic].course === state.course);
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
      return `<p class="ts-muted">${phaseLabels[entry.phase]} · ${escape(entry.label)}<br>
        作答　${escape(entry.answer || '—')}<br>答案　${escape(expected)}</p>`;
    }
    const rows = mistakes ? entries.map((entry) => `<details><summary>${topics[entry.topic].words[entry.word][0]} · ${phaseLabels[entry.phase]}</summary>${attemptLine(entry)}</details>`) :
      [...groups.values()].map((group) => {
        const timestamp = new Date(group[0].time).toLocaleString('zh-CN', {timeZone:'Asia/Shanghai', month:'short', day:'numeric', hour:'2-digit', minute:'2-digit'});
        const label = group[0].mode === 'retry' ? '错词复习' : group[0].mode === 'simple' ? '极简模式' : '完整模式';
        return `<details><summary>${timestamp} · ${topics[group[0].topic].title} · ${label} · ${group.filter((entry) => entry.ok).length}/${group.length} 正确</summary>${group.slice().reverse().map(attemptLine).join('')}</details>`;
      });
    return `<div class="ts-heading"><h2>${mistakes ? '错词复习' : '练习历史'}</h2><button type="button" data-view="study">返回节点练习</button></div>
      <article class="ts-card">
        ${entries.length ? `<div class="ts-history">${rows.join('')}</div>` : `<p>${mistakes ? '目前没有待复习的错词' : '完成作答后，练习记录会显示在这里'}</p>`}
        ${mistakes && entries.length ? `<div class="ts-row"><button class="ts-primary" type="button" data-action="retry">重练 ${entries.length} 题</button></div>` : ''}
        ${!mistakes && historyCursor ? '<div><button type="button" data-action="older">查看更早的记录</button></div>' : ''}
      </article>`;
  }

  function setMenu(open) {
    shell.toggleAttribute('data-menu', open);
    mobile.setAttribute('aria-expanded', String(open));
  }

  function render() {
    root.querySelectorAll('[data-course]').forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.course === state.course)));
    root.querySelectorAll('.ts-top [data-view], .ts-views [data-view]').forEach((button) => {
      const selected = view === 'retry' ? 'mistakes' : view;
      button.setAttribute('aria-pressed', String(button.dataset.view === selected));
    });
    mobile.textContent = `复习节点与错词 · ${currentTopic().title}`;
    root.querySelector('[data-count]').textContent = pending().length;
    renderNodes();
    main.innerHTML = `<div class="ts-work">${view === 'study' || view === 'retry' ? renderReview() : renderRecords()}</div>`;
  }

  function record(q, feedback, answer, choice) {
    const entry = {id:crypto.randomUUID(),topic:q.topic.id, word:q.word, phase:q.phase, round:q.id, mode:view === 'retry' ? 'retry' : currentMode(),
      time:Date.now(), ok:feedback.ok, label:feedback.label, answer};
    state.attempts.unshift(entry);
    const round = view === 'retry' ? retry : activeRound();
    round.feedback = {ok:feedback.ok, label:feedback.label, note:feedback.note ?? '', answer, choice:choice ?? null};
    round.answered++;
    if (feedback.ok) round.correct++;
    persist(entry);
    render();
    main.querySelector('[data-action="advance"]').focus();
  }

  function checkSpelling(reveal = false) {
    const input = main.querySelector('[data-spell]');
    const q = currentQuestion();
    if (!input || q.feedback) return;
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
      }
    }
    persist();
    render();
    main.querySelector('[data-spell], [data-choice], .ts-primary')?.focus();
  }

  search.addEventListener('input', renderNodes);
  nodes.addEventListener('click', (event) => {
    const group = event.target.closest('summary')?.parentElement;
    if (!group?.matches('details[data-module]') || search.value.trim()) return;
    const module = Number(group.dataset.module);
    if (group.open) expandedModules.delete(module);
    else expandedModules.add(module);
  });
  root.addEventListener('keydown', (event) => {
    if (event.isComposing || event.keyCode === 229 || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.target.matches('[data-spell]') && event.key === 'Enter') {
      event.preventDefault();
      checkSpelling();
    } else if (!event.target.matches('input, textarea') && /^[1-4]$/.test(event.key)) {
      const choice = main.querySelectorAll('[data-choice]:enabled')[Number(event.key) - 1];
      if (choice) { event.preventDefault(); choice.click(); }
    }
  });
  root.addEventListener('click', (event) => {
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
      if (q.feedback) return;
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
    if (course) {
      state.course = course;
      view = 'study';
      search.value = '';
    }
    if (topic) {
      state.selected[state.course] = topic;
      view = 'study';
      setMenu(false);
    }
    if (destination) {
      view = destination;
      setMenu(false);
    }
    if (mode) state.settings[currentTopic().id] = mode;
    if (action === 'back-card') activeRound().index--;
    if (action === 'restart') state.rounds[roundKey()] = newRound();
    if (action === 'retry') {
      retry = {...newRound(), items:pending()};
      view = 'retry';
    }
    if (course || topic || mode || action === 'back-card' || action === 'restart') persist();
    render();
    if (topic) {
      const focusTarget = mobile.getClientRects().length ? mobile : nodes.querySelector('[aria-current="step"]');
      focusTarget?.focus();
    }
    if (mode) main.querySelector(`[data-mode="${mode}"]`)?.focus();
    if (action === 'retry') main.querySelector('[data-spell], [data-choice]')?.focus();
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
    main.innerHTML = '<p role="status">正在读取术语练习…</p>';
    try {
      const saved = await adapter.read();
      if (!root.isConnected) return;
      restoreCheckpoints(state, saved.checkpoints);
      latest = saved.latest;
      state.attempts = saved.attempts;
      historyCursor = saved.before;
      for (const [key,value] of checkpointEntries(state)) previous.set(key, JSON.stringify(value));
      if (Object.hasOwn(courses, requestedCourse)) state.course = requestedCourse;
      hasLoaded = true;
      root.querySelector('[data-sync]').textContent = adapter.kind === 'browser' ? '保存在此浏览器' : '当前账号 · 私人记录';
      render();
    } catch {
      if (root.isConnected) main.innerHTML = '<div class="ts-card"><p role="alert">暂时无法读取练习进度。</p><div><button type="button" data-action="load">重试读取</button></div></div>';
    }
  }
  await load();
}
