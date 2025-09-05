// src/pages/Search.js
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Form,
  Badge,
} from "react-bootstrap";
import { FaStar } from "react-icons/fa";
import InfiniteScroll from "react-infinite-scroll-component";
import { getAllCaregivers, searchCaregiverByName } from "../api/caregiverApi";
import Particles from "react-tsparticles";
import Header from "../compoments/Header"; // ✅ Import Header

export default function Search() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [caregivers, setCaregivers] = useState([]);
  const [items, setItems] = useState([]);
  const [hasMore, setHasMore] = useState(true);
  const sliceSize = 6;

  // fetch data
  const fetchData = async () => {
    try {
      let data = [];
      if (!query) {
        data = await getAllCaregivers();
      } else {
        data = await searchCaregiverByName(query);
      }
      setCaregivers(data || []);
      setItems((data || []).slice(0, sliceSize));
      setHasMore((data || []).length > sliceSize);
    } catch (error) {
      console.error("Lỗi khi lấy caregivers:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, [query]);

  // infinite scroll
  const fetchMoreData = () => {
    const nextItems = caregivers.slice(items.length, items.length + sliceSize);
    setItems((prev) => {
      const updated = [...prev, ...nextItems];
      if (updated.length >= caregivers.length) {
        setHasMore(false);
      }
      return updated;
    });
  };

  // filter theo skills
  const filtered = items.filter((cg) => {
    return (
      filter === "all" ||
      cg.skills?.some((s) =>
        s.toLowerCase().includes(filter.toLowerCase())
      )
    );
  });

  // helper format skill name
  const formatSkill = (s) =>
    s
      .replaceAll("_", " ")
      .toLowerCase()
      .replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <>
      {/* Particle Background */}
      <Particles
        options={{
          background: { color: "#f0f8ff" },
          fpsLimit: 60,
          particles: {
            number: { value: 50, density: { enable: true, area: 800 } },
            color: { value: "#4facfe" },
            shape: { type: "circle" },
            opacity: { value: 0.3 },
            size: { value: 3, random: true },
            move: { enable: true, speed: 1, direction: "none" },
          },
        }}
        style={{ position: "absolute", zIndex: 0 }}
      />

      {/* ✅ Header dùng component chung */}
      <Header />

      {/* Search Form */}
      <Container className="py-5" style={{ position: "relative", zIndex: 1 }}>
        <h2 className="text-center fw-bold mb-4">Tìm kiếm Caregiver</h2>
        <Row className="mb-4 justify-content-center">
          <Col xs={12} md={5} className="mb-2">
            <Form.Control
              type="text"
              placeholder="Nhập tên caregiver..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="rounded-pill shadow-sm"
            />
          </Col>
          <Col xs={12} md={3} className="mb-2">
            <Form.Select
              className="rounded-pill shadow-sm"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="all">Tất cả chuyên ngành</option>
              <option value="nhac_uong_thuoc">Nhắc uống thuốc</option>
              <option value="cham_soc_ban_dem">Chăm sóc ban đêm</option>
              <option value="ho_tro_van_dong">Hỗ trợ vận động</option>
              <option value="chuan_bi_bua_an">Chuẩn bị bữa ăn</option>
            </Form.Select>
          </Col>
        </Row>

        {/* Infinite Scroll Results */}
        <InfiniteScroll
          dataLength={items.length}
          next={fetchMoreData}
          hasMore={hasMore}
          loader={<h6 className="text-center text-muted">Đang tải thêm...</h6>}
          endMessage={
            <p className="text-center text-muted mt-3">
              <b>Bạn đã xem hết danh sách caregivers</b>
            </p>
          }
        >
          <Row className="g-4">
            {filtered.length > 0 ? (
              filtered.map((cg) => (
                <Col key={cg.uid} xs={12} md={6} lg={4}>
                  <Card
                    className="h-100 shadow-sm border-0 rounded-4"
                    style={{ transition: "0.3s", cursor: "pointer" }}
                    onClick={() => navigate(`/profile/${cg.uid}`)}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.transform = "translateY(-5px)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.transform = "translateY(0)")
                    }
                  >
                    <Card.Img
                      variant="top"
                      src={cg.imageUrl}
                      className="rounded-top-4"
                      style={{ height: "200px", objectFit: "cover" }}
                    />
                    <Card.Body>
                      <Card.Title className="fw-semibold">
                        {cg.fullName}
                      </Card.Title>
                      <Card.Text className="text-muted">{cg.bio}</Card.Text>
                      <div className="mb-2">
                        {cg.skills?.slice(0, 3).map((skill, idx) => (
                          <Badge bg="info" key={idx} className="me-1 mb-1">
                            {formatSkill(skill)}
                          </Badge>
                        ))}
                      </div>
                      <div className="d-flex align-items-center mb-2">
                        {[...Array(5)].map((_, i) => (
                          <FaStar
                            key={i}
                            color={
                              i < Math.round(cg.rating || 0)
                                ? "#ffc107"
                                : "#e4e5e9"
                            }
                          />
                        ))}
                        <span className="ms-2 text-muted">
                          {cg.rating || 0}
                        </span>
                      </div>
                      <div className="d-flex gap-2">
                        <Button
                          variant="primary"
                          className="rounded-pill flex-grow-1"
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/profile/${cg.uid}`);
                          }}
                        >
                          Xem Profile
                        </Button>
                        <Button
                          variant="success"
                          className="rounded-pill flex-grow-1"
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/booking/${cg.uid}`);
                          }}
                        >
                          Đặt lịch ngay
                        </Button>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))
            ) : (
              <p className="text-center text-muted">
                Không tìm thấy caregiver phù hợp.
              </p>
            )}
          </Row>
        </InfiniteScroll>
      </Container>
    </>
  );
}
