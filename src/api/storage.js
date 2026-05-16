import { topics, questions } from '../data/seedData.js';

const STORAGE_KEYS = {
  users: 'quiz_users',
  topics: 'quiz_topics',
  questions: 'quiz_questions',
  results: 'quiz_results',
};

export function readStorage(key, defaultValue = []) {
  const rawData = localStorage.getItem(key);

  if (!rawData) return defaultValue;

  try {
    return JSON.parse(rawData);
  } catch (error) {
    console.error(`Không đọc được localStorage key: ${key}`, error);
    return defaultValue;
  }
}

export function writeStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function initDatabase() {
  if (!localStorage.getItem(STORAGE_KEYS.topics)) {
    writeStorage(STORAGE_KEYS.topics, topics);
  }

  if (!localStorage.getItem(STORAGE_KEYS.questions)) {
    writeStorage(STORAGE_KEYS.questions, questions);
  }

  if (!localStorage.getItem(STORAGE_KEYS.users)) {
    writeStorage(STORAGE_KEYS.users, []);
  }

  if (!localStorage.getItem(STORAGE_KEYS.results)) {
    writeStorage(STORAGE_KEYS.results, []);
  }
}

export { STORAGE_KEYS };
