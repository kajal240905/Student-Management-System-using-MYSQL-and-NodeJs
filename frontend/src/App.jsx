import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginOptions from "./pages/Auth/LoginOptions.jsx";
import StudentLogin from "./pages/Auth/StudentLogin.jsx";
import FacultyLogin from "./pages/Auth/FacultyLogin.jsx";
import AdminLogin from './pages/Auth/AdminLogin.jsx'
import AdminDashboard from "./pages/Admin/AdminDashboard.jsx";
import RegisterStudent from "./pages/Admin/RegisterStudent.jsx";
import RegisterFaculty from "./pages/Admin/RegisterFaculty.jsx";
import AddCourse from "./pages/Admin/AddCourse.jsx";
import AdminProfile from "./pages/Admin/AdminProfile.jsx";
import EnrollStudent from "./pages/Admin/EnrollStudent.jsx";
import FacultyDashboard from "./pages/Faculty/FacultyDashboard.jsx";
import FacultyProfile from "./pages/Faculty/FacultyProfile.jsx";
import ViewMarks from "./pages/Faculty/ViewMarks.jsx";
import ViewAttendance from "./pages/Faculty/ViewAttendance.jsx";
import EnterMarksAll from "./pages/Faculty/EnterMarksAll.jsx";
import EnterAttendance from "./pages/Faculty/EnterAttendance.jsx";
import StudentProfile from "./pages/Student/StudentProfile.jsx";
import StudentDashboard from "./pages/Student/StudentDashboard.jsx";
import StudentMarks from "./pages/Student/StudentMarks.jsx";
import StudentAttendance from "./pages/Student/StudentAttendance.jsx";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginOptions />} />
        <Route path="/student/login" element={<StudentLogin />} />
        <Route path="/faculty/login" element={<FacultyLogin />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/registerStudent" element={<RegisterStudent />} />
        <Route path="/admin/registerFaculty" element={<RegisterFaculty />} />
        <Route path="/admin/addCourse" element={<AddCourse />} />
        <Route path="/admin/profile" element={<AdminProfile />} />
        <Route path="/admin/enrollStudent" element={<EnrollStudent />} />
        <Route path="/faculty/dashboard" element={<FacultyDashboard />} />
        <Route path="/faculty/profile" element={<FacultyProfile/>} />
        <Route path="/faculty/enterMarks" element={<EnterMarksAll/>} />
        <Route path="/faculty/enterAttendance" element={<EnterAttendance/>} />
        <Route path="/faculty/viewMarks" element={<ViewMarks/>} />
        <Route path="/faculty/viewAttendance" element={<ViewAttendance/>} />
        <Route path="/student/profile" element={<StudentProfile/>} />
        <Route path="/student/dashboard" element={<StudentDashboard/>} />
        <Route path="/student/marks" element={<StudentMarks/>} />
        <Route path="/student/attendance" element={<StudentAttendance/>} />
      </Routes>
    </Router>
  );
}

export default App;
