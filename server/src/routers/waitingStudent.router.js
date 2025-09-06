const express = require("express");
const WaitingStudentRouter = express.Router();

const { waitingStudent ,fetchWaitingStudent} = require("../controllers/waitingStudent.controller");

WaitingStudentRouter.post("/waitingStudent", waitingStudent);
WaitingStudentRouter.get("/waitingStudent", fetchWaitingStudent);

module.exports = WaitingStudentRouter;
