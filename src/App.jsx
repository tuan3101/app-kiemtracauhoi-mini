import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import PublicOnlyRoute from './components/PublicOnlyRoute.jsx';
import HistoriesPage from './pages/HistoriesPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import QuizPage from './pages/QuizPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import ResultDetailPage from './pages/ResultDetailPage.jsx';
import TopicsPage from './pages/TopicsPage.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Navigate to="/topics" replace />} />

        <Route element={<PublicOnlyRoute />}>
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route path="topics" element={<TopicsPage />} />
          <Route path="topics/:topicId/quiz" element={<QuizPage />} />
          <Route path="histories" element={<HistoriesPage />} />
          <Route path="histories/:resultId" element={<ResultDetailPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/topics" replace />} />
      </Route>
    </Routes>
  );
}
