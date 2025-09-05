// BookingListSeeker.js
import React, { useEffect, useState } from "react";
import Header from "../compoments/Header"; // import Header
import { getAllBookings, getBookingById, cancelBookingAsSeeker } from "../api/bookingApi";
import { Table, Button, Modal, Spinner } from "react-bootstrap";

export default function BookingListSeeker() {
  const [bookings, setBookings] = useState([]);
  const [selected, setSelected] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showErrorModal, setShowErrorModal] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    console.log("💡 Token lấy từ localStorage:", token);

    if (!token) {
      setError("❌ Chưa đăng nhập hoặc token không tồn tại.");
      setShowErrorModal(true);
      setLoading(false);
      return;
    }

    const fetchBookings = async () => {
      try {
        const data = await getAllBookings(); // getAllBookings đã handle Authorization header
        console.log("💡 Data bookings:", data);
        setBookings(data);
      } catch (err) {
        console.error(err);
        setError("❌ Lỗi khi lấy booking. Kiểm tra token hoặc quyền truy cập.");
        setShowErrorModal(true);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  // Hủy booking cho Seeker
  const handleCancel = async (id) => {
    try {
      await cancelBookingAsSeeker(id);
      setBookings((prev) =>
        prev.map((b) => (b.id === id ? { ...b, type: "BOOKING_CANCELED" } : b))
      );
    } catch (err) {
      console.error("Lỗi hủy booking:", err);
      setError("❌ Hủy booking thất bại: " + err.message);
      setShowErrorModal(true);
    }
  };

  // Xem chi tiết booking
  const handleView = async (id) => {
    try {
      const data = await getBookingById(id);
      setSelected(data);
      setShowBookingModal(true);
    } catch (err) {
      console.error("Lỗi lấy chi tiết booking:", err);
      setError("❌ Lấy chi tiết booking thất bại: " + err.message);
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
                  <Button variant="danger" size="sm" onClick={() => handleCancel(b.id)}>
                    Hủy
                  </Button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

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
              <p><b>Location:</b> {selected.carelocation}</p>
              <p><b>Payment:</b> {selected.payment}</p>
              <p><b>Email:</b> {selected.careGiverEmail}</p>
              <p><b>Phone:</b> {selected.careGiverPhone}</p>

              {selected.meetingLink && (
                <p>
                  <b>Link:</b>{" "}
                  <a href={selected.meetingLink} target="_blank" rel="noreferrer">
                    {selected.meetingLink}
                  </a>
                </p>
              )}
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowBookingModal(false)}>
            Đóng
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Modal thông báo lỗi */}
      <Modal show={showErrorModal} onHide={() => setShowErrorModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Thông báo</Modal.Title>
        </Modal.Header>
        <Modal.Body>{error}</Modal.Body>
        <Modal.Footer>
          <Button variant="primary" onClick={() => setShowErrorModal(false)}>
            OK
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
