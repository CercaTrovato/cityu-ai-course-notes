const storageKey = 'cityu-term-practice-v1';

export function browserTermStorage() {
  function read() {
    let stored;
    try { stored = JSON.parse(localStorage.getItem(storageKey)); } catch { /* A malformed or obsolete local record can be ignored. */ }
    return stored || {checkpoints:{}, attempts:[]};
  }
  return {
    kind:'browser',
    async read() {
      const {checkpoints, attempts} = read();
      return {checkpoints:Object.fromEntries(Object.values(checkpoints).map(({key,value}) => [key,value])), attempts, latest:[], before:null};
    },
    async save({checkpoints, attempts}) {
      const previous = read();
      for (const checkpoint of checkpoints) {
        if ((previous.checkpoints[checkpoint.key]?.stamp ?? 0) <= checkpoint.stamp) previous.checkpoints[checkpoint.key] = checkpoint;
      }
      const merged = new Map(previous.attempts.map((entry) => [entry.id,entry]));
      for (const entry of attempts) merged.set(entry.id,entry);
      previous.attempts = [...merged.values()].sort((a,b) => b.time-a.time);
      localStorage.setItem(storageKey, JSON.stringify(previous));
    }
  };
}

export function checkpointEntries(state) {
  const base = [['course', state.course], ...['selected', 'settings', 'rounds'].flatMap((group) =>
    Object.entries(state[group] || {}).map(([key, value]) => [`${group === 'rounds' ? 'round' : group}:${key}`, value]))];
  const ignored = Object.entries(state.ignored || {}).map(([key, value]) => [`ignored:${key}`, value]);
  return [...base, ...ignored];
}

export function restoreCheckpoints(state, checkpoints) {
  if (!state.ignored) state.ignored = {};
  const groups = {selected:state.selected, settings:state.settings, round:state.rounds, ignored:state.ignored};
  for (const [key,value] of Object.entries(checkpoints)) {
    if (key === 'course') state.course = value;
    else {
      const [group, id] = key.split(':');
      if (Object.hasOwn(groups,group)) groups[group][id] = value;
    }
  }
}

export function termSync(adapter, report) {
  const changed = new Map();
  const queuedAttempts = new Map();
  let lastStamp = 0;
  let busy = false;

  async function flush() {
    if (busy || (!changed.size && !queuedAttempts.size)) return;
    busy = true;
    report('saving');
    try {
      while (changed.size || queuedAttempts.size) {
        const checkpoints = [...changed.values()].slice(0,20);
        const attempts = [...queuedAttempts.values()].slice(0,20);
        await adapter.save({checkpoints,attempts});
        for (const entry of checkpoints) if (changed.get(entry.key) === entry) changed.delete(entry.key);
        for (const entry of attempts) queuedAttempts.delete(entry.id);
      }
      report('saved');
    } catch {
      report('error');
    } finally {
      busy = false;
    }
  }

  return {
    flush,
    enqueue(entries, attempt) {
      lastStamp = Math.max(Date.now(), lastStamp + 1);
      for (const [key,value] of entries) changed.set(key,{key,stamp:lastStamp,value:structuredClone(value)});
      if (attempt) queuedAttempts.set(attempt.id,attempt);
      void flush();
    }
  };
}
