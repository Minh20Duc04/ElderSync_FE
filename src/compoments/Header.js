import React, { useState } from "react";
import { Container, Navbar, Nav, Button, Badge, Dropdown, Spinner, Image } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { FaEnvelope, FaMale, FaFemale, FaUser, FaMoneyBillWave, FaCalendarAlt } from "react-icons/fa";
import axios from "axios";

export default function Header() {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const token = localStorage.getItem("token");

  const fetchNotifications = async () => {
    if (!token) {
      console.warn("⚠️ Token chưa có, không thể fetch notifications");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.get("http://localhost:2004/notification/getAll", {
        headers: { Authorization: ` ${token}` },
      });
      setNotifications(res.data);
    } catch (err) {
      console.error("❌ Lỗi khi fetch notifications:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = (isOpen) => {
    if (isOpen) fetchNotifications();
  };

  const renderPayload = (payload) => {
    if (!payload || payload.length === 0) return null;

    return payload.map((giver) => (
      <div
        key={giver.uid}
        className="d-flex align-items-center p-2 my-1 rounded"
        style={{ backgroundColor: "#f1f3f5" }}
      >
        <Image
          src={giver.imageUrl}
          roundedCircle
          width={50}
          height={50}
          className="me-2"
          alt={giver.fullName}
        />
        <div className="flex-grow-1">
          <div className="fw-bold">{giver.fullName}</div>
          <div className="d-flex flex-wrap text-muted" style={{ fontSize: "0.85rem" }}>
            <div className="me-3">
              {giver.gender === "MALE" ? <FaMale /> : <FaFemale />} {giver.gender}
            </div>
            <div className="me-3">
              <FaCalendarAlt /> {giver.yearExperience} năm kinh nghiệm
            </div>
            <div>
              <FaMoneyBillWave /> {giver.fee.toLocaleString()} VND
            </div>
          </div>
        </div>
      </div>
    ));
  };

  return (
    <Navbar
      expand="lg"
      sticky="top"
      className="px-3 py-2 shadow-sm"
      style={{
        background: "linear-gradient(90deg, #4facfe, #00f2fe)",
        borderBottomLeftRadius: "1rem",
        borderBottomRightRadius: "1rem",
        zIndex: 10,
      }}
    >
      <Container fluid>
        <Navbar.Brand className="fw-bold text-white" style={{ fontSize: "1.6rem", letterSpacing: "1px" }}>
          Care<span style={{ color: "#ffe600" }}>Genius</span>
        </Navbar.Brand>

        <Nav className="ms-auto d-flex align-items-center">
          <Dropdown align="end" onToggle={handleToggle}>
            <Dropdown.Toggle
              variant="light"
              id="dropdown-notification"
              style={{ position: "relative", borderRadius: "50%" }}
            >
              <FaEnvelope size={24} color="#333" />
              {notifications.length > 0 && (
                <Badge
                  bg="danger"
                  pill
                  style={{
                    position: "absolute",
                    top: "-5px",
                    right: "-5px",
                    fontSize: "0.7rem",
                  }}
                >
                  {notifications.length}
                </Badge>
              )}
            </Dropdown.Toggle>

            <Dropdown.Menu style={{ maxHeight: "400px", overflowY: "auto", minWidth: "350px" }}>
              {loading && (
                <div className="d-flex justify-content-center my-2">
                  <Spinner animation="border" size="sm" />
                </div>
              )}

              {!loading && notifications.length === 0 && (
                <div className="px-3 py-2 text-center text-muted fst-italic">
                  Không có thông báo mới
                </div>
              )}

              {!loading &&
                notifications.map((n, idx) => (
                  <Dropdown.Item
                    key={idx}
                    className="d-flex flex-column align-items-start py-2 px-3"
                    style={{
                      backgroundColor: n.type === "BOOKING_PENDING" ? "#e6f7ff" : "#f8f9fa",
                      borderRadius: "0.5rem",
                      margin: "0.2rem 0",
                      cursor: "default",
                    }}
                  >
                    <div className="d-flex w-100 justify-content-between align-items-center">
                      <span style={{ fontWeight: "600" }}>{n.message}</span>
                      {n.createdAt && (
                        <small className="text-muted" style={{ fontSize: "0.7rem" }}>
                          {new Date(n.createdAt).toLocaleDateString()}
                        </small>
                      )}
                    </div>

                    {renderPayload(n.payload)}
                  </Dropdown.Item>
                ))}
            </Dropdown.Menu>
          </Dropdown>

          <Button
            variant="light"
            className="rounded-pill px-4 me-2 fw-semibold border-0 shadow-sm"
            style={{ transition: "all 0.3s ease" }}
            onClick={() => navigate("/dashboard")}
          >
            Home
          </Button>

          <Button
            variant="danger"
            className="rounded-pill px-4 fw-semibold shadow-sm border-0"
            style={{ transition: "all 0.3s ease" }}
            onClick={() => {
              localStorage.removeItem("token");
              navigate("/login");
            }}
          >
            Logout
          </Button>
        </Nav>
      </Container>
    </Navbar>
  );
}
