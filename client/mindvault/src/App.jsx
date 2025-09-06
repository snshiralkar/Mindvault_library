import React from "react";
import "remixicon/fonts/remixicon.css";
import "animate.css";
import Swal from "sweetalert2";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Contact from "./components/Contact";
import AvailableSeats from "./components/AvailableSeats";
import AboutUs from "./components/AboutUs";
import Login from "./components/Login";
import Payments from "./components/Admin/Payments";
import Oldstudents from "./components/Admin/Oldstudents";
import Newstudents from "./components/Admin/Newstudents";
import Layout from "./components/Admin/Layout";
import Error from "./components/Error";
import Dashboard from "./components/Admin/Dashboard";
import Rating from "./components/Admin/Rating";
import Suggestions from "./components/Admin/Suggestions";
import Complaints from "./components/Admin/Complaints";
import Register from "./components/Register";
import Seats from "./components/Admin/Seats";
import WaitingList from "./components/Admin/WaitingList";
import Notice from "./components/Notice";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/availableseats" element={<AvailableSeats />} />
        <Route path="/notice" element={<Notice />} />
        <Route path="/adminRegister" element={<Register />} />
        <Route path="admin/">
          <Route path="payments" element={<Payments />} />
          <Route path="seats" element={<Seats />} />
          <Route path="waitinglist" element={<WaitingList />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="rating" element={<Rating />} />
          <Route path="complaints" element={<Complaints />} />
          <Route path="suggestions" element={<Suggestions />} />
          <Route path="oldstudents" element={<Oldstudents />} />
          <Route path="newstudents" element={<Newstudents />} />
          <Route path="layout" element={<Layout />} />
        </Route>
        <Route path="*" element={<Error />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
