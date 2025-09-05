// src/pages/Dashboard.js
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { FaUserMd } from "react-icons/fa";
import { FaCalendarCheck } from "react-icons/fa6";
import Particles from "react-tsparticles";
import Header from "../compoments/Header";

export default function Dashboard() {
  const navigate = useNavigate();
  const [loaded, setLoaded] = useState(false);

  // ✅ Lấy role
  const role = localStorage.getItem("role"); // "GIVER" hoặc "SEEKER"

  // Nếu chưa có role → quay về login
  useEffect(() => {
    if (!role) {
      navigate("/login");
    }
  }, [role, navigate]);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // ✅ Danh sách tính năng chung
  let features = [
    {
      title: "Tìm người chăm sóc",
      desc: "Xem danh sách người chăm sóc và tìm người phù hợp.",
      icon: <FaUserMd size={40} />,
      gradient: "linear-gradient(135deg, #667eea, #764ba2)",
      path: "/search",
    },
  ];

  // ✅ Nếu là GIVER
  if (role === "GIVER") {
    features.push({
      title: "Quản lý Booking",
      desc: "Xem và xử lý các booking từ seeker.",
      icon: <FaCalendarCheck size={40} />,
      gradient: "linear-gradient(135deg, #ff9966, #ff5e62)",
      path: "/giver/bookings",
    });
    features.push({
    title: "Quản lý Task",
    desc: "Tạo, xem và xóa các task cho booking.",
    icon: <FaCalendarCheck size={40} />,
    gradient: "linear-gradient(135deg, #6a11cb, #2575fc)", // bạn có thể đổi màu
    path: "/giver/tasks", 
  });
  }

  // ✅ Nếu là SEEKER
  if (role === "SEEKER") {
    features.push({
      title: "Lịch sử Booking",
      desc: "Xem lại hoặc hủy các booking đã đặt.",
      icon: <FaCalendarCheck size={40} />,
      gradient: "linear-gradient(135deg, #36d1dc, #5b86e5)",
      path: "/seeker/bookings",
    });
  }

  if (role === "USER" || role === "SEEKER") {
  features.push({
    title: "Yêu cầu trở thành người được chăm sóc",
    desc: "Điền thông tin để trở thành người cần chăm sóc.",
    icon: <FaUserMd size={40} />,
    gradient: "linear-gradient(135deg, #ff9966, #ff5e62)",
    path: "/seeker/create",
  });
}

  return (
    <>
      {/* Particle Background */}
      <Particles
        options={{
          fullScreen: { enable: true, zIndex: 0 },
          particles: {
            number: { value: 40 },
            size: { value: 3 },
            color: { value: "#ffffff" },
            move: { enable: true, speed: 0.5 },
            opacity: { value: 0.5, random: true },
          },
          interactivity: {
            events: {
              onHover: { enable: true, mode: "repulse" },
              onClick: { enable: false },
            },
          },
        }}
      />

      {/* Header */}
      <Header />

      {/* Dashboard content */}
      <Container
        fluid
        className="py-5"
        style={{
          minHeight: "100vh",
          zIndex: 1,
          position: "relative",
        }}
      >
        <h2 className="text-center mb-4 fw-bold position-relative">
          Dashboard
          <span
            style={{
              display: "block",
              width: "60px",
              height: "3px",
              background: "#4facfe",
              margin: "10px auto 0",
              borderRadius: "2px",
              transition: "all 0.3s",
            }}
          ></span>
        </h2>

        <Row className="g-4">
          {features.map((f, idx) => (
            <Col key={idx} xs={12} sm={6} md={4}>
              <Card
                className={`h-100 text-center border-0 rounded-4 shadow-lg ${
                  loaded ? "animate-card" : ""
                }`}
                style={{
                  cursor: "pointer",
                  transform: "translateY(20px)",
                  opacity: 0,
                  transition: `all 0.6s ease ${idx * 0.2}s`,
                  background: "rgba(255,255,255,0.05)",
                  backdropFilter: "blur(10px)",
                  color: "#fff",
                }}
                onClick={() => navigate(f.path)}
              >
                <Card.Body>
                  <div
                    className="d-flex align-items-center justify-content-center mb-3 rounded-circle text-white shadow icon-hover"
                    style={{
                      width: "80px",
                      height: "80px",
                      margin: "0 auto",
                      fontSize: "2rem",
                      background: f.gradient,
                      transition: "all 0.3s ease",
                    }}
                  >
                    {f.icon}
                  </div>
                  <Card.Title className="fw-semibold mt-2">{f.title}</Card.Title>
                  <Card.Text className="text-white-50">{f.desc}</Card.Text>
                  <Button
                    className="mt-3 rounded-pill px-4 fw-semibold shadow-sm text-white button-hover"
                    style={{
                      background: f.gradient,
                      border: "none",
                      transition: "all 0.3s ease",
                    }}
                  >
                    Đi tới
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Styles */}
      <style>{`
        body {
          margin: 0;
          font-family: 'Poppins', sans-serif;
        }
        .animate-card {
          transform: translateY(0);
          opacity: 1 !important;
        }
        .button-hover:hover {
          filter: brightness(1.2);
          box-shadow: 0 0 20px rgba(255,255,255,0.7);
        }
        #root::before {
          content: '';
          position: fixed;
          top:0; left:0; width:100%; height:100%;
          background: linear-gradient(-45deg, #4facfe, #00f2fe, #f6d365, #fda085);
          background-size: 400% 400%;
          z-index: -2;
          animation: gradientBG 20s ease infinite;
        }
        @keyframes gradientBG {
          0% {background-position: 0% 50%;}
          50% {background-position: 100% 50%;}
          100% {background-position: 0% 50%;}
        }
      `}</style>
    </>
  );
}
