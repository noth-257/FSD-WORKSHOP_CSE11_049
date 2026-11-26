import { application } from 'express';
import mongoose from 'mongoose'

const studentSchema = new mongoose.Schema({
    name:String,
    email:String,
    course:String,
});

const Student=mongoose.model("Student",studentSchema)

export default Student;

app.post("/test-db", async (req, res) => {
  try {
    const student = await Student.create({
      name: "Rahul Sharma",
      email: "rahul@gmail.com",
      course: "MERN Stack",
    });

    res.status(201).json({
      message: "Data inserted successfully!",
      data: student,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});
// Fetch students
app.get("/test-db", async (req, res) => {
  try {
    const students = await Student.find();

    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});