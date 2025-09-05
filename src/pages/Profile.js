// src/pages/Profile.js
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Card, Spinner, Row, Col, Badge, ListGroup } from "react-bootstrap";
import { FaStar } from "react-icons/fa";
import { getCaregiverByUid } from "../api/caregiverApi";
import { getReviewsByCareGiver } from "../api/reviews";
import Header from "../compoments/Header"; // 🟢 thêm dòng này

export default function Profile() {
  const { uid } = useParams(); 
  const [caregiver, setCaregiver] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const caregiverRes = await getCaregiverByUid(uid);
        setCaregiver(caregiverRes);

        const reviewsRes = await getReviewsByCareGiver(uid);
        setReviews(reviewsRes);
      } catch (error) {
        console.error("❌ Lỗi khi load profile:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [uid]);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center mt-5">
        <Spinner animation="border" />
      </div>
    );
  }

  if (!caregiver) {
    return <p className="text-center mt-4">Không tìm thấy Caregiver.</p>;
  }

  return (
    <div>
      {/* 🟢 Thêm header */}
      <Header 
        title="Hồ sơ Caregiver" 
        subtitle="Thông tin chi tiết và đánh giá"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Profile", href: `/profile/${uid}` },
        ]}
      />

      <div className="container mt-4">
        <Card className="p-4 shadow rounded-4">
          <Row>
            {/* Avatar + Thông tin cơ bản */}
            <Col md={4} className="text-center">
              <img
                src={caregiver.imageUrl || "https://via.placeholder.com/150"}
                alt={caregiver.fullName}
                className="img-fluid rounded-circle mb-3 shadow"
                style={{ width: "180px", height: "180px", objectFit: "cover" }}
              />
              <h4>{caregiver.fullName}</h4>
              <p className="text-muted">
                {caregiver.gender === "FEMALE" ? "Nữ" : "Nam"}
              </p>
              <Badge bg="info" className="px-3 py-2">
                {caregiver.yearExperience} năm kinh nghiệm
              </Badge>
            </Col>

            {/* Thông tin chi tiết */}
            <Col md={8}>
              <h5>Giới thiệu</h5>
              <p>{caregiver.bio || "Chưa có thông tin giới thiệu."}</p>

              <p>
                <strong>Phí dịch vụ:</strong>{" "}
                {caregiver.fee?.toLocaleString("vi-VN")} VND / giờ
              </p>

              <h5 className="mt-3">Kỹ năng</h5>
              {caregiver.skills?.length > 0 ? (
                caregiver.skills.map((skill, i) => (
                  <Badge key={i} bg="primary" className="me-2 mb-2 p-2 rounded-pill">
                    {skill.replaceAll("_", " ")}
                  </Badge>
                ))
              ) : (
                <p className="text-muted">Chưa có kỹ năng</p>
              )}

              <h5 className="mt-3">Chứng chỉ</h5>
              {caregiver.certifications?.length > 0 ? (
                <ListGroup className="mb-3">
                  {caregiver.certifications.map((cert, i) => (
                    <ListGroup.Item key={i} className="border-0 ps-0">
                      ✅ {cert}
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              ) : (
                <p className="text-muted">Chưa có chứng chỉ</p>
              )}

              <h5 className="mt-3">Lịch làm việc</h5>
              {caregiver.schedules?.dayOfWeeks ? (
                <>
                  <p>
                    <strong>Ngày:</strong>{" "}
                    {caregiver.schedules.dayOfWeeks.join(", ")}
                  </p>
                  <p>
                    <strong>Giờ:</strong> {caregiver.schedules.startTime} -{" "}
                    {caregiver.schedules.endTime}
                  </p>
                </>
              ) : (
                <p className="text-muted">Chưa có lịch làm việc</p>
              )}
            </Col>
          </Row>
        </Card>

        {/* Reviews */}
        <Card className="mt-4 p-4 shadow rounded-4">
          <h5 className="fw-bold mb-3">Đánh giá</h5>
          {reviews.length === 0 ? (
            <p className="text-muted">Chưa có đánh giá nào.</p>
          ) : (
            reviews.map((review, index) => (
              <Card key={index} className="mb-3 p-3 shadow-sm border-0">
                <div className="d-flex align-items-center mb-2">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      color={i < review.rating ? "#ffc107" : "#e4e5e9"}
                    />
                  ))}
                </div>
                <p className="mb-1">{review.comment}</p>
                <small className="text-muted">
                  Người đánh giá: {review.userFullName || "Ẩn danh"}
                </small>
              </Card>
            ))
          )}
        </Card>
      </div>
    </div>
  );
}
