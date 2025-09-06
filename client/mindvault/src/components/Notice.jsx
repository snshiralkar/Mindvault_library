import { useEffect, useState } from "react";
import Nav from "./Nav";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

const Notice = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  useEffect(() => {
    if (!token) {
       navigate("/login");
    }
  }, []);

  const model = {
    name: "",
    memberid: "",
    seatno: "",
    message: "",
  };
  const [form, setForm] = useState(model);
  const [complaint, setComplaint] = useState(model);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    Swal.fire({
      title: "Suggestion Saved",
      text: `Thanks for your suggestion, ${form.name}!`,
      icon: "success",
      // confirmButtonText: "Retry",
    });

    setForm(model);
  };

  const changeComplaint = (e) => {
    const { name, value } = e.target;
    setComplaint({ ...complaint, [name]: value });
  };
  const handleComplaint = (e) => {
    e.preventDefault();
    Swal.fire({
      title: "Complaint register",
      icon: "success",
    });

    setComplaint(model);
  };
  return (
    <div>
      <Nav />
      <div className="mt-25">
        <div className="bg-slate-100 h-[200px] p-4">
          <h1 className="font-semibold text-lg text-slate-700">
            📢 Final year exam schedule is released! Check the portal for
            details.
          </h1>
        </div>
        <div className=" grid md:grid-cols-2 gap-10 p-4">
          <div className="p-4 shadow-2xl">
            <h2 className="text-3xl font-bold text-green-700 mb-4 text-center">
              Suggestion Form
            </h2>
            <form onSubmit={handleSubmit} className="max-w-xl grid gap-4 ml-5">
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your Name"
                className="p-3 border rounded"
                required
              />
              <input
                type="text"
                name="memberid"
                value={form.memberid}
                onChange={handleChange}
                placeholder="Your MemberId"
                className="p-3 border rounded"
                required
              />
              <input
                type="number"
                name="seatno"
                value={form.seatno}
                onChange={handleChange}
                placeholder="Your Seat No."
                className="p-3 border rounded"
                required
              />
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Your suggestion..."
                className="p-3 border rounded h-32"
                required
              />
              <button
                type="submit"
                className="bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700"
              >
                Submit Suggestion
              </button>
            </form>
          </div>
          <div className=" shadow-2xl p-4">
            <h2 className="text-3xl font-bold text-red-700 mb-4 text-center">
              Complaint Form
            </h2>
            <form
              onSubmit={handleComplaint}
              className="max-w-xl grid gap-4 ml-5"
            >
              <input
                type="text"
                name="name"
                value={complaint.name}
                onChange={changeComplaint}
                placeholder="Your Name"
                className="p-3 border rounded"
                required
              />
              <input
                type="text"
                name="memberid"
                value={complaint.memberid}
                onChange={changeComplaint}
                placeholder="Your MemberId"
                className="p-3 border rounded"
                required
              />
              <input
                type="number"
                name="seatno"
                value={complaint.seatno}
                onChange={changeComplaint}
                placeholder="Your Seat No."
                className="p-3 border rounded"
                required
              />
              <textarea
                name="message"
                value={complaint.message}
                onChange={changeComplaint}
                placeholder="Your suggestion..."
                className="p-3 border rounded h-32"
                required
              />
              <button
                type="submit"
                className="bg-red-600 text-white py-2 px-4 rounded hover:bg-red-700"
              >
                Submit Complaint
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Notice;
