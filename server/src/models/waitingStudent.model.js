const mongoose = require("mongoose");

const waitingStudent = new mongoose.Schema(
  {
    branch: { type: String, required: true },
    fullname: { type: String, required: true },
    email: { type: String, required: true },
    contact: { type: Number, required: true },
    doj: { type: Date, required: true },
  },
  { timestamps: true }
);
const newWaitingStudent = mongoose.model("waitingStudent", waitingStudent);
module.exports = newWaitingStudent;
