import {courses, modes, topics} from '../src/term-study-data.mjs';
import {HttpError} from './policy.mjs';

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const attemptPhases = new Set(['enCn', 'cnEn', 'spell']);
const validCourse = (value) => Object.hasOwn(courses, value);
const validMode = (value) => Object.hasOwn(modes, value);
const validTopic = (value) => Object.hasOwn(topics, value);
const validTime = (value) => Number.isSafeInteger(value) && value > 0 && value <= Date.now() + 600000;
const boundedText = (value, length) => typeof value === 'string' && value.length <= length;
const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

function validateFeedback(feedback, topic) {
  return feedback === null || (isObject(feedback) && typeof feedback.ok === 'boolean' &&
    boundedText(feedback.answer, 120) && boundedText(feedback.label, 40) && boundedText(feedback.note, 120) &&
    (feedback.choice === null || (Number.isInteger(feedback.choice) && feedback.choice >= 0 && feedback.choice < topic.words.length)));
}

function validateIgnored(value, topic) {
  return Array.isArray(value) && value.length <= topic.words.length &&
    value.every((idx, pos) => Number.isInteger(idx) && idx >= 0 && idx < topic.words.length && (pos === 0 || idx > value[pos - 1]));
}

function validateCheckpoint({key, stamp, value}) {
  if (!boundedText(key, 70) || !validTime(stamp)) return false;
  if (key === 'course') return validCourse(value);
  const [group, loc, extra] = key.split(':');
  if (!loc || extra !== undefined) return false;
  if (group === 'selected') return validCourse(loc) && validTopic(value) && topics[value].course === loc;
  if (group === 'settings') return validTopic(loc) && validMode(value);
  if (group === 'ignored') return validTopic(loc) && validateIgnored(value, topics[loc]);
  if (group !== 'round' || !isObject(value)) return false;
  const [id, mode, remainder] = loc.split('/');
  if (remainder !== undefined || !validTopic(id) || !validMode(mode)) return false;
  const topic = topics[id];
  return uuid.test(value.id) && Number.isInteger(value.step) && value.step >= 0 && value.step <= modes[mode].length &&
    Number.isInteger(value.index) && value.index >= 0 && value.index < topic.words.length && validateFeedback(value.feedback, topic) &&
    Number.isInteger(value.answered) && value.answered >= 0 && value.answered <= topic.words.length * 3 &&
    Number.isInteger(value.correct) && value.correct >= 0 && value.correct <= value.answered &&
    (value.done === undefined || typeof value.done === 'boolean') &&
    Object.keys(value).every((field) => ['id', 'step', 'index', 'feedback', 'answered', 'correct', 'done'].includes(field));
}

function validateAttempt(tryAnswer) {
  return isObject(tryAnswer) && uuid.test(tryAnswer.id) && uuid.test(tryAnswer.round) && validTopic(tryAnswer.topic) &&
    Number.isInteger(tryAnswer.word) && tryAnswer.word >= 0 && tryAnswer.word < topics[tryAnswer.topic].words.length &&
    attemptPhases.has(tryAnswer.phase) && (tryAnswer.mode === 'retry' || validMode(tryAnswer.mode)) &&
    validTime(tryAnswer.time) && typeof tryAnswer.ok === 'boolean' && boundedText(tryAnswer.label, 40) && boundedText(tryAnswer.answer, 120);
}

export function parseTermStudyWrite(body) {
  const {checkpoints, attempts} = body;
  if (!Array.isArray(checkpoints) || !Array.isArray(attempts) || checkpoints.length > 40 || attempts.length > 40 ||
    Buffer.byteLength(JSON.stringify(body)) > 60000 ||
    !checkpoints.every((item) => isObject(item) && validateCheckpoint(item)) ||
    new Set(checkpoints.map((item) => item.key)).size !== checkpoints.length || !attempts.every(validateAttempt)) {
    throw new HttpError(400, '术语练习记录无效。');
  }
  return {checkpoints:checkpoints.map(({key, stamp, value}) => ({key, stamp, value})),
    attempts:attempts.map(({id, topic, word, phase, round, mode, time, ok, label, answer}) =>
      ({id, topic, word, phase, round, mode, time, ok, label, answer}))};
}

export function readTermStudyCursor(url) {
  const raw = url.searchParams.get('before');
  if (raw === null) return null;
  if (!/^\d{1,16}$/.test(raw) || !Number.isSafeInteger(Number(raw)) || Number(raw) < 1) {
    throw new HttpError(400, '练习历史页码无效。');
  }
  return Number(raw);
}
