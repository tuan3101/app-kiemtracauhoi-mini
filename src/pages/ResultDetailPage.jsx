import { Link, useParams } from 'react-router-dom';
import {
  getQuestionById,
  getResultById,
  getTopicById,
} from '../api/quizApi.js';
import { useAuth } from '../contexts/AuthContext.jsx';

function formatDate(value) {
  return new Intl.DateTimeFormat('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date(value));
}

export default function ResultDetailPage() {
  const { resultId } = useParams();
  const { user } = useAuth();
  const result = getResultById(resultId);

  if (!result || result.userId !== user.id) {
    return (
      <div className="card empty-state">
        <h2>Không tìm thấy kết quả luyện tập</h2>
        <Link className="btn btn-primary" to="/histories">
          Quay lại danh sách bài đã luyện tập
        </Link>
      </div>
    );
  }

  const topic = getTopicById(result.topicId);

  return (
    <section>
      <div className="card result-summary">
        <div>
          <span className="badge">{formatDate(result.createdAt)}</span>
          <h2>Kết quả luyện tập: {topic?.name}</h2>
          <p>
            Bạn trả lời đúng {result.correctCount}/{result.totalQuestions} câu.
          </p>
        </div>

        <div className="score-circle">
          <strong>{result.percent}%</strong>
          <span>đúng</span>
        </div>
      </div>

      <div className="result-stats">
        <div className="card stat-card">
          <span>Số câu đúng</span>
          <strong>{result.correctCount}</strong>
        </div>
        <div className="card stat-card">
          <span>Số câu sai</span>
          <strong>{result.wrongCount}</strong>
        </div>
        <div className="card stat-card">
          <span>Tổng câu</span>
          <strong>{result.totalQuestions}</strong>
        </div>
      </div>

      <div className="review-list">
        {result.answers.map((answer, index) => {
          const question = getQuestionById(answer.questionId);

          if (!question) return null;

          return (
            <article className="card review-card" key={answer.questionId}>
              <div className="review-header">
                <h3>
                  Câu {index + 1}. {question.question}
                </h3>
                <span className={`result-label ${answer.isCorrect ? 'correct' : 'wrong'}`}>
                  {answer.isCorrect ? 'Đúng' : 'Sai'}
                </span>
              </div>

              <div className="review-answer-list">
                {question.answers.map((text, answerIndex) => {
                  const isUserSelected = answer.selectedAnswer === answerIndex;
                  const isCorrectAnswer = question.correctAnswer === answerIndex;

                  return (
                    <div
                      className={`review-answer ${isCorrectAnswer ? 'correct-answer' : ''} ${
                        isUserSelected && !isCorrectAnswer ? 'wrong-answer' : ''
                      }`}
                      key={text}
                    >
                      <span>{text}</span>
                      {isCorrectAnswer && <strong>Đáp án đúng</strong>}
                      {isUserSelected && !isCorrectAnswer && <strong>Bạn chọn</strong>}
                    </div>
                  );
                })}
              </div>
            </article>
          );
        })}
      </div>

      <div className="quiz-actions">
        <Link className="btn btn-outline" to="/histories">
          Danh sách bài đã luyện tập
        </Link>
        <Link className="btn btn-primary" to={`/topics/${result.topicId}/quiz`}>
          Luyện tập lại chủ đề này
        </Link>
      </div>
    </section>
  );
}
