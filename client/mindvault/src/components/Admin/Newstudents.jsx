import "animate.css";
import { useState, useEffect } from "react";
import Layout from "./Layout";
import axios from "axios";

const Newstudents = () => {
  useEffect(() => {
    getStudent();
  }, []);
  const model = {
    fullname: "",
    email: "",
    contact: "",
    dob: "",
    doj: "",
    address: "",
    gender: "",
    stream: "",
    branch: "",
    memberid: "",
    seatno: "",
  };
  const [editIndex, setEditIndex] = useState(null);
  const [show, setShow] = useState(false);
  const [animation, setAnimation] = useState("animate__fadeInRight");
  const [input, setInput] = useState(model);
  const [list, setList] = useState([]);

  const handleShow = () => {
    setShow(true);
    setAnimation("animate__fadeInRight");
  };
  const handleHide = () => {
    setAnimation("animate__fadeOutRight");
    setEditIndex(null);
    setInput(model);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInput((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:5000/api/newStudent",
        input
      );
      console.log("response send successfully", response.data);

      setList([...list, input]);
      setInput(model); // reset form
      setAnimation("animate__fadeOutRight");
    } catch (error) {
      console.error("Error submitting form", error);
    }
  };

  const getStudent = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/newStudent");
      setList(response.data);
    } catch (error) {
      console.log("failed to fetch data ", error);
    }
  };

  const handleEdit = (index) => {
    setAnimation("animate__fadeInRight");
    setShow(true);
    setInput(list[index]);
    setEditIndex(index);
  };

  const saveStudent = async (e) => {
    e.preventDefault();
    if (!input._id) {
      console.error("Missing student ID. Cannot update.");
      return;
    }
    try {
      const response = await axios.patch(
        `http://localhost:5000/api/newStudent/${input._id}`,
        input
      );
      console.log(input._id);
      console.log("this is resoinse", response.data);
      const backup = [...list];
      backup[editIndex] = response.data;
      setList(backup);

      setInput(model);
      setEditIndex(null);
      setAnimation("animate__fadeOutRight");

      console.log("save student fuction");

      console.log("data updateed");
    } catch (error) {
      console.error("Error updating student", error);
    }
  };

  const handleDelete = async (id, index) => {
    const backupData = [...list];
    backupData.splice(index, 1);
    try {
      await axios.delete(`http://localhost:5000/api/newStudent/${id}`);
      setList(backupData);

      console.log(backupData);
      console.log("student deleted succussfully");
    } catch (error) {
      console.log("student delete failed", error);
    }
  };

  return (
    <div>
      <Layout>
        {/* Top bar */}
        <div className="w-full md:h-12 bg-gray-100 shadow-lg my-2 flex md:flex-row flex-col justify-end items-center gap-3 px-4">
          <input
            type="text"
            className="border border-slate-400 px-3 py-2 rounded-lg"
            placeholder="Search Student"
          />
          <button
            onClick={handleShow}
            className="bg-purple-500 px-3 py-2 rounded-lg text-white font-semibold hover:bg-purple-600 cursor-pointer"
          >
            <i className="ri-user-add-line mr-2"></i>
            Add New Student
          </button>
          <button
            onClick={getStudent}
            className="bg-cyan-500 px-3 py-2 rounded-lg text-white font-semibold hover:bg-cyan-600 cursor-pointer"
          >
            <i className="ri-user-add-line mr-2"></i>
            Get Student
          </button>
        </div>

        {/* Add New Student Form */}
        {show && (
          <div
            className={`w-6/12 p-5 shadow-xl border bg-amber-100 absolute top-[120px] right-[2px] rounded-lg animate__animated ${animation}`}
            onAnimationEnd={() => {
              if (animation === "animate__fadeOutRight") {
                setShow(false);
              }
            }}
          >
            <div className="relative">
              <h1 className="font-semibold text-xl">New Student</h1>
              <button
                onClick={handleHide}
                className="w-5 h-5 text-lg absolute top-0 right-0 cursor-pointer"
              >
                <i className="ri-close-circle-line "></i>
              </button>
            </div>
            <form onSubmit={editIndex === null ? handleSubmit : saveStudent}>
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="flex flex-col">
                  <label className="font-semibold">Fullname</label>
                  <input
                    type="text"
                    name="fullname"
                    value={input.fullname}
                    onChange={handleChange}
                    className="border border-slate-500 rounded p-1"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="font-semibold">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={input.email}
                    onChange={handleChange}
                    className="border border-slate-500 rounded p-1"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="font-semibold">Contact No.</label>
                  <input
                    type="number"
                    name="contact"
                    value={input.contact}
                    onChange={handleChange}
                    className="border border-slate-500 rounded p-1"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="font-semibold">Stream</label>
                  <input
                    type="text"
                    name="stream"
                    value={input.stream}
                    onChange={handleChange}
                    className="border border-slate-500 rounded p-1"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="font-semibold">DOB</label>
                  <input
                    type="date"
                    name="dob"
                    value={input.dob ? input.dob.substring(0, 10) : ""}
                    onChange={handleChange}
                    className="border border-slate-500 rounded p-1"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="font-semibold">Address</label>
                  <input
                    type="text"
                    name="address"
                    value={input.address}
                    onChange={handleChange}
                    className="border border-slate-500 rounded p-1"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="font-semibold">Date of Joining</label>
                  <input
                    type="date"
                    name="doj"
                    value={input.doj ? input.doj.substring(0, 10) : ""}
                    onChange={handleChange}
                    className="border border-slate-500 rounded p-1"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="font-semibold">Branch</label>
                  <input
                    type="text"
                    name="branch"
                    value={input.branch}
                    onChange={handleChange}
                    className="border border-slate-500 rounded p-1"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="font-semibold">Member ID</label>
                  <input
                    type="text"
                    name="memberid"
                    value={input.memberid}
                    onChange={handleChange}
                    className="border border-slate-500 rounded p-1"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="font-semibold">Seat No.</label>
                  <input
                    type="number"
                    name="seatno"
                    value={input.seatno}
                    onChange={handleChange}
                    className="border border-slate-500 rounded py-1"
                  />
                </div>
                <div></div>
                <div className="flex flex-col ">
                  <label className="font-semibold mb-2">Gender</label>
                  <div className="flex gap-4">
                    {["male", "female", "other"].map((g) => (
                      <label key={g} className="flex items-center gap-1">
                        <input
                          type="radio"
                          name="gender"
                          value={g}
                          checked={input.gender === g}
                          onChange={handleChange}
                        />
                        <span className="capitalize">{g}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
              {editIndex === null ? (
                <button
                  type="submit"
                  className="mt-4 border px-10 py-2  font-semibold bg-blue-600 text-white rounded-lg cursor-pointer "
                >
                  Submit
                </button>
              ) : (
                <button
                  type="submit"
                  className="mt-4 border px-10 py-2 font-semibold bg-purple-600 text-white rounded-lg cursor-pointer"
                >
                  Save
                </button>
              )}
            </form>
          </div>
        )}

        {/* Student List Table */}
        <div className="overflow-x-auto mt-8">
          <table className="min-w-full border-collapse">
            <thead className="bg-amber-500">
              <tr className="text-left text-white text-sm md:text-base">
                <th className="p-2 whitespace-nowrap">S/No.</th>
                <th className="p-2 whitespace-nowrap">Fullname</th>
                <th className="p-2 whitespace-nowrap">Email</th>
                <th className="p-2 whitespace-nowrap">Contact No.</th>
                <th className="p-2 whitespace-nowrap">Stream</th>
                <th className="p-2 whitespace-nowrap">Gender</th>
                <th className="p-2 whitespace-nowrap">Branch</th>
                <th className="p-2 whitespace-nowrap">Member ID</th>
                <th className="p-2 whitespace-nowrap">Seat No.</th>
                <th className="p-2 whitespace-nowrap">Action</th>
              </tr>
            </thead>
            <tbody>
              {list.map((item, index) => (
                <tr
                  key={index}
                  className="text-slate-700 font-medium text-sm md:text-base"
                >
                  <td className="p-2 whitespace-nowrap">{index + 1}</td>
                  <td className="p-2 whitespace-nowrap">{item.fullname}</td>
                  <td className="p-2 whitespace-nowrap">{item.email}</td>
                  <td className="p-2 whitespace-nowrap">{item.contact}</td>
                  <td className="p-2 whitespace-nowrap">{item.stream}</td>
                  <td className="p-2 whitespace-nowrap">{item.gender}</td>
                  <td className="p-2 whitespace-nowrap">{item.branch}</td>
                  <td className="p-2 whitespace-nowrap">{item.memberid}</td>
                  <td className="p-2 whitespace-nowrap">{item.seatno}</td>
                  <td className="p-2 whitespace-nowrap">
                    <div className="flex gap-2 justify-start">
                      <button
                        onClick={() => handleEdit(index)}
                        className="w-8 h-8 bg-green-500 rounded-full text-white flex items-center justify-center"
                      >
                        <i className="ri-file-edit-line"></i>
                      </button>
                      <button
                        onClick={() => handleDelete(item._id, index)}
                        className="w-8 h-8 bg-red-500 rounded-full text-white flex items-center justify-center"
                      >
                        <i className="ri-delete-bin-5-line"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Layout>
    </div>
  );
};

export default Newstudents;
