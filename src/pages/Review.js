import React, { useState } from "react";

export default function Review() {
  const [review, setReview] = useState("");

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">Gửi Review</h2>
      <textarea
        value={review}
        onChange={(e) => setReview(e.target.value)}
        placeholder="Nhập đánh giá của bạn..."
        className="w-full border rounded-lg p-2"
        rows="4"
      />
      <button className="mt-4 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600">
        Gửi
      </button>
    </div>
  );
}
