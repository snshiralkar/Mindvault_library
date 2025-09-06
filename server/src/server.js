const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

app.use(express.urlencoded({ extended: false }));

// MongoDB Connection
require("./db/conn");

const NewStudentRouter = require("./routers/newStudent.router");
const AdminRouter = require("./routers/registerAdmin.router");
const WaitingStudentRouter = require("./routers/waitingStudent.router");

app.use("/api", NewStudentRouter);
app.use("/api", AdminRouter);
app.use("/api", WaitingStudentRouter);
// Start server
app.listen(PORT, () => {
  console.log(` Server running on http://localhost:${PORT}`);
});
