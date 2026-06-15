import {registerFaculty,loginFaculty} from '../controller/authController.js'
import express from "express";
import { verifyAdmin,verifyFaculty } from '../middleware/authMiddlware.js';
import { getFacultyProfile,enterMarksForAllStudents, enterAttendanceForAllStudents,
    getMarksForOneCourse,
    getAttendanceForOneCourse,updateMarksForOne
} from '../controller/facultyController.js';
const router=express.Router();



router.post('/loginFaculty',loginFaculty)
router.get('/getFacultyProfile',verifyFaculty,getFacultyProfile)
router.post('/enterMarksAll',verifyFaculty,enterMarksForAllStudents)
router.post('/enterAttendance',verifyFaculty,enterAttendanceForAllStudents)
router.post('/getMarksOfCourse',verifyFaculty,getMarksForOneCourse)
router.post('/getAttendanceCourse',verifyFaculty,getAttendanceForOneCourse)
router.post("/updateMarksForOne", verifyFaculty, updateMarksForOne)

export default router