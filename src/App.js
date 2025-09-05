import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import Dashboard from "./pages/Dashboard";
import CaregiverSearch from "./pages/CaregiverSearch";
import Profile from "./pages/Profile";
import Booking from "./pages/Booking";
import Review from "./pages/Review";
import BookingListSeeker from './pages/BookingListSeeker';
import TaskManagerGiver from './pages/TaskManagerGiver';
import BookingListGiver from './pages/BookingListGiver';
import CreateSeeker from "./pages/CreateSeeker";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/search" element={<CaregiverSearch />} />
      <Route path="/profile/:uid" element={<Profile />} />
      {/* Thêm param uid cho Booking */}
      <Route path="/booking/:uid" element={<Booking />} />
      <Route path="/review" element={<Review />} />
            <Route path="/seeker/bookings" element={<BookingListSeeker />} />
             <Route path="/giver/bookings" element={<BookingListGiver />} />
      <Route path="/giver/tasks" element={<TaskManagerGiver />} />
      <Route path="/seeker/create" element={<CreateSeeker />} />

    </Routes>
  );
}

export default App;
