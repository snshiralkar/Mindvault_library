const NewStudent = require("../models/newStudent.model");
const jwt = require("jsonwebtoken");

const registerStudent = async (req, res) => {
  const {
    fullname,
    email,
    contact,
    stream,
    dob,
    address,
    doj,
    branch,
    gender,
    seatno,
    memberid,
  } = req.body;

  const addStudent = new NewStudent({
    fullname,
    email,
    contact,
    stream,
    dob,
    address,
    doj,
    branch,
    gender,
    seatno,
    memberid,
  });

  await addStudent.save();
  console.log("Received:", req.body);
  res.status(200).json({ message: "User registered successfully!" });
};

const getStudent = async (req, res) => {
  try {
    const getStudent = await NewStudent.find();
    res.status(200).json(getStudent);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

const updateStudent = async (req, res) => {
  try {
    const id = req.params.id;
    const updateData = req.body;
    const updateStudent = await NewStudent.findByIdAndUpdate(id, updateData, {
      new: true,
    });
    console.log(updateStudent);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

const deleteStudent = async (req, res) => {
  try {
    const id = req.params.id;
    const deleteStudent = await NewStudent.findByIdAndDelete(id);
    res.status(200).json({ message: "Student deleted successfully" });
  } catch (error) {
    console.error("Error deleting student:", error);
    res.status(500).json({ message: "Server error while deleting student" });
  }
};

// const loginStudent = async (req, res) => {
//   try {
//     const { role, memberid, contact } = req.body;
//     const user = await NewStudent.findOne({ role, memberid, contact });
//     if (user.role === "member") {
//       console.log("user exist");
//     }
//     console.log(user);
//   } catch (error) {
//     res.status(400).send("Invalid creadentials", error);
//   }
// };

const loginStudent = async (req, res) => {
  try {
    const { role, memberid, contact } = req.body;

    // Find student
    const user = await NewStudent.findOne({ role, memberid, contact });

    if (!user) {
      return res.status(404).json({ message: "Student not found" });
    }

    if (user.role !== "member") {
      return res.status(403).json({ message: "Access denied. Not a member." });
    }

    //  Generate JWT token
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.SECRET_KEY || "SECRET_KEY", // use env for safety
      { expiresIn: "1h" }
    );

    // Send both token & user
    return res.status(200).json({
      message: "Login successful",
      token,
      user,
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(400).json({
      message: "Invalid credentials",
      error: error.message,
    });
  }
};

module.exports = {
  registerStudent,
  getStudent,
  updateStudent,
  deleteStudent,
  loginStudent,
};
