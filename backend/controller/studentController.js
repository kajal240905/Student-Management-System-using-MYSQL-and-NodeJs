import con from '../db/connection.js'
export const getStudentProfile =(async(req,res)=>{
    try{
    const user = req.user

    const [rows] = await con.query(`select * from students where email = ?`,[user.email])
    if(rows.length===0){
        return res.status(400).json("User not found");
    }
 
    return res.status(200).json(rows[0]);
}
catch(error){
    console.log(error);
    return res.status(500).json("internal server error");
}
    

})

export const getAllMarksForStudent=async(req,res)=>{
    try{
      const roll=req.user.roll_no;
      if(!roll){
        return res.status(400).json("Invalid roll no");
      }

      const [find]=await con.query(`
        SELECT 
        s.roll_no,
        s.s_name as student_name,
        c.c_name as course_name,
        m.exam_type,
        m.marks_obtain
        from marks m
        join courses c on m.course_id=c.course_id
        join students s on m.roll_no=s.roll_no
        where s.roll_no=?`,[roll])
    
    if(find.length===0){
        return res.status(400).json("Something went wrong")
    }
    return res.status(200).json(find)
}
    catch(error){
        console.log(error);
        return res.status(200).json("Internal server error")
    }
}

export const getAttendance = async (req, res) => {
  try {
    const roll = req.user.roll_no;

    if (!roll) {
      return res.status(400).json({ message: "Invalid roll number" });
    }

    const [records] = await con.query(`
      SELECT 
        s.roll_no,
        s.s_name AS student_name,
        c.c_name AS course_name,
        a.attendance_date,
        a.status
      FROM attendance a
      JOIN courses c ON a.course_id = c.course_id
      JOIN students s ON a.roll_no = s.roll_no
      WHERE s.roll_no = ?
    `, [roll]);

    if (records.length === 0) {
      return res.status(404).json({ message: "No attendance records found for this student" });
    }

    // 🧮 Count total Present / Absent
    const totalDays = records.length;
    const presentDays = records.filter(r => r.status === "Present").length;
    const absentDays = totalDays - presentDays;
    const attendancePercentage = ((presentDays / totalDays) * 100).toFixed(2);

    return res.status(200).json({
      message: "Attendance fetched successfully",
      attendance: records,
      summary: {
        totalDays,
        presentDays,
        absentDays,
        attendancePercentage
      }
    });

  } catch (error) {
    console.error("Error fetching attendance:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};


