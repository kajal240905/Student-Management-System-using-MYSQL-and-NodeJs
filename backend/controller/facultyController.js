import con from '../db/connection.js'
export const getFacultyProfile =(async(req,res)=>{
    try{
    const user = req.user

    const [rows] = await con.query(`select * from faculty where email_id = ?`,[user.email_id])
    if(rows.length===0){
        return res.status(400).json("User not found");
    }
  
    return res.status(200).json(rows[0]);
}
catch(error){
    return res.status(500).json("")
}
    

})



export const getMarksForOneCourse = async (req, res) => {
  try {
    const { course_id } = req.body;

    if (!course_id) {
      return res.status(400).json({ message: "Please enter all fields" });
    }

   
    
    const [isCourse] = await con.query(
      `SELECT * FROM courses WHERE course_id = ?`,
      [course_id]
    );

    if (isCourse.length === 0) {
      return res.status(404).json({ message: "This course does not exist" });
    }

    const [students] = await con.query(
      `
      SELECT 
        s.roll_no,
        s.s_name AS student_name,
        c.c_name AS course_name,
        IFNULL(m.marks_obtain, 0) AS marks_obtain
      FROM enrollment e
      JOIN students s ON e.roll_no = s.roll_no
      JOIN courses c ON e.course_id = c.course_id
      LEFT JOIN marks m 
        ON e.roll_no = m.roll_no AND e.course_id = m.course_id
      WHERE e.course_id = ?
      ORDER BY s.roll_no
      `,
      [course_id]
    );

    if (students.length === 0) {
      return res.status(404).json({ message: "No students enrolled in this course" });
    }

    // ✅ Success
    return res.status(200).json(students);
  } catch (error) {
    console.error("Error in getMarksForOneCourse:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};



export const enterMarksForAllStudents = async (req, res) => {
  try {
    const { course_id, marks } = req.body;

    if (!course_id || !marks || !Array.isArray(marks)) {
      return res.status(400).json({ message: "Missing data" });
    }

    let inserted = 0;
    let updated = 0;

    for (const m of marks) {
      const [exists] = await con.query(
        "SELECT * FROM marks WHERE roll_no=? AND course_id=?",
        [m.roll_no, course_id]
      );

      if (exists.length > 0) {
        await con.query(
          "UPDATE marks SET marks_obtain=? WHERE roll_no=? AND course_id=?",
          [m.marks_obtain, m.roll_no, course_id]
        );
        updated++;
      } else {
        await con.query(
          "INSERT INTO marks (roll_no, course_id, marks_obtain) VALUES (?, ?, ?)",
          [m.roll_no, course_id, m.marks_obtain]
        );
        inserted++;
      }
    }

    return res.json({ message: "Marks saved successfully", inserted, updated });
  } catch (err) {
    console.error("Error in enterMarksForAllStudents:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};



export const enterAttendanceForAllStudents = async (req, res) => {
  try {
    const { course_id, attendance_date, attendance } = req.body; // attendance is array [{roll_no, status}]

    if (!course_id || !attendance_date || !attendance || !Array.isArray(attendance)) {
      return res.status(400).json("Missing data");
    }

    const [isCourse] = await con.query("SELECT * FROM courses WHERE course_id=?", [course_id]);
    if (isCourse.length === 0) return res.status(404).json("This course does not exist");

    // verify faculty
    const f = isCourse[0].faculty_id;
    const [findF] = await con.query("SELECT * FROM faculty WHERE faculty_id=?", [f]);
    if (findF[0].email_id !== req.user.email_id) {
      return res.status(403).json("Sorry, you can’t enter attendance for this course");
    }

    let insertedCount = 0;
    let skipped = [];

    for (const a of attendance) {
      const [exists] = await con.query(
        "SELECT * FROM attendance WHERE roll_no=? AND course_id=? AND attendance_date=?",
        [a.roll_no, course_id, attendance_date]
      );

      if (exists.length > 0) {
        skipped.push(a.roll_no);
        continue;
      }

      await con.query(
        "INSERT INTO attendance (roll_no, course_id, attendance_date, status) VALUES (?, ?, ?, ?)",
        [a.roll_no, course_id, attendance_date, a.status]
      );
      insertedCount++;
    }

    return res.status(200).json({
      message: "Attendance entry completed",
      insertedCount,
      skipped,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json("Internal server error");
  }
}; 


export const getAttendanceForOneCourse = async (req, res) => {
  try {
    const { course_id } = req.body;

    
    if (!course_id) {
      return res.status(400).json("Please enter all fields");
    }

    
    const [isCourse] = await con.query(
      `SELECT * FROM courses WHERE course_id = ?`,
      [course_id]
    );

    if (isCourse.length === 0) {
      return res.status(404).json("This course does not exist");
    }

    
    const [attendance] = await con.query(
      `
      SELECT 
        s.roll_no,
        s.s_name AS student_name,
        c.c_name AS course_name,
        a.attendance_date,
        a.status
      FROM attendance a
      JOIN courses c ON a.course_id = c.course_id
      JOIN students s ON a.roll_no = s.roll_no
      WHERE a.course_id = ?
      ORDER BY s.roll_no, a.attendance_date
      `,
      [course_id]
    );

  
    if (attendance.length === 0) {
      return res.status(404).json("No attendance records found for this course");
    }

    
    return res.status(200).json(attendance);

  } catch (error) {
    console.error(error);
    return res.status(500).json("Internal server error");
  }
};

export const updateMarksForOne = async (req, res) => {
  try {
    const { course_id, roll_no, marks_obtain } = req.body;

    if (!course_id || !roll_no || marks_obtain == null) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const [result] = await con.query(
      `
      UPDATE marks
      SET marks_obtain = ?
      WHERE course_id = ? AND roll_no = ?
      `,
      [marks_obtain, course_id, roll_no]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Record not found" });
    }

    return res.json({ message: "Marks updated successfully" });
  } catch (error) {
    console.error("Error updating marks:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};