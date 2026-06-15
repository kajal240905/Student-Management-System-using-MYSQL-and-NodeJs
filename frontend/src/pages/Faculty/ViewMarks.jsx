import React, { useState } from "react";
import axios from "axios";
import { DataGrid } from "@mui/x-data-grid";
import { Button, TextField, Chip } from "@mui/material";

function ViewMarks() {
  const [courseId, setCourseId] = useState("");
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const token = localStorage.getItem("token");

  const handleFetchMarks = async () => {
    if (!courseId) {
      alert("Please enter Course ID");
      return;
    }

    console.log("Token:", token);
    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:3000/faculty/getMarksOfCourse",
        { course_id: courseId },
        {
          withCredentials: true,
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setRows(
        res.data.map((item, index) => ({
          id: index + 1,
          roll_no: item.roll_no,
          student_name: item.student_name,
          course_name: item.course_name,
          exam_type: item.exam_type,
          marks_obtain: item.marks_obtain,
        }))
      );
    } catch (error) {
      console.error("Error fetching marks:", error);
      alert(error.response?.data || "Error fetching marks");
    } finally {
      setLoading(false);
    }
  };

  // 🟢 Custom color logic for each exam type
  const getExamChipColor = (type) => {
    switch (type?.toLowerCase()) {
      case "midterm":
        return { label: "Midterm", color: "warning" };
      case "final":
        return { label: "Final", color: "error" };
      case "quiz":
        return { label: "Quiz", color: "info" };
      case "assignment":
        return { label: "Assignment", color: "success" };
      default:
        return { label: type, color: "default" };
    }
  };

  const columns = [
    { field: "roll_no", headerName: "Roll No", flex: 1 },
    { field: "student_name", headerName: "Student Name", flex: 2 },
    { field: "course_name", headerName: "Course Name", flex: 2 },
    {
      field: "exam_type",
      headerName: "Exam Type",
      flex: 1,
      renderCell: (params) => {
        const { label, color } = getExamChipColor(params.value);
        return (
          <Chip
            label={label}
            color={color}
            size="small"
            variant="outlined"
            sx={{ color: "white", fontWeight: "bold" }}
          />
        );
      },
    },
    { field: "marks_obtain", headerName: "Marks", flex: 1 },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to right, #0f2027, #203a43, #2c5364)",
        color: "white",
        padding: "2rem",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          background: "#1e293b",
          borderRadius: "16px",
          padding: "2rem",
          boxShadow: "0 0 20px rgba(0,0,0,0.5)",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "1.5rem",
            color: "#38bdf8",
          }}
        >
          📘 View Marks for Course
        </h2>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "1rem",
            marginBottom: "1.5rem",
          }}
        >
          <TextField
            label="Enter Course ID"
            variant="outlined"
            value={courseId}
            onChange={(e) => setCourseId(e.target.value)}
            sx={{
              input: { color: "white" },
              label: { color: "#94a3b8" },
              "& .MuiOutlinedInput-root": {
                "& fieldset": { borderColor: "#475569" },
              },
            }}
          />
          <Button
            variant="contained"
            onClick={handleFetchMarks}
            sx={{
              backgroundColor: "#2563eb",
              "&:hover": { backgroundColor: "#1d4ed8" },
            }}
          >
            Fetch Marks
          </Button>
        </div>

        {loading ? (
          <p style={{ textAlign: "center", color: "#94a3b8" }}>
            Loading marks...
          </p>
        ) : rows.length > 0 ? (
          <div style={{ height: 400, width: "100%", backgroundColor: "#0f172a" }}>
            <DataGrid
              rows={rows}
              columns={columns}
              pageSize={10}
              sx={{
                color: "white",
                borderColor: "#475569",
                "& .MuiDataGrid-cell": { borderBottom: "1px solid #334155" },
                "& .MuiDataGrid-columnHeaders": {
                  backgroundColor: "#1e293b",
                  color: "#f1f5f9",
                  fontWeight: "bold",
                },
              }}
            />
          </div>
        ) : (
          <p style={{ textAlign: "center", color: "#94a3b8" }}>
            No data found for this course.
          </p>
        )}
      </div>
    </div>
  );
}

export default ViewMarks;
