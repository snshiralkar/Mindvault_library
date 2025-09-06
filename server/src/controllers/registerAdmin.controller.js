const RegisterAdmin = require("../models/registerAdmin.model");

const registerAdmin = async (req, res) => {
  const { fullname, email, contact, memberid, password, confirmpassword } =
    req.body;
  const getRegisterAdmin = new RegisterAdmin({
    fullname,
    email,
    memberid,
    contact,
    password,
    confirmpassword,
  });

  await getRegisterAdmin.save();
  console.log("Received:", req.body);
  res.status(200).json({ message: "Admin registered successfully!" });
};

const loginAdmin = async (req, res) => {
  try {
    const { contact, memberid } = req.body;

    // Use findOne to get a single matching student
    const user = await RegisterAdmin.findOne({
      memberid,
      contact,
    });

    if (!user) {
      return res.status(404).json({ message: "Admin not found" });
    }

    if (user.role === "admin") {
      // console.log("User exists:", user.fullname);
      return res.status(200).json({ message: "Login successful", user });
    } else {
      return res.status(403).json({ message: "Access denied. Not an Admin." });
    }
  } catch (error) {
    console.error("Login error:", error);
    return res
      .status(400)
      .json({ message: "Invalid credentials", error: error.message });
  }
};

module.exports = { registerAdmin, loginAdmin };
