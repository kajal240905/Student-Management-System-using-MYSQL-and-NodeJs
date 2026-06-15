import con from '../db/connection.js'
export const getAdminProfile =(async(req,res)=>{
    try{
    const user = req.admin

    const [rows] = await con.query(`select * from admin where email = ?`,[user.email])
    if(rows.length===0){
        return res.status(400).json("User not found");
    }

    return res.status(200).json(rows[0]);
}
catch(error){
    return res.status(500).json("")
}
    

})

export const addCourse=(async(req,res)=>{
 try{
    const {course_id,c_name,faculty_id,subject_id} = req.body;
    if(!course_id || !c_name || !faculty_id || !subject_id){
        res.status(400).json("Please enter all fields");
    }
    const [existing] = await con.query(`select * from courses where course_id=?`,[course_id])
    if(existing.length>0){
        return res.status(400).json("already registered")
    }
    const course= await con.query('insert into courses values(? ,? ,? ,?)',[course_id,c_name,subject_id,faculty_id])

    return res.status(200).json(course)
 }
 catch(e){
 console.log(e)
 return res.status(500).json('something went wrong')
 }
})

export const enrollStudents = async (req, res) => {
  try {
    const { roll_no, course_id } = req.body;

    if (!roll_no || !course_id) {
      return res.status(400).json("Please enter all fields");
    }

    const [enrolled] = await con.query(
      `SELECT * FROM enrollment WHERE roll_no=? AND course_id=?`,
      [roll_no, course_id]
    );
    if (enrolled.length > 0) {
      return res.status(400).json("You are already enrolled in this course");
    }

    const [isRollNo] = await con.query(
      `SELECT * FROM students WHERE roll_no=?`,
      [roll_no]
    );
    if (isRollNo.length === 0) {
      return res.status(404).json("Sorry, student does not exist");
    }

    const [isCourse] = await con.query(
      `SELECT * FROM courses WHERE course_id=?`,
      [course_id]
    );
    if (isCourse.length === 0) {
      return res.status(404).json("This course does not exist");
    }

    await con.query(`INSERT INTO enrollment (roll_no, course_id) VALUES (?, ?)`, [
      roll_no,
      course_id,
    ]);

    return res.status(200).json("Student enrolled successfully");
  } catch (error) {
    console.error(error);
    return res.status(500).json("Internal server error");
  }
};

