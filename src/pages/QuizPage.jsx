import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getQuestionsByTopicId, getTopicById, saveQuizResult } from '../api/quizApi.js';
import { useAuth } from '../contexts/AuthContext.jsx';

export default function QuizPage() {
  const { topicId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const topic = getTopicById(topicId);
  const questions = useMemo(() => getQuestionsByTopicId(topicId), [topicId]);
  const [answers, setAnswers] = useState({});
  const [error, setError] = useState('');

  if (!topic) {
    return (
      <div className="card empty-state">
        <h2>Không tìm thấy chủ đề</h2>
        <Link className="btn btn-primary" to="/topics">
          Quay lại danh sách chủ đề
        </Link>
      </div>
    );
  }

  function handleSelect(questionId, answerIndex) {
    setAnswers((prev) => ({ ...prev, [questionId]: answerIndex }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setError('');

    if (Object.keys(answers).length !== questions.length) {
      setError('Bạn cần trả lời tất cả câu hỏi trước khi nộp bài.');
      return;
    }

    const result = saveQuizResult({
      userId: user.id,
      topicId,
      answers,
    });

    navigate(`/histories/${result.id}`);
  }

  return (
    <section>
      <div className="page-title quiz-title">
        <div>
          <h2>Luyện tập: {topic.name}</h2>
          <p>{topic.description}</p>
        </div>
        <span className="badge badge-large">
          Đã chọn {Object.keys(answers).length}/{questions.length}
        </span>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <form className="quiz-form" onSubmit={handleSubmit}>
        {questions.map((question, questionIndex) => (
          <article className="card question-card" key={question.id}>
            <h3>
              Câu {questionIndex + 1}. {question.question}
            </h3>

            <div className="answer-list">
              {question.answers.map((answer, answerIndex) => (
                <label className="answer-item" key={answer}>
                  <input
                    type="radio"
                    name={question.id}
                    value={answerIndex}
                    checked={answers[question.id] === answerIndex}
                    onChange={() => handleSelect(question.id, answerIndex)}
                  />
                  <span>{answer}</span>
                </label>
              ))}
            </div>
          </article>
        ))}

        <div className="quiz-actions">
          <Link className="btn btn-outline" to="/topics">
            Quay lại
          </Link>
          <button className="btn btn-primary" type="submit">
            Nộp bài
          </button>
        </div>
      </form>
    </section>
  );
}
