const API_URL = "http://localhost:2004/caregivers";

// ✅ Tạo caregiver mới
export const createCaregiver = async (caregiverDto) => {
  const res = await fetch(`${API_URL}/create`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(caregiverDto),
  });
  if (!res.ok) throw new Error("Lỗi khi tạo caregiver");
  return await res.json();
};

// ✅ Upload ảnh cho caregiver
export const linkImageToGiver = async (giverUid, file) => {
  const formData = new FormData();
  formData.append("giverUid", giverUid);
  formData.append("file", file);

  const res = await fetch(`${API_URL}/linkImage`, {
    method: "POST",
    body: formData,
  });
  if (!res.ok) throw new Error("Lỗi khi upload ảnh");
  return await res.text();
};

// ✅ Lấy tất cả caregivers
export const getAllCaregivers = async () => {
  const res = await fetch(`${API_URL}/getAll`);
  if (!res.ok) throw new Error("Lỗi khi lấy caregivers");
  return await res.json();
};

// ✅ Lấy caregiver theo UID
export const getCaregiverByUid = async (uid) => {
  const res = await fetch(`${API_URL}/getByUid/${uid}`);
  if (!res.ok) throw new Error("Không tìm thấy caregiver");
  return await res.json();
};

// ✅ Xóa caregiver theo UID
export const deleteCaregiver = async (giverUid) => {
  const res = await fetch(`${API_URL}/delete/${giverUid}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Xóa caregiver thất bại");
  return await res.text();
};

// ✅ Tìm kiếm caregiver theo tên
export const searchCaregiverByName = async (name) => {
  try {
    const queryParams = new URLSearchParams({ name });
    const url = `${API_URL}/searchByName?${queryParams.toString()}`;

    console.log("DEBUG: Calling searchCaregiverByName");
    console.log("URL:", url);
    console.log("Headers:", { "Content-Type": "application/json" });

    const res = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        // Nếu backend yêu cầu token:
        // "Authorization": `Bearer ${TOKEN}`
      },
    });

    console.log("DEBUG: Response status", res.status, res.statusText);
    const text = await res.text();
    console.log("DEBUG: Response body", text);

    if (!res.ok) {
      throw new Error(
        `Lỗi khi tìm kiếm caregiver: ${res.status} ${res.statusText}`
      );
    }

    return JSON.parse(text);
  } catch (error) {
    console.error("DEBUG: Error in searchCaregiverByName", error);
    throw error;
  }
};
