import axios from "axios";

const API_URL = "http://localhost:2004/booking";


const getToken = () => {
  const token = localStorage.getItem("token");
  if (!token) {
    console.warn("💡 Token chưa có trong localStorage!");
  } else {
    console.log("💡 Token lấy ra từ localStorage:", token);
  }
  return token;
};

export const getAllBookings = async () => {
  let token = localStorage.getItem("token");
  console.log("💡 Token trước khi gửi:", token);

  // Nếu token đã có "Bearer ", không thêm nữa
  if (token && !token.startsWith("Bearer ")) {
    token = `Bearer ${token}`;
  }

  try {
    const res = await axios.get("http://localhost:2004/booking/getAll", {
      headers: {
        Authorization: token,
      },
    });
    return res.data;
  } catch (err) {
    console.error("❌ getAllBookings error:", err);
    throw new Error("Failed to get bookings: " + err.message);
  }
};

export const getBookingById = async (id) => {
  let token = localStorage.getItem("token");
  console.log("💡 Token trước khi gửi getBookingById:", token);

  if (token && !token.startsWith("Bearer ")) {
    token = `Bearer ${token}`;
  }

  try {
    const res = await axios.get(`http://localhost:2004/booking/getById/${id}`, {
      headers: {
        Authorization: token,
      },
    });
    console.log("💡 Data getBookingById:", res.data);
    return res.data;
  } catch (err) {
    console.error("❌ getBookingById error:", err.response || err.message);
    throw new Error("Failed to get booking by ID: " + (err.response?.data?.message || err.message));
  }
};

export const cancelBookingAsSeeker = async (bookingId) => {
  let token = localStorage.getItem("token");
  console.log("💡 Token trước khi gửi cancelBookingAsSeeker:", token);

  if (!token) throw new Error("Token không tồn tại");
  if (!token.startsWith("Bearer ")) {
    token = `Bearer ${token}`;
  }

  try {
    const res = await axios.put(
      "http://localhost:2004/booking/decide",
      { bookingId, type: "BOOKING_CANCELED" },
      { headers: { Authorization: token } }
    );
    console.log("💡 Response cancelBookingAsSeeker:", res.data);
    return res.data;
  } catch (err) {
    console.error("❌ cancelBookingAsSeeker error:", err.response || err.message);
    throw new Error(
      "Failed to cancel booking: " +
        (err.response?.data?.message || err.message)
    );
  }
};

export const decideBookingAsGiver = async ({ bookingId, type, meetingLink }) => {
  let token = getToken();

  if (!token) throw new Error("Token không tồn tại");
  if (!token.startsWith("Bearer ")) {
    token = `Bearer ${token}`;
  }

  const body = { bookingId, type };
  if (type === "BOOKING_CONFIRMED" && meetingLink) {
    body.meetingLink = meetingLink;
  }

  try {
    const res = await axios.put(`${API_URL}/decide`, body, {
      headers: { Authorization: token },
    });
    console.log("💡 Response decideBookingAsGiver:", res.data);
    return res.data;
  } catch (err) {
    console.error("❌ decideBookingAsGiver error:", err.response || err.message);
    throw new Error(
      "Failed to update booking as Giver: " + (err.response?.data?.message || err.message)
    );
  }
};
