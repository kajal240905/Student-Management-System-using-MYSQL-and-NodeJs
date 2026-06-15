import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import con from "../db/connection.js"; 
dotenv.config();

export const verifyAdmin = async (req, res, next) => {
  const token = req.cookies.token;

 console.log(token)
  if (!token) {
    return res.status(401).json({ message: "No token found" });
  }
  

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

 
    const [admin] = await con.query(
      "SELECT * FROM admin WHERE email = ?",
      [decoded.email]
    );

    if (!admin) {
      return res.status(403).json({ message: "Access denied. Not an admin." });
    }
    
    req.admin = decoded;
    console.log(req.admin)
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};



export const verifyStudent = async (req, res, next) => {
  try {
    // ✅ Check both header and cookies
    const authHeader = req.headers["authorization"];
    const token = authHeader ? authHeader.split(" ")[1] : req.cookies?.token;

    if (!token) {
      return res.status(401).json({ message: "No token provided" });
    }

    // ✅ Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // ✅ Check if student exists in DB
    const [rows] = await con.query("SELECT * FROM students WHERE email = ?", [decoded.email]);

    if (rows.length === 0) {
      return res.status(403).json({ message: "Access denied. Not a valid student." });
    }

    req.user = decoded;
    next();
  } catch (error) {
    console.error("Token verification error:", error);
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};




export const verifyFaculty = async (req, res, next) => {
  try {
    // ✅ Accept token from either cookies or Authorization header
    const token =
      req.cookies.token ||
      req.headers.authorization?.split(" ")[1]; // handles "Bearer <token>"

    console.log("Token received:", token);

    if (!token) {
      return res.status(401).json({ message: "No token found" });
    }

    // ✅ Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // ✅ Check faculty existence
    const [faculty] = await con.query(
      "SELECT * FROM faculty WHERE email_id = ?",
      [decoded.email_id]
    );

    if (faculty.length === 0) {
      return res.status(403).json({ message: "Access denied. Not a faculty." });
    }

    req.user = decoded;
    next();
  } catch (error) {
    console.error("Faculty auth error:", error);
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};
