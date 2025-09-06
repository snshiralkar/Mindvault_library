import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    memberid: "",
    contact: "",
    password: "",
    confirmpassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { fullname, email, memberid, contact, password, confirmpassword } =
      formData;
    try {
      const res = await axios.post("http://localhost:5000/api/register", {
        fullname,
        email,
        memberid,
        contact,
        password,
        confirmpassword,
      });
      console.log(res.data.message);
      navigate("/admin/dashboard"); // Navigate on success
    } catch (err) {
      console.log(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white shadow-lg rounded-lg mt-10">
      <h2 className="text-2xl font-bold mb-4 text-center text-blue-600">
        Register
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-medium mb-1">Full Name</label>
          <input
            type="text"
            name="fullname"
            value={formData.fullname}
            placeholder="Enter your fullname (Admin)"
            onChange={handleChange}
            className="w-full border border-gray-300 p-2 rounded focus:outline-blue-500"
          />
        </div>
        <div>
          <label className="block font-medium mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            className="w-full border border-gray-300 p-2 rounded focus:outline-blue-500"
          />
        </div>
        <div>
          <label className="block font-medium mb-1">Contact</label>
          <input
            type="number"
            name="contact"
            value={formData.contact}
            onChange={handleChange}
            placeholder="Enter your password"
            className="w-full border border-gray-300 p-2 rounded focus:outline-blue-500"
          />
        </div>
        <div>
          <label className="block font-medium mb-1">Member ID</label>
          <input
            type="text"
            name="memberid"
            value={formData.memberid}
            onChange={handleChange}
            placeholder="Enter your password"
            className="w-full border border-gray-300 p-2 rounded focus:outline-blue-500"
          />
        </div>
        <div>
          <label className="block font-medium mb-1">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            className="w-full border border-gray-300 p-2 rounded focus:outline-blue-500"
          />
        </div>
        <div>
          <label className="block font-medium mb-1">Confirm Password</label>
          <input
            type="password"
            name="confirmpassword"
            value={formData.confirmpassword}
            onChange={handleChange}
            placeholder="Enter your confirm password"
            className="w-full border border-gray-300 p-2 rounded focus:outline-blue-500"
          />
        </div>
        <button
          value={"Register"}
          type="submit"
          className="w-full bg-blue-600 text-white font-semibold py-2 rounded cursor-pointer hover:bg-blue-700"
        >
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;
