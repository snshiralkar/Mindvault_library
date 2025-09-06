const express = require("express");
const AdminRouter = express.Router();

const {
  registerAdmin,
  loginAdmin,
} = require("../controllers/registerAdmin.controller");

AdminRouter.post("/register", registerAdmin);
AdminRouter.post("/adminLogin", loginAdmin);

module.exports = AdminRouter;
