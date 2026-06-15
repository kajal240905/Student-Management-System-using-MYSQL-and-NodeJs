import jwt from "jsonwebtoken";
import con from "../db/connection.js";
import dotenv from "dotenv";
import bcrypt from "bcrypt";

dotenv.config();

export const registerAdmin = async (req, res) => {
  try {
    console.log("Incoming body:", req.body);
    const { name, email, password } = req.body;


    if (!name || !email || !password) {
      return res.status(400).json({ message: "Please enter all fields" });
    }

    const [existing] = await con.query(
      `SELECT * FROM admin WHERE email = ?`,
      [email]
    );

    if (existing.length > 0) {
      return res.status(400).json({ message: "Admin already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const query = `
      INSERT INTO admin (name, email, password)
      VALUES (?, ?, ?)
    `;
    await con.query(query, [name, email, hashedPassword]);

    const token = jwt.sign({ email }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    return res.status(200).json({
      message: "Admin registered successfully",
      token,
    });
  } catch (error) {
    console.log("Register Error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};


export const loginAdmin=async(req,res)=>{
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Please enter all fields" });
    }

      const [rows] = await con.query(
      `SELECT * FROM admin WHERE email=?`,
      [email]
    );
    if (rows.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }
    const user = rows[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid password" });
    }
    const token = jwt.sign({ email }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });
   res.cookie("token", token, {
      httpOnly: true,
      secure: false, 
      sameSite: "strict",
      maxAge: 60 * 60 * 1000, 
    });
  
    return res.status(200).json({
      message: "Admin logged successfully",
      token,
    });
  } catch (error) {
    console.log("Register Error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}



export const registerStudent = async (req, res) => {
  try {
    const { s_name, roll_no, age, email, role, password } = req.body;
    if (!s_name || !email || !roll_no || !age || !role || !password) {
      return res.status(400).json({ message: "Please enter all fields" });
    }
    
    const [existing] = await con.query(
      `SELECT * FROM students WHERE email=?`,
      [email]
    );

    if (existing.length > 0) {
      return res.status(400).json({ message: "User already registered" });
    }
    const hashPassword = await bcrypt.hash(password, 10);
    const query = `INSERT INTO students(s_name, roll_no, age, email, role, password)
                   VALUES (?, ?, ?, ?, ?, ?)`;
    await con.query(query, [
      s_name,
      roll_no,
      age,
      email,
      role,
      hashPassword,
    ]);
    const token = jwt.sign(
      { roll_no, email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );
    return res.status(200).json({
      message: "Student registered successfully",
      token,
    });
  } catch (error) {
    console.log("Register Error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};


export const loginStudent = async (req, res) => {
  try {
    const { roll_no, email, password } = req.body;

    if (!roll_no || !email || !password) {
      return res.status(400).json({ message: "Please enter all fields" });
    }
    const [rows] = await con.query(
      `SELECT * FROM students WHERE email=?`,
      [email]
    );
    if (rows.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }
    const user = rows[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid password" });
    }
    const token = jwt.sign(
      { roll_no: user.roll_no, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );
       res.cookie("token", token, {
      httpOnly: true,
      secure: false, 
      sameSite: "strict",
      maxAge: 60 * 60 * 1000, 
    });
    return res.status(200).json({
      message: "Student logged in successfully",
      token,
    });
  } catch (error) {
    console.log("Login Error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};


export const registerFaculty = async (req, res) => {
      
  try {
    const { f_name, email_id, password, subject_id } = req.body;

    if (!f_name || !email_id || !password || !subject_id) {
      return res.status(400).json({ message: "Please enter all fields" });
    }

    const [existing] = await con.query(
      `SELECT * FROM faculty WHERE email_id = ?`,
      [email_id]
    );

    if (existing.length > 0) {
      return res.status(400).json({ message: "Faculty already registered" });
    }

    const hashPassword = await bcrypt.hash(password, 10);
    const query = `
      INSERT INTO faculty (f_name, email_id, password, subject_id)
      VALUES (?, ?, ?, ?)
    `;
    await con.query(query, [f_name, email_id, hashPassword, subject_id]);


    const token = jwt.sign({ email_id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

  
    return res.status(200).json({
      message: "Faculty registered successfully",
      token,
    });
   } catch (error) {
  console.log("Register Error:", error.message);
  console.error(error); // <-- full stack trace
  return res.status(500).json({ message: "Internal server error" });
}

};

export const loginFaculty = async (req, res) => {
  try {
    const {  email_id, password } = req.body;

    if (!email_id || !password) {
      return res.status(400).json({ message: "Please enter all fields" });
    }
    const [rows] = await con.query(
      `SELECT * FROM faculty WHERE email_id=?`,
      [email_id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }
    const user = rows[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid password" });
    }
    const token = jwt.sign(
      { email_id: user.email_id ,
        
      },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );
       res.cookie("token", token, {
      httpOnly: true,
      secure: false, 
      sameSite: "strict",
      maxAge: 60 * 60 * 1000, 
    });
    return res.status(200).json({
      message: "Faculty logged in successfully",
      token,
    });
  } catch (error) {
    console.log("Login Error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
