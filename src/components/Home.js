import React, { useEffect, useMemo, useRef, useState } from "react";
import { FaMoon, FaRedoAlt, FaRegTrashAlt, FaSun } from "react-icons/fa";
import {
  Badge,
  Button,
  Col,
  Container,
  Form,
  Row,
  Table,
} from "react-bootstrap";

function Home({ data, onDelete, onToggleStatus, isDarkMode, onToggleTheme }) {
  const [selectedStatus, setSelectedStatus] = useState("");
  const [search, setSearch] = useState("");
  const searchInputRef = useRef(null);

  const filteredAttendances = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return data.filter((attendance) => {
      const matchesSearch = attendance.name
        .toLowerCase()
        .includes(normalizedSearch);
      const matchesStatus =
        selectedStatus === "" || attendance.status === selectedStatus;

      return matchesSearch && matchesStatus;
    });
  }, [data, search, selectedStatus]);

  const quickStatistics = useMemo(() => {
    const totalCount = data.length;
    const filteredCount = filteredAttendances.length;
    const presentCount = filteredAttendances.filter(
      (attendance) => attendance.status === "PRESENT"
    ).length;
    const absentCount = filteredAttendances.filter(
      (attendance) => attendance.status === "ABSENT"
    ).length;
    const attendanceRate =
      filteredCount === 0 ? 0 : ((presentCount / filteredCount) * 100).toFixed(1);

    return {
      totalCount,
      filteredCount,
      presentCount,
      absentCount,
      attendanceRate,
    };
  }, [data.length, filteredAttendances]);

  useEffect(() => {
    searchInputRef.current?.focus();
  }, []);

  useEffect(() => {
    document.title = `Điểm danh (${quickStatistics.filteredCount})`;
  }, [quickStatistics.filteredCount]);

  const handleResetFilters = () => {
    setSearch("");
    setSelectedStatus("");
    searchInputRef.current?.focus();
  };

  return (
    <main>
      <header className="page-header">
        <div>
          <h1>Hệ Thống Quản Lý Điểm Danh Lớp Học</h1>
        </div>
        <button
          className="theme-toggle"
          type="button"
          onClick={onToggleTheme}
          aria-label={
            isDarkMode
              ? "Chuyển sang giao diện sáng"
              : "Chuyển sang giao diện tối"
          }
          title={isDarkMode ? "Light mode" : "Dark mode"}
        >
          {isDarkMode ? <FaSun /> : <FaMoon />}
        </button>
      </header>

      <Container className="content-wrap">
        <section className="toolbar">
          <Row className="g-3 align-items-end">
            <Col md={5}>
              <Form.Label>Tìm kiếm</Form.Label>
              <Form.Control
                ref={searchInputRef}
                type="text"
                placeholder="Tìm kiếm theo tên sinh viên"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </Col>
            <Col md={4}>
              <Form.Label>Trạng thái</Form.Label>
              <Form.Select
                value={selectedStatus}
                onChange={(event) => setSelectedStatus(event.target.value)}
              >
                <option value="">Tất cả trạng thái</option>
                <option value="PRESENT">Có mặt</option>
                <option value="ABSENT">Vắng mặt</option>
              </Form.Select>
            </Col>
            <Col md={3}>
              <Button
                className="w-100 reset-button"
                variant="outline-secondary"
                onClick={handleResetFilters}
              >
                <FaRedoAlt aria-hidden="true" /> Reset bộ lọc
              </Button>
            </Col>
          </Row>
        </section>

        <section className="summary-bar" aria-label="Quick statistics">
          Tổng số bản ghi: {quickStatistics.totalCount} | Đang hiển thị:{" "}
          {quickStatistics.filteredCount} | Có mặt:{" "}
          {quickStatistics.presentCount} | Vắng mặt:{" "}
          {quickStatistics.absentCount} | Tỷ lệ đi học:{" "}
          {quickStatistics.attendanceRate}%
        </section>

        <Table responsive hover className="attendance-table align-middle">
          <thead>
            <tr>
              <th>STT</th>
              <th>Mã lớp</th>
              <th>Tên sinh viên</th>
              <th>Ngày</th>
              <th>Trạng thái</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {filteredAttendances.map((attendance, index) => (
              <tr key={attendance.id}>
                <td>{index + 1}</td>
                <td>{attendance.classId}</td>
                <td>{attendance.name}</td>
                <td>{new Date(attendance.date).toLocaleDateString("vi-VN")}</td>
                <td>
                  <button
                    className="status-button"
                    type="button"
                    onClick={() => onToggleStatus(attendance.id)}
                  >
                    <Badge
                      bg={
                        attendance.status === "PRESENT" ? "success" : "danger"
                      }
                    >
                      {attendance.status}
                    </Badge>
                  </button>
                </td>
                <td>
                  <Button
                    variant="outline-danger"
                    size="sm"
                    onClick={() => onDelete(attendance.id)}
                  >
                    <FaRegTrashAlt aria-hidden="true" /> Xóa
                  </Button>
                </td>
              </tr>
            ))}
            {filteredAttendances.length === 0 && (
              <tr>
                <td className="empty-state" colSpan="6">
                  Không có bản ghi phù hợp
                </td>
              </tr>
            )}
          </tbody>
        </Table>
      </Container>
    </main>
  );
}

export default Home;
