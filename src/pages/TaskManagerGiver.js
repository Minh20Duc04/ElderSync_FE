// src/components/TaskManagerGiver.js
import React, { useEffect, useState } from "react";
import { Table, Button } from "react-bootstrap";
import { getAllTasks, deleteTask } from "../api/taskApi";

export default function TaskManagerGiver() {
  const [tasks, setTasks] = useState([]);

  const loadTasks = async () => {
    try {
      const data = await getAllTasks(); // gọi API lấy tất cả tasks
      setTasks(data); // hiển thị tất cả tasks mà không lọc
    } catch (err) {
      console.error("❌ Lỗi khi load tasks:", err);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleDelete = async (taskId) => {
    if (!window.confirm("Bạn có chắc muốn xóa task này?")) return;
    try {
      await deleteTask(taskId);
      loadTasks();
    } catch (err) {
      console.error("❌ Lỗi khi xóa task:", err);
      alert(err.message);
    }
  };

  return (
    <Table striped bordered hover>
      <thead>
        <tr>
          <th>ID</th>
          <th>Tên Task</th>
          <th>Booking ID</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {tasks.map(task => (
          <tr key={task.id}>
            <td>{task.id}</td>
            <td>{task.taskName}</td>
            <td>{task.bookingId}</td>
            <td>
              <Button variant="danger" size="sm" onClick={() => handleDelete(task.id)}>
                Xóa
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
