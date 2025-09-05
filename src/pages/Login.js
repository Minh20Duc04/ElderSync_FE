import React, { useState } from "react";
import { login } from "../api/authApi";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await login(form);
      const { token, role } = res.data;

      if (token) {
        localStorage.setItem("token", token);
        console.log("💡 Token lưu thành công:", token);
      }
      if (role) {
        localStorage.setItem("role", role);
        console.log("💡 Role lưu thành công:", role);
      }

      setMessage("✅ Đăng nhập thành công!");
      setForm({ email: "", password: "" });

      setTimeout(() => {
        if (role === "GIVER") {
          navigate("/dashboard");
        } else {
          navigate("/dashboard");
        }
      }, 1000);
    } catch (err) {
      console.error("Lỗi login:", err);
      setMessage("❌ Sai email hoặc mật khẩu!");
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100 bg-light">
      <div
        className="card shadow-lg p-4 border-0 rounded-4"
        style={{ maxWidth: "420px", width: "100%", backgroundColor: "#fdfcf7" }}
      >
        {/* Logo */}
        <div className="text-center mb-4">
          <div
            className="bg-primary text-white rounded-circle d-inline-flex justify-content-center align-items-center shadow-sm"
            style={{ width: "70px", height: "70px", fontSize: "32px", fontWeight: "bold" }}
          >
            ❤️
          </div>
          <h3 className="mt-3 fw-bold text-primary">CareMatcher</h3>
          <p className="text-muted small">
            Chào mừng đến với <b>CareMatcher</b> – Hệ thống đề xuất ghép người chăm sóc sử dụng thuật toán cơ bản
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              type="email"
              name="email"
              className="form-control rounded-3"
              placeholder="Nhập email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="password"
              name="password"
              className="form-control rounded-3"
              placeholder="Nhập mật khẩu"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary w-100 rounded-3 fw-bold">
            Đăng nhập
          </button>
        </form>

        {/* Quên mật khẩu */}
        <div className="text-end mt-2">
          <Link
            to="/forgot-password"
            className="text-decoration-none small text-primary fw-semibold"
          >
            Quên mật khẩu?
          </Link>
        </div>

        {/* Divider */}
        <div className="d-flex align-items-center my-3">
          <hr className="flex-grow-1" />
          <span className="mx-2 text-muted small">hoặc</span>
          <hr className="flex-grow-1" />
        </div>

        {/* Đăng ký */}
        <div className="text-center">
          <p className="mb-1 text-muted small">Chưa có tài khoản?</p>
          <Link
            to="/register"
            className="btn btn-outline-primary rounded-3 w-100 fw-semibold"
          >
            Đăng ký ngay
          </Link>
        </div>

        {/* Thông báo */}
        {message && (
          <p
            className={`mt-3 text-center fw-semibold ${
              message.includes("✅") ? "text-success" : "text-danger"
            }`}
          >
            {message}
          </p>
        )}
      </div>
    </div>
  );
};

export default Login;
