import React, { useState } from "react";
import { register } from "../api/authApi";
import { Link } from "react-router-dom";

const Register = () => {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    address: "",
    gender: "OTHER",
    role: "USER" // mặc định
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Tách fullName thành firstName và lastName
    const names = form.fullName.trim().split(" ");
    const firstName = names.slice(0, -1).join(" ") || names[0] || "";
    const lastName = names.slice(-1).join(" ") || "";

    const payload = {
      firstName,
      lastName,
      email: form.email,
      password: form.password,
      address: form.address,
      gender: form.gender
    };

    try {
      await register(payload);
      setMessage("✅ Đăng ký thành công!");
    } catch (err) {
      setMessage("❌ Đăng ký thất bại!");
      console.error(err);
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
            Tạo tài khoản để được hệ thống đề xuất ghép người chăm sóc phù hợp
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              type="text"
              name="fullName"
              className="form-control rounded-3"
              placeholder="Họ và tên"
              value={form.fullName}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="email"
              name="email"
              className="form-control rounded-3"
              placeholder="Email"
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
              placeholder="Mật khẩu"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="text"
              name="address"
              className="form-control rounded-3"
              placeholder="Địa chỉ"
              value={form.address}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <select
              name="gender"
              className="form-control rounded-3"
              value={form.gender}
              onChange={handleChange}
            >
              <option value="OTHER">Khác</option>
              <option value="MALE">Nam</option>
              <option value="FEMALE">Nữ</option>
            </select>
          </div>
          <button
            type="submit"
            className="btn btn-primary w-100 rounded-3 fw-bold"
            style={{ transition: "0.3s" }}
          >
            Đăng ký
          </button>
        </form>

        {/* Đã có tài khoản */}
        <div className="text-center mt-3">
          <p className="mb-1 text-muted small">Đã có tài khoản?</p>
          <Link
            to="/login"
            className="btn btn-outline-primary rounded-3 w-100 fw-semibold"
          >
            Đăng nhập ngay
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

export default Register;
