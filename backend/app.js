
import con from './db/connection.js'
import  setUpDatabase  from './db/query.js';
import express from 'express'
import studentRoutes from './routes/studentRoutes.js';
import adminRoutes from './routes/adminRoutes.js'
import facultyRoutes from './routes/facultyRoutes.js'
import cookieParser from "cookie-parser";
import cors from 'cors'
const app=express();

app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5173",  // your frontend
    credentials: true,                // allow cookies and headers
  })
);

app.use(express.urlencoded({ extended: true }));

app.use('/student',studentRoutes)
app.use('/admin',adminRoutes)
app.use('/faculty',facultyRoutes)
setUpDatabase()
.then(()=>{
  console.log("Database connected");
})
.catch((error)=>{
  console.log(error)
})

app.listen(3000,()=>{
    console.log("Server started at port 3000")
})