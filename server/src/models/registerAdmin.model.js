const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const registerAdminSchema = new mongoose.Schema({
  fullname: { type: String, required: true },
  email: { type: String, required: true },
  memberid: { type: String, required: true },
  contact: { type: Number, required: true },
  password: { type: String, required: true },
  confirmpassword: { type: String, required: true },
  role: { type: String, default: "admin" },
});

registerAdminSchema.pre("save", async function (next) {
  this.password = await bcrypt.hash(this.password, 10);
  this.confirmpassword = await bcrypt.hash(this.confirmpassword, 10);

  next();
});
const registerAdmin = mongoose.model("RegisterAdmin", registerAdminSchema);
module.exports = registerAdmin;
