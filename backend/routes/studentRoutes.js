import {registerStudent,loginStudent} from '../controller/authController.js'
import express from "express";
import { verifyAdmin,verifyStudent } from '../middleware/authMiddlware.js';
import { getAllMarksForStudent, getAttendance, getStudentProfile } from '../controller/studentController.js';

const router=express.Router();



router.post('/loginStudent',loginStudent)
router.get('/getStudentProfile',verifyStudent,getStudentProfile)
router.get('/getAllMarks',verifyStudent,getAllMarksForStudent)
router.get('/getAttendance',verifyStudent,getAttendance)

export default router