const mongoose = require("mongoose");

const newStudentSchema = new mongoose.Schema({
  fullname: { type: String, required: true },
  email: { type: String, required: true },
  contact: { type: Number, required: true },
  stream: { type: String, required: true },
  dob: { type: Date, required: true },
  address: { type: String, required: true },
  doj: { type: Date, required: true },
  branch: { type: String, required: true },
  memberid: { type: String, required: true },
  seatno: { type: Number, required: true },
  gender: { type: String, required: true },
  role: {
    type: String,
    default: "member",
  },
});
const NewStudent = mongoose.model("NewStudent", newStudentSchema);
module.exports = NewStudent;
