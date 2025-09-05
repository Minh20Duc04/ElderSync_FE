import React, { useState } from "react";
import { forgotPassword } from "../api/authApi";
import { Link } from "react-router-dom";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await forgotPassword(email);
      setMessage("✅ " + res.data);
    } catch (err) {
      setMessage("❌ Không tìm thấy email!");
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100 bg-light">
      <div
        className="card shadow-lg p-4 border-0 rounded-4"
        style={{ maxWidth: "420px", width: "100%", backgroundColor: "#fdfcf7" }}
      >
        {/* Logo / Icon */}
        <div className="text-center mb-4">
          <div
            className="bg-warning text-white rounded-circle d-inline-flex justify-content-center align-items-center shadow-sm"
            style={{ width: "70px", height: "70px", fontSize: "32px", fontWeight: "bold" }}
          >
            📚
          </div>
          <h3 className="mt-3 fw-bold text-warning">Book App</h3>
          <p className="text-muted small">Đặt lại mật khẩu để tiếp tục hành trình đọc sách</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              type="email"
              className="form-control rounded-3"
              placeholder="Nhập email của bạn"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            className="btn btn-warning w-100 rounded-3 fw-bold"
            style={{ transition: "0.3s" }}
          >
            Gửi email đặt lại
          </button>
        </form>

        {/* Quay về login */}
        <div className="text-center mt-3">
          <p className="mb-1 text-muted small">Nhớ lại mật khẩu?</p>
          <Link
            to="/login"
            className="btn btn-outline-warning rounded-3 w-100 fw-semibold"
          >
            Quay lại đăng nhập
          </Link>
        </div>

        {/* Thông báo */}
        {message && (
          <p className="mt-3 text-center fw-semibold text-danger">{message}</p>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
