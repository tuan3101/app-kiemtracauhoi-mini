import { Link } from 'react-router-dom';
import { getQuestionsByTopicId, getTopics } from '../api/quizApi.js';

export default function TopicsPage() {
  const topics = getTopics();

  return (
    <section>
      <div className="page-title">
        <h2>Danh sách chủ đề luyện tập</h2>
        <p>Chọn một chủ đề để bắt đầu làm bài trắc nghiệm.</p>
      </div>

      <div className="topic-grid">
        {topics.map((topic) => {
          const totalQuestions = getQuestionsByTopicId(topic.id).length;

          return (
            <article className="card topic-card" key={topic.id}>
              <div>
                <span className="badge">{totalQuestions} câu hỏi</span>
                <h3>{topic.name}</h3>
                <p>{topic.description}</p>
              </div>

              <Link className="btn btn-primary" to={`/topics/${topic.id}/quiz`}>
                Luyện tập
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}
