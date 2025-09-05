import axios from "axios";

const API_URL = "http://localhost:2004/care-seekers";

// Lấy token từ localStorage
const getToken = () => {
  let token = localStorage.getItem("token");
  if (!token) {
    console.warn("💡 Token chưa có trong localStorage!");
    return null;
  }
  if (!token.startsWith("Bearer ")) {
    token = `Bearer ${token}`;
  }
  return token;
};

// Tạo Seeker mới
export const createSeeker = async (seekerData) => {
  const token = getToken();
  if (!token) throw new Error("Token không tồn tại!");

  try {
    const res = await axios.post(`${API_URL}/create`, seekerData, {
      headers: {
        Authorization: token,
        "Content-Type": "application/json",
      },
    });
    console.log("💡 Seeker created:", res.data);
    return res.data;
  } catch (err) {
    console.error("❌ createSeeker error:", err.response || err.message);
    throw new Error(
      "Failed to create seeker: " + (err.response?.data?.message || err.message)
    );
  }
};
