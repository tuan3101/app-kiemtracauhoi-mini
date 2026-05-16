import { STORAGE_KEYS, readStorage, writeStorage } from './storage.js';
import { createId } from '../utils/id.js';

export function getTopics() {
  return readStorage(STORAGE_KEYS.topics, []);
}

export function getTopicById(topicId) {
  return getTopics().find((topic) => topic.id === topicId) || null;
}

export function getQuestionsByTopicId(topicId) {
  return readStorage(STORAGE_KEYS.questions, []).filter(
    (question) => question.topicId === topicId
  );
}

export function getQuestionById(questionId) {
  return readStorage(STORAGE_KEYS.questions, []).find(
    (question) => question.id === questionId
  );
}

export function getResultsByUserId(userId) {
  return readStorage(STORAGE_KEYS.results, [])
    .filter((result) => result.userId === userId)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export function getResultById(resultId) {
  return readStorage(STORAGE_KEYS.results, []).find(
    (result) => result.id === resultId
  );
}

export function saveQuizResult({ userId, topicId, answers }) {
  const questions = getQuestionsByTopicId(topicId);
  const checkedAnswers = questions.map((question) => {
    const selectedAnswer = Number(answers[question.id]);

    return {
      questionId: question.id,
      selectedAnswer,
      correctAnswer: question.correctAnswer,
      isCorrect: selectedAnswer === question.correctAnswer,
    };
  });

  const totalQuestions = checkedAnswers.length;
  const correctCount = checkedAnswers.filter((answer) => answer.isCorrect).length;
  const wrongCount = totalQuestions - correctCount;
  const percent = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  const newResult = {
    id: createId('result'),
    userId,
    topicId,
    answers: checkedAnswers,
    totalQuestions,
    correctCount,
    wrongCount,
    percent,
    createdAt: new Date().toISOString(),
  };

  const currentResults = readStorage(STORAGE_KEYS.results, []);
  writeStorage(STORAGE_KEYS.results, [newResult, ...currentResults]);

  return newResult;
}
