# React Quiz Mini Project

Mini project React làm trang web kiểm tra trắc nghiệm theo đề bài.

## Chức năng đã có

- Đăng ký tài khoản.
- Đăng nhập tài khoản.
- Sau khi đăng nhập, token được lưu vào cookie `quiz_token`.
- Load lại trang không bị mất đăng nhập nếu cookie còn token hợp lệ.
- Trang danh sách chủ đề luyện tập: HTML, CSS, JavaScript, ReactJS.
- Trang làm bài trắc nghiệm theo từng chủ đề.
- Sau khi nộp bài sẽ hiển thị:
  - Số câu đúng.
  - Số câu sai.
  - Phần trăm đúng.
  - Chi tiết từng câu đã làm.
- Có nút luyện tập lại chủ đề đó.
- Trang danh sách những bài đã luyện tập.
- Trang chi tiết xem lại kết quả luyện tập của từng chủ đề.

## Cách chạy project

```bash
npm install
npm run dev
```

Mở đường dẫn Vite hiển thị trên terminal, thường là:

```bash
http://localhost:5173
```

## Cấu trúc project

```txt
src/
  api/
    authApi.js      # xử lý user, đăng nhập, đăng ký, token cookie
    quizApi.js      # xử lý chủ đề, câu hỏi, kết quả luyện tập
    storage.js      # giả lập database bằng localStorage
  components/
    Layout.jsx
    ProtectedRoute.jsx
    PublicOnlyRoute.jsx
  contexts/
    AuthContext.jsx
  data/
    seedData.js     # dữ liệu mẫu: topics, questions
  pages/
    LoginPage.jsx
    RegisterPage.jsx
    TopicsPage.jsx
    QuizPage.jsx
    HistoriesPage.jsx
    ResultDetailPage.jsx
  utils/
    cookie.js
    id.js
  App.jsx
  main.jsx
  styles.css
```

## Ghi chú học tập

Project này chưa dùng backend thật. Phần API đang được giả lập bằng `localStorage` để bạn tập React trước.
Khi học backend, bạn có thể thay các file trong thư mục `src/api` bằng API thật như:

- `GET /users`
- `POST /register`
- `POST /login`
- `GET /topics`
- `GET /questions?topicId=html`
- `POST /results`
- `GET /results?userId=...`
