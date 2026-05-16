import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext.jsx';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({ fullName: '', email: '', password: '' });
  const [error, setError] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function validateForm() {
    if (form.fullName.trim().length < 2) {
      return 'Họ tên phải có ít nhất 2 ký tự.';
    }

    if (form.password.length < 6) {
      return 'Mật khẩu phải có ít nhất 6 ký tự.';
    }

    return '';
  }

  function handleSubmit(event) {
    event.preventDefault();
    setError('');

    const message = validateForm();
    if (message) {
      setError(message);
      return;
    }

    try {
      register(form);
      navigate('/topics');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="auth-page">
      <form className="card auth-card" onSubmit={handleSubmit}>
        <h2>Đăng ký</h2>
        <p className="muted">Tạo tài khoản để lưu lịch sử luyện tập.</p>

        {error && <div className="alert alert-error">{error}</div>}

        <label className="form-group">
          Họ tên
          <input
            type="text"
            name="fullName"
            placeholder="Nhập họ tên"
            value={form.fullName}
            onChange={handleChange}
            required
          />
        </label>

        <label className="form-group">
          Email
          <input
            type="email"
            name="email"
            placeholder="Nhập email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </label>

        <label className="form-group">
          Mật khẩu
          <input
            type="password"
            name="password"
            placeholder="Tối thiểu 6 ký tự"
            value={form.password}
            onChange={handleChange}
            required
          />
        </label>

        <button className="btn btn-primary" type="submit">
          Đăng ký
        </button>

        <p className="switch-auth">
          Đã có tài khoản? <Link to="/login">Đăng nhập</Link>
        </p>
      </form>
    </section>
  );
}
