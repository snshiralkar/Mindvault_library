const WaitingStudent = require("../models/waitingStudent.model");

const waitingStudent = async (req, res) => {
  const { branch, fullname, email, contact, doj } = req.body;

  const addWaitingStudent = new WaitingStudent({
    branch,
    fullname,
    email,
    contact,
    doj,
  });

  await addWaitingStudent.save();
  console.log("Received:", req.body);
  res.status(200).json({ message: "User registered successfully!" });
};

const fetchWaitingStudent = async (req, res) => {
  try {
    const students = await WaitingStudent.find().sort({ createdAt: -1 }); // latest first
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: "Error fetching data", error });
  }
};

module.exports = { waitingStudent, fetchWaitingStudent };
