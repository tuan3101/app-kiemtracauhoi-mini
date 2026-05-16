import { Link } from 'react-router-dom';
import { getResultsByUserId, getTopicById } from '../api/quizApi.js';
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

export default function HistoriesPage() {
  const { user } = useAuth();
  const results = getResultsByUserId(user.id);

  return (
    <section>
      <div className="page-title">
        <h2>Danh sách những bài đã luyện tập</h2>
        <p>Xem lại kết quả từng lần làm bài và luyện tập lại chủ đề.</p>
      </div>

      {results.length === 0 ? (
        <div className="card empty-state">
          <h3>Bạn chưa luyện tập bài nào</h3>
          <p>Hãy chọn một chủ đề để bắt đầu làm bài trắc nghiệm.</p>
          <Link className="btn btn-primary" to="/topics">
            Đi tới danh sách chủ đề
          </Link>
        </div>
      ) : (
        <div className="history-list">
          {results.map((result) => {
            const topic = getTopicById(result.topicId);

            return (
              <article className="card history-card" key={result.id}>
                <div>
                  <span className="badge">{formatDate(result.createdAt)}</span>
                  <h3>{topic?.name || 'Không rõ chủ đề'}</h3>
                  <p>
                    Đúng: <strong>{result.correctCount}</strong> | Sai:{' '}
                    <strong>{result.wrongCount}</strong> | Tỷ lệ đúng:{' '}
                    <strong>{result.percent}%</strong>
                  </p>
                </div>

                <div className="history-actions">
                  <Link className="btn btn-outline" to={`/histories/${result.id}`}>
                    Xem chi tiết
                  </Link>
                  <Link className="btn btn-primary" to={`/topics/${result.topicId}/quiz`}>
                    Luyện tập lại
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
