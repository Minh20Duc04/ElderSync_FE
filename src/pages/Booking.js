// src/pages/Booking.js
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Header from "../compoments/Header"; // 👉 đổi từ AdvancedHeader sang Header
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { OverlayTrigger, Tooltip, Spinner, Modal, Button } from "react-bootstrap";

export default function Booking() {
  const { uid } = useParams();
  const [careLocation, setCareLocation] = useState("CLINIC");
  const [fromDate, setFromDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [duration, setDuration] = useState(1);
  const [note, setNote] = useState("");
  const [payment, setPayment] = useState("ONLINE");
  const [careGiverUid, setCareGiverUid] = useState("");

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [apiError, setApiError] = useState("");
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (uid) setCareGiverUid(uid);
  }, [uid]);

  const handleSubmit = async () => {
    setSuccessMsg("");
    setApiError("");

    // Validation
    const newErrors = {};
    if (!fromDate) newErrors.fromDate = "Vui lòng chọn ngày!";
    if (!careGiverUid) newErrors.careGiverUid = "CareGiver UID không hợp lệ!";
    if (careLocation === "AT_HOME") {
      if (!startTime) newErrors.startTime = "Vui lòng nhập giờ bắt đầu!";
      if (!endTime) newErrors.endTime = "Vui lòng nhập giờ kết thúc!";
    }
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const formattedDate =
      fromDate instanceof Date ? fromDate.toISOString().split("T")[0] : fromDate;

    const payload = {
      carelocation: careLocation,
      fromDate: formattedDate,
      duration,
      note,
      payment,
      careGiverUid,
      ...(careLocation === "AT_HOME" && { startTime, endTime }),
    };

    try {
      setSubmitting(true);
      const res = await fetch("http://localhost:2004/booking/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
        body: JSON.stringify(payload),
      });

      const text = await res.text();
      console.log("💡 Response:", res.status, text);

      if (!res.ok) throw new Error(`Failed: ${res.status}`);

      setSuccessMsg("Booking thành công!");
      setErrors({});
      setShowSuccessModal(true);
    } catch (err) {
      console.error("❌ Lỗi API:", err);
      setApiError(err?.message || "Đã có lỗi xảy ra khi tạo booking.");
    } finally {
      setSubmitting(false);
    }
  };

  const renderErrorIcon = (msg) => (
    <OverlayTrigger placement="right" overlay={<Tooltip>{msg}</Tooltip>}>
      <i
        className="bi bi-exclamation-triangle-fill text-danger ms-2"
        style={{ cursor: "pointer", animation: "pulse 1s infinite" }}
      />
    </OverlayTrigger>
  );

  return (
    <div>
      <Header /> {/* 👉 Dùng Header mới */}
      <div className="container mt-4" style={{ maxWidth: "700px" }}>
        <h3 className="mb-4">Đặt Booking</h3>

        <div className="card shadow-sm p-4">
          {apiError && (
            <div className="alert alert-danger text-center">{apiError}</div>
          )}

          {/* CareGiver UID */}
          <div className="mb-3">
            <label className="form-label">CareGiver UID</label>
            <input
              type="text"
              className="form-control"
              value={careGiverUid}
              disabled
            />
          </div>

          {/* Địa điểm */}
          <div className="mb-3">
            <label className="form-label">Địa điểm chăm sóc</label>
            <select
              className="form-select"
              value={careLocation}
              onChange={(e) => {
                setCareLocation(e.target.value);
                setErrors((prev) => ({ ...prev, startTime: "", endTime: "" }));
              }}
            >
              <option value="CLINIC">PHÒNG KHÁM</option>
              <option value="AT_HOME">Nhà</option>
            </select>
          </div>

          {/* Ngày */}
          <div className="mb-3">
            <label className="form-label">Chọn ngày</label>
            <div className="d-flex align-items-center">
              <input
                type="date"
                className={`form-control ${errors.fromDate ? "is-invalid" : ""}`}
                value={fromDate}
                onChange={(e) => {
                  setFromDate(e.target.value);
                  setErrors((prev) => ({ ...prev, fromDate: "" }));
                }}
              />
              {errors.fromDate && renderErrorIcon(errors.fromDate)}
            </div>
          </div>

          {/* Giờ nếu AT_HOME */}
          {careLocation === "AT_HOME" && (
            <>
              <div className="mb-3">
                <label className="form-label">Giờ bắt đầu</label>
                <div className="d-flex align-items-center">
                  <input
                    type="time"
                    className={`form-control ${
                      errors.startTime ? "is-invalid" : ""
                    }`}
                    value={startTime}
                    onChange={(e) => {
                      setStartTime(e.target.value);
                      setErrors((prev) => ({ ...prev, startTime: "" }));
                    }}
                  />
                  {errors.startTime && renderErrorIcon(errors.startTime)}
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Giờ kết thúc</label>
                <div className="d-flex align-items-center">
                  <input
                    type="time"
                    className={`form-control ${
                      errors.endTime ? "is-invalid" : ""
                    }`}
                    value={endTime}
                    onChange={(e) => {
                      setEndTime(e.target.value);
                      setErrors((prev) => ({ ...prev, endTime: "" }));
                    }}
                  />
                  {errors.endTime && renderErrorIcon(errors.endTime)}
                </div>
              </div>
            </>
          )}

          {/* Thời lượng */}
          <div className="mb-3">
            <label className="form-label">Thời gian chăm sóc</label>
            <input
              type="number"
              min="1"
              className="form-control"
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
            />
          </div>

          {/* Ghi chú */}
          <div className="mb-3">
            <label className="form-label">Ghi chú</label>
            <textarea
              className="form-control"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>

          {/* Thanh toán */}
          <div className="mb-3">
            <label className="form-label">Phương thức thanh toán</label>
            <select
              className="form-select"
              value={payment}
              onChange={(e) => setPayment(e.target.value)}
            >
              <option value="ONLINE">ONLINE</option>
              <option value="ON_SITE">Tại chỗ</option>
            </select>
          </div>

          {/* Submit */}
          <button
            className="btn w-100 text-white"
            style={{
              background: "linear-gradient(to right, #4e54c8, #8f94fb)",
              fontWeight: "bold",
            }}
            onClick={handleSubmit}
            disabled={submitting}
          >
            {submitting ? (
              <>
                <Spinner animation="border" size="sm" className="me-2" /> Đang
                gửi...
              </>
            ) : (
              "Xác nhận"
            )}
          </button>
        </div>
      </div>

      {/* Modal */}
      <Modal
        show={showSuccessModal}
        onHide={() => setShowSuccessModal(false)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Thông báo</Modal.Title>
        </Modal.Header>
        <Modal.Body>Booking đã được tạo thành công! 🎉</Modal.Body>
        <Modal.Footer>
          <Button variant="primary" onClick={() => setShowSuccessModal(false)}>
            OK
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Animation */}
      <style>{`
        @keyframes pulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.2); }
          100% { transform: scale(1); }
        }
      `}</style>
    </div>
  );
}
