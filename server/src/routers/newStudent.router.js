const express = require("express");
const NewStudentRouter = express.Router();
const {
  registerStudent,
  getStudent,
  updateStudent,
  deleteStudent,
  loginStudent,
} = require("../controllers/newStudent.controller");

const verifyToken = require("../middleware/authMiddleware");

NewStudentRouter.post("/login", loginStudent);
NewStudentRouter.post("/newStudent", registerStudent);
NewStudentRouter.get("/newStudent", getStudent);
NewStudentRouter.patch("/newStudent/:id", updateStudent);
NewStudentRouter.delete("/newStudent/:id", deleteStudent);

module.exports = NewStudentRouter;
