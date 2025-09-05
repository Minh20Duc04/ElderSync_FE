import React, { useEffect, useState } from "react";
import Header from "../compoments/Header";
import {
  getAllBookings,
  getBookingById,
  cancelBookingAsSeeker,
  decideBookingAsGiver,
} from "../api/bookingApi";
import { Table, Button, Modal, Spinner, Form, Toast, ToastContainer } from "react-bootstrap";

export default function BookingListGiver() {
  const [bookings, setBookings] = useState([]);
  const [selected, setSelected] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [meetingLink, setMeetingLink] = useState("");
  const [toastMessage, setToastMessage] = useState("");
  const [showToast, setShowToast] = useState(false);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const data = await getAllBookings();
      setBookings(data);
    } catch (err) {
      setError("❌ Lỗi khi lấy booking: " + err.message);
      setShowErrorModal(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleView = async (id) => {
    try {
      const data = await getBookingById(id);
      setSelected(data);
      setMeetingLink(data.meetingLink || ""); // reset hoặc lấy link hiện tại
      setShowBookingModal(true);
    } catch (err) {
      setError("❌ Lấy chi tiết booking thất bại: " + err.message);
      setShowErrorModal(true);
    }
  };

  const handleDecide = async (id, type) => {
    try {
      const payload = { bookingId: id, type };
      if (type === "BOOKING_CONFIRMED") payload.meetingLink = meetingLink;

      await decideBookingAsGiver(payload);

      setToastMessage(
        type === "BOOKING_CONFIRMED"
          ? "✅ Xác nhận / Cập nhật link thành công!"
          : "Booking đã bị hủy!"
      );
      setShowToast(true);
      setShowBookingModal(false);
      fetchBookings(); // reload danh sách
    } catch (err) {
      setError("❌ Xác nhận booking thất bại: " + err.message);
      setShowErrorModal(true);
    }
  };

  if (loading) return <Spinner animation="border" />;

  return (
    <>
      <Header />

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>ID</th>
            <th>Caregiver</th>
            <th>Status</th>
            <th>Time</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((b) => (
            <tr key={b.id}>
              <td>{b.id}</td>
              <td>{b.careGiverName}</td>
              <td>{b.type}</td>
              <td>
                {b.fromDate} {b.startTime}-{b.endTime}
              </td>
              <td>
                <Button variant="info" size="sm" onClick={() => handleView(b.id)}>
                  Chi tiết
                </Button>{" "}
                {b.type === "BOOKING_PENDING" && (
                  <>
                    <Button
                      variant="success"
                      size="sm"
                      className="me-1"
                      onClick={() => handleDecide(b.id, "BOOKING_CONFIRMED")}
                    >
                      Xác nhận
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDecide(b.id, "BOOKING_CANCELED")}
                    >
                      Hủy
                    </Button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {/* Modal chi tiết Booking */}
      <Modal show={showBookingModal} onHide={() => setShowBookingModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Chi tiết Booking</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selected && (
            <>
              <p><b>ID:</b> {selected.id}</p>
              <p><b>Caregiver:</b> {selected.careGiverName}</p>
              <p><b>Status:</b> {selected.type}</p>
              <p><b>Care Location:</b> {selected.carelocation}</p>
              <p><b>From Date:</b> {selected.fromDate}</p>
              <p><b>Duration:</b> {selected.duration} ngày</p>
              <p><b>Time:</b> {selected.startTime} - {selected.endTime}</p>
              <p><b>Note:</b> {selected.note}</p>
              <p><b>Payment:</b> {selected.payment}</p>

              {/* Hiển thị link nếu có */}
              {selected.meetingLink && (
                <p>
                  <b>Link hiện tại:</b>{" "}
                  <a href={selected.meetingLink} target="_blank" rel="noreferrer">
                    {selected.meetingLink}
                  </a>
                </p>
              )}

              {/* Luôn cho phép nhập / cập nhật link nếu trạng thái phù hợp */}
              {(selected.type === "BOOKING_PENDING" || selected.type === "BOOKING_CONFIRMED") && (
                <Form.Group className="mb-3">
                  <Form.Label>Meeting Link</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="https://meet.google.com/..."
                    value={meetingLink}
                    onChange={(e) => setMeetingLink(e.target.value)}
                  />
                </Form.Group>
              )}
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowBookingModal(false)}>
            Đóng
          </Button>

          {/* Xác nhận nếu pending */}
          {selected?.type === "BOOKING_PENDING" && (
            <Button
              variant="success"
              disabled={!meetingLink}
              onClick={() => handleDecide(selected.id, "BOOKING_CONFIRMED")}
            >
              Xác nhận
            </Button>
          )}

          {/* Cập nhật link nếu confirmed */}
          {selected?.type === "BOOKING_CONFIRMED" && (
            <Button
              variant="primary"
              disabled={!meetingLink}
              onClick={() => handleDecide(selected.id, "BOOKING_CONFIRMED")}
            >
              Cập nhật Link
            </Button>
          )}

          {/* Hủy nếu pending */}
          {selected?.type === "BOOKING_PENDING" && (
            <Button
              variant="danger"
              onClick={() => handleDecide(selected.id, "BOOKING_CANCELED")}
            >
              Hủy
            </Button>
          )}
        </Modal.Footer>
      </Modal>

      {/* Modal thông báo lỗi */}
      <Modal show={showErrorModal} onHide={() => setShowErrorModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Thông báo</Modal.Title>
        </Modal.Header>
        <Modal.Body>{error}</Modal.Body>
        <Modal.Footer>
          <Button variant="primary" onClick={() => setShowErrorModal(false)}>OK</Button>
        </Modal.Footer>
      </Modal>

      {/* Toast thông báo */}
      <ToastContainer position="top-end" className="p-3">
        <Toast onClose={() => setShowToast(false)} show={showToast} delay={3000} autohide bg="success">
          <Toast.Header>
            <strong className="me-auto">Thông báo</strong>
          </Toast.Header>
          <Toast.Body>{toastMessage}</Toast.Body>
        </Toast>
      </ToastContainer>
    </>
  );
}
