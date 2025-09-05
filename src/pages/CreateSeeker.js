// src/pages/CreateSeeker.js
import React, { useState } from "react";
import { createSeeker } from "../api/seekerApi";
import { useNavigate } from "react-router-dom";
import { Form, Button, Container, Card, Alert } from "react-bootstrap";

export default function CreateSeeker() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    dob: "",
    phoneNumber: "",
    careNeedsDescription: [],
    healthConditions: [],
    preferredGiverGender: "OTHER",
  });

  const [message, setMessage] = useState("");
  const [variant, setVariant] = useState("success"); // success / danger

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox") {
      setForm((prev) => {
        const arr = prev[name];
        if (checked) return { ...prev, [name]: [...arr, value] };
        else return { ...prev, [name]: arr.filter((v) => v !== value) };
      });
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log("Payload tạo Seeker:", form); // debug payload
      await createSeeker(form);
      setVariant("success");
      setMessage("✅ Tạo Seeker thành công!");
      setTimeout(() => {
        setMessage("");
        navigate("/dashboard");
      }, 2000);
    } catch (err) {
      console.error(err);
      setVariant("danger");
      setMessage("❌ Tạo Seeker thất bại: " + err.message);
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center vh-100">
      <Card className="p-4 shadow-lg" style={{ width: "100%", maxWidth: "500px" }}>
        <h3 className="text-center mb-4">Tạo tài khoản Seeker</h3>

        {message && <Alert variant={variant}>{message}</Alert>}

        <Form onSubmit={handleSubmit}>
          {/* Ngày sinh */}
          <Form.Group className="mb-3">
            <Form.Label>Ngày sinh</Form.Label>
            <Form.Control
              type="date"
              name="dob"
              value={form.dob}
              onChange={handleChange}
              required
            />
          </Form.Group>

          {/* Số điện thoại */}
          <Form.Group className="mb-3">
            <Form.Label>Số điện thoại</Form.Label>
            <Form.Control
              type="tel"
              name="phoneNumber"
              value={form.phoneNumber}
              onChange={handleChange}
              placeholder="0908123456"
              required
            />
          </Form.Group>

          {/* Nhu cầu chăm sóc */}
          <Form.Group className="mb-3">
            <Form.Label>Nhu cầu chăm sóc</Form.Label>
            <Form.Select
              name="careNeedsDescription"
              multiple
              size={5}
              value={form.careNeedsDescription}
              onChange={(e) => {
                const options = Array.from(e.target.selectedOptions, (option) => option.value);
                setForm({ ...form, careNeedsDescription: options });
              }}
            >
              <option value="HO_TRO_TAM_RUA">Hỗ trợ tắm rửa</option>
              <option value="NHAC_UONG_THUOC">Nhắc uống thuốc</option>
              <option value="CHUAN_BI_BUA_AN">Chuẩn bị bữa ăn</option>
              <option value="DONG_HANH_TRO_CHUYEN">Đồng hành / trò chuyện</option>
              <option value="HO_TRO_DI_CHUYEN">Hỗ trợ di chuyển</option>
              <option value="GIAM_SAT_SUC_KHOE">Giám sát sức khỏe</option>
              <option value="HO_TRO_VE_TAM_LY">Hỗ trợ về tâm lý</option>
              <option value="HO_TRO_VAN_DONG">Hỗ trợ vận động / trị liệu</option>
              <option value="CHAM_SOC_BAN_DEM">Chăm sóc ban đêm</option>
              <option value="CHAM_SOC_VET_THUONG">Chăm sóc vết thương</option>
              <option value="GIUP_DO_NHA_CUA">Giúp đỡ việc nhà</option>
            </Form.Select>
          </Form.Group>

          {/* Tình trạng sức khỏe */}
          <Form.Group className="mb-3">
            <Form.Label>Tình trạng sức khỏe</Form.Label>
            <Form.Select
              name="healthConditions"
              multiple
              size={6}
              value={form.healthConditions}
              onChange={(e) => {
                const options = Array.from(e.target.selectedOptions, (option) => option.value);
                setForm({ ...form, healthConditions: options });
              }}
            >
              <option value="SUY_GIAM_TRI_NHO">Suy giảm trí nhớ (Dementia)</option>
              <option value="PARKINSON">Parkinson</option>
              <option value="DOT_QUY">Đột quỵ</option>
              <option value="BENH_TIM_MACH">Bệnh tim mạch</option>
              <option value="BENH_TIEU_DUONG">Bệnh tiểu đường</option>
              <option value="BENH_XUONG_KHOP">Bệnh xương khớp</option>
              <option value="DI_KHO">Đi lại khó khăn</option>
              <option value="THI_LUC_YEU">Thị lực yếu</option>
              <option value="THINH_LUC_KEM">Thính lực kém</option>
              <option value="TAM_THAN">Vấn đề tâm thần / trầm cảm</option>
              <option value="UNG_THU">Ung thư</option>
              <option value="SAU_PHAU_THUAT">Sau phẫu thuật</option>
              <option value="KHO_THO">Khó thở / COPD</option>
              <option value="BEDRIDDEN">Bất động (liệt giường)</option>
            </Form.Select>
          </Form.Group>

          {/* Giới tính Caregiver ưu tiên */}
          <Form.Group className="mb-3">
            <Form.Label>Giới tính Caregiver ưu tiên</Form.Label>
            <Form.Select
              name="preferredGiverGender"
              value={form.preferredGiverGender}
              onChange={handleChange}
            >
              <option value="MALE">Nam</option>
              <option value="FEMALE">Nữ</option>
              <option value="OTHER">Khác</option>
            </Form.Select>
          </Form.Group>

          <Button type="submit" className="w-100 mb-3">
            Tạo Seeker
          </Button>
        </Form>
      </Card>
    </Container>
  );
}
