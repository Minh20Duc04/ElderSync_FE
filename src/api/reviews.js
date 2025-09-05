// src/api/reviews.js
const API_BASE_URL = "http://localhost:2004/reviews";

// Lấy token từ localStorage
const token = localStorage.getItem("token");

// 🔹 Lấy danh sách review theo CareGiver UID
export const getReviewsByCareGiver = async (careGiverUid) => {
  try {
    const res = await fetch(`${API_BASE_URL}/getByGiverId/${careGiverUid}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`, // JWT token
      },
    });

    if (!res.ok) {
      throw new Error(`Lỗi API: ${res.status}`);
    }

    return await res.json();
  } catch (err) {
    console.error("❌ Lỗi khi lấy reviews:", err);
    throw err;
  }
};
