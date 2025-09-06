import Swal from "sweetalert2";
import { useState } from "react";
import Footer from "./Footer";
import Nav from "./Nav";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const navigate = useNavigate();

  const [loginValue, setLoginValue] = useState({
    role: "",
    memberid: "",
    contact: "",
  });
  const handleChange = (e) => {
    const targetValue = e.target;
    const name = targetValue.name;
    const value = targetValue.value;
    setLoginValue({
      ...loginValue,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!loginValue.role || !loginValue.memberid || !loginValue.contact) {
      Swal.fire({
        title: "Missing Fields",
        text: "Please fill in all fields.",
        icon: "warning",
      });
      return;
    }

    try {
      const apiUrl =
        loginValue.role === "admin"
          ? "http://localhost:5000/api/adminLogin"
          : "http://localhost:5000/api/login";

      const response = await axios.post(apiUrl, loginValue);

      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("role", loginValue.role);

      if (response.data.token) {
        localStorage.setItem("token", response.data.token);
      }

      if (loginValue.role === "member") {
        navigate("/notice");
      } else {
        navigate("/admin/dashboard");
      }

      console.log("Login successful:", response.data);
    } catch (error) {
      Swal.fire({
        title: "Login Failed",
        text: "Invalid Credentials",
        icon: "error",
        confirmButtonText: "Retry",
      });
    }
  };

  return (
    <>
      <Nav />
      <div className="mt-25">
        <div className="mt-5 bg-gray-200">
          <div className="min-h-screen flex justify-center items-center px-4">
            <div className="w-full max-w-lg bg-white p-6 sm:p-10 rounded-xl shadow-md">
              <h1 className="text-center font-semibold text-2xl sm:text-3xl mb-2">
                Login
              </h1>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="flex flex-col">
                  <label className="font-semibold text-base sm:text-lg mb-1">
                    Role
                  </label>
                  <select
                    name="role"
                    onChange={handleChange}
                    className="px-3 py-2 border border-gray-300 rounded outline-blue-500"
                  >
                    <option value="">Select Your Role</option>
                    <option value="member">Member</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>

                <div className="flex flex-col">
                  <label className="font-semibold text-base sm:text-lg mb-1">
                    Member ID
                  </label>
                  <input
                    onChange={handleChange}
                    type="text"
                    name="memberid"
                    placeholder="Enter your 4 digit member ID"
                    className="px-3 py-2 border border-gray-300 rounded outline-blue-500"
                  />
                </div>

                <div className="flex flex-col">
                  <label className="font-semibold text-base sm:text-lg mb-1">
                    Contact No.
                  </label>
                  <input
                    onChange={handleChange}
                    type="tel"
                    name="contact"
                    placeholder="Enter your contact number"
                    className="px-3 py-2 border border-gray-300 rounded outline-blue-500"
                  />
                </div>

                <button className="bg-blue-600 text-white font-semibold py-2 rounded hover:bg-blue-700 transition-all">
                  Submit
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Login;
