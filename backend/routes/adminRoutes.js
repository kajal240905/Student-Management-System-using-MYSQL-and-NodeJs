import {registerAdmin,loginAdmin} from '../controller/authController.js'
import { addCourse, enrollStudents, getAdminProfile } from '../controller/adminController.js';
import { verifyAdmin } from '../middleware/authMiddlware.js';
import { registerStudent } from '../controller/authController.js';
import { registerFaculty } from '../controller/authController.js';


import express from "express";

const router=express.Router();


router.post('/registerAdmin',registerAdmin)
router.post('/loginAdmin',loginAdmin)
router.post('/registerStudent',verifyAdmin,registerStudent)
router.post('/registerFaculty',verifyAdmin,registerFaculty)
router.get('/getAdminProfile',verifyAdmin,getAdminProfile)
router.post('/addCourse',verifyAdmin,addCourse)
router.post('/enrollStudent',verifyAdmin,enrollStudents)


export default router