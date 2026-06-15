import con from './connection.js';

const queries = [
  `CREATE DATABASE IF NOT EXISTS student_db`,
  `USE student_db`,
  `CREATE TABLE IF NOT EXISTS students (
    s_name VARCHAR(50) NOT NULL,
    roll_no VARCHAR(50) PRIMARY KEY,
    age INT,
    email VARCHAR(50) UNIQUE,
    role ENUM('student','admin','faculty'),
    password VARCHAR(100)
  )`,
  `CREATE TABLE IF NOT EXISTS admin (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50),
    email VARCHAR(100) UNIQUE,
    password VARCHAR(255)
  )`,
  `CREATE TABLE IF NOT EXISTS subject (
    subject_id INT AUTO_INCREMENT PRIMARY KEY,
    s_name VARCHAR(50) NOT NULL
  )`,

  
  `CREATE TABLE IF NOT EXISTS faculty (
    faculty_id INT AUTO_INCREMENT PRIMARY KEY,
    f_name VARCHAR(50) NOT NULL,
    email_id VARCHAR(50) UNIQUE,
    password VARCHAR(50),
    subject_id INT,
    FOREIGN KEY (subject_id) REFERENCES subject(subject_id)
  )`,



  `CREATE TABLE IF NOT EXISTS courses (
    course_id VARCHAR(30) PRIMARY KEY,
    c_name VARCHAR(50) NOT NULL,
    subject_id INT,
    faculty_id INT,
    FOREIGN KEY (subject_id) REFERENCES subject(subject_id),
    FOREIGN KEY (faculty_id) REFERENCES faculty(faculty_id)
  )`,
  `CREATE TABLE IF NOT EXISTS enrollment (
    roll_no VARCHAR(50),
    course_id VARCHAR(30),  
    FOREIGN KEY (roll_no) REFERENCES students(roll_no),
    FOREIGN KEY (course_id) REFERENCES courses(course_id),
    PRIMARY KEY (roll_no, course_id)
  )`,
  `CREATE TABLE IF NOT EXISTS marks (
    roll_no VARCHAR(50),
    course_id VARCHAR(30),
    marks_obtain DECIMAL(5,2),
    exam_type ENUM('assignment','CT1','MT','final'),
    FOREIGN KEY (roll_no) REFERENCES students(roll_no),
    FOREIGN KEY (course_id) REFERENCES courses(course_id),
    PRIMARY KEY (roll_no, course_id, exam_type)
  )`,
  `CREATE TABLE IF NOT EXISTS attendance (
    id INT AUTO_INCREMENT PRIMARY KEY,
    roll_no VARCHAR(50),
    course_id VARCHAR(30),
    attendance_date DATE,
    status ENUM('Present','Absent'),
    FOREIGN KEY (roll_no) REFERENCES students(roll_no),
    FOREIGN KEY (course_id) REFERENCES courses(course_id)
  )`,

];

export default async function setUpDatabase() {
  try {
    for (const q of queries) {
      await con.query(q);  
    }
    console.log("All tables created successfully");
  } catch (err) {
    console.error("Database setup error:", err);
  }
}
