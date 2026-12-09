import {topics} from './term-study-data.mjs';
export const clean = (text) => text.normalize('NFKC').toLowerCase().replace(/[‐‑–—-]/g, ' ').replace(/\s+/g, ' ').trim();

  function editsBetween(input, target) {
    const scores = Array.from({length:input.length + 1}, () => Array(target.length + 1).fill(0));
    for (let i = 0; i <= input.length; i++) scores[i][0] = i;
    for (let j = 0; j <= target.length; j++) scores[0][j] = j;
    for (let i = 1; i <= input.length; i++) {
      for (let j = 1; j <= target.length; j++) {
        const cost = Number(input[i - 1] !== target[j - 1]);
        scores[i][j] = Math.min(scores[i - 1][j] + 1, scores[i][j - 1] + 1, scores[i - 1][j - 1] + cost);
        if (i > 1 && j > 1 && input[i - 1] === target[j - 2] && input[i - 2] === target[j - 1]) {
          scores[i][j] = Math.min(scores[i][j], scores[i - 2][j - 2] + 1);
        }
      }
    }
    const edits = [];
    let i = input.length;
    let j = target.length;
    while (i || j) {
      let prevI = i;
      let prevJ = j;
      let kind;
      if (i && j && input[i - 1] === target[j - 1] && scores[i][j] === scores[i - 1][j - 1]) {
        prevI--; prevJ--; kind = 'match';
      } else if (i > 1 && j > 1 && input[i - 1] === target[j - 2] && input[i - 2] === target[j - 1] && scores[i][j] === scores[i - 2][j - 2] + 1) {
        prevI -= 2; prevJ -= 2; kind = 'swap';
      } else if (i && scores[i][j] === scores[i - 1][j] + 1) {
        prevI--; kind = 'extra';
      } else if (j && scores[i][j] === scores[i][j - 1] + 1) {
        prevJ--; kind = 'missing';
      } else {
        prevI--; prevJ--; kind = 'replace';
      }
      edits.push({kind, from:input.slice(prevI, i), to:target.slice(prevJ, j)});
      i = prevI;
      j = prevJ;
    }
    return {distance:scores[input.length][target.length], edits:edits.reverse()};
  }

  const spellings = (word) => [word[1], ...(word[2] || [])];
  const showGrapheme = (part) => part === ' ' ? '空格' : `「${part}」`;
  const editLabel = ({kind, from, to}) => ({
    extra:`多写了 ${showGrapheme(from)}`,
    missing:`漏写了 ${showGrapheme(to)}`,
    replace:`把 ${showGrapheme(from)} 改为 ${showGrapheme(to)}`,
    swap:`${showGrapheme(from)} 顺序颠倒`
  }[kind]);

export function scoreSpelling(text, word, topic) {
    const typed = clean(text);
    const accepted = spellings(word);
    if (accepted.some((form) => clean(form) === typed)) return {ok:true, label:'答对了'};
    const known = Object.values(topics).filter((item) => item.course === topic.course).flatMap((item) => item.words)
      .find((item) => item !== word && spellings(item).some((form) => clean(form) === typed));
    if (known) return {ok:false, label:'术语混淆', note:`你写的是「${known[0]}」`};
    const comparisons = accepted.map((form) => editsBetween(typed, clean(form))).sort((a, b) => a.distance - b.distance);
    const closest = comparisons[0];
    if (closest.distance > (clean(word[1]).length >= 11 ? 2 : 1)) return {ok:false, label:'术语不匹配'};
    const edits = closest.edits.filter((edit) => edit.kind !== 'match');
    return {ok:false, label:'拼写有误', note:edits.map(editLabel).join('、'), diff:closest.edits};
  }

