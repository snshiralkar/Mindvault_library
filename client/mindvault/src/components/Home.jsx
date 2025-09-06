import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import Nav from "./Nav";
import Footer from "./Footer";
import axios from "axios";

const Home = () => {
  const [waitingList, setWaitingList] = useState(false);
  const [animation, setAnimation] = useState(" animate__fadeIn");
  const [waitingStudent, setWaitingStudent] = useState("");
  const handleClick = () => {
    setWaitingList(true);
    setAnimation("animate__fadeIn");
  };
  const handleClose = () => {
    setTimeout(() => setWaitingList(false), 500);
    setAnimation("animate__fadeOut");
  };

  const menu = [
    {
      img: "images/locker.png",
      label: " Compartment With LOCKER Facility",
      info: "Individual study spaces designed for focus and privacy.",
    },
    {
      img: "images/peace.png",
      label: " Peaceful Ambience",
      info: "Quiet and serene environment for uninterrupted studying.",
    },
    {
      img: "images/wifi.png",
      label: " Free Wi-Fi",
      info: "High-speed internet access for research and study needs",
    },
    {
      img: "images/charging.png",
      label: "Independent Charging Socket",
      info: "Convenient power outlets for your electronic devices.",
    },
    {
      img: "images/newspaper.png",
      label: " News Paper",
      info: "Access to newspapers for staying updated with current affairs.",
    },
    {
      img: "images/seat.png",
      label: " Reserve Seat (On Demand)",
      info: "Option to reserve a seat for guaranteed availability.",
    },
    {
      img: "images/water.png",
      label: " Filter Water",
      info: "Complimentary filtered water for hydration needs.",
    },
    {
      img: "images/24-7.png",
      label: "24x7 Open",
      info: "Round-the-clock access for flexible study hours.",
    },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setWaitingStudent((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/api/waitingStudent",
        waitingStudent
      );
      console.log(response.data);
      setTimeout(() => setWaitingList(false), 500);
      setAnimation("animate__fadeOut");
      console.log(waitingStudent);
      console.log("submitted");
    } catch (error) {
      console.error("Error submitting form", error);
    }
  };

  return (
    <div>
      <Nav />
      <div className="mt-25 md:grid grid-cols-2 p-5">
        <div className="flex flex-col gap-7 p-6">
          <h1 className="text-7xl font-bold text-[rgb(28,60,135)]">
            Welcome to Mindvault Library
          </h1>
          <p className="text-xl">Never Stop Reading!!</p>
          <p className="text-xl">
            A place where you can read, learn, and grow. Join our waiting list
            to get notified when we open our doors. Or contact us for more
            information.
          </p>
          <div className="flex flex-col lg:flex-row gap-5 px-5 py-3 ">
            <button
              onClick={handleClick}
              className="px-5 py-3 bg-green-700 font-semibold text-white rounded-xl hover:cursor-pointer"
            >
              JOIN WAITING LIST
            </button>
            <NavLink
              to={"/availableseats"}
              className="px-5 py-3 bg-blue-600 font-semibold text-white text-center rounded-xl hover:cursor-pointer"
            >
              CHECK SEAT AVAILABILITY
            </NavLink>
          </div>
        </div>
        <div>
          <img src="images/hero.jpg" />
        </div>
      </div>
      {/* waiting list */}
      {waitingList && (
        <div
          className={`w-full h-screen fixed top-18  bg-blue-500/25 animate__animated ${animation} animate-faster `}
        >
          <div className="w-full h-screen flex justify-center items-center">
            <div className="border w-9/12 md:w-4/12 bg-white p-6 rounded-xl relative -mt-15">
              <h1 className="text-center font-semibold text-2xl">
                Join Waiting List
              </h1>
              <button
                onClick={handleClose}
                className="absolute top-3 right-5 cursor-pointer"
              >
                <i className="ri-close-circle-line text-blue-600 text-xl "></i>
              </button>
              <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
                <div className="flex flex-col">
                  <label className="text-lg font-semibold">Branch</label>
                  <select
                    required
                    onChange={handleChange}
                    name="branch"
                    className="px-2 py-1.5 outline-blue-500 border border-gray-400 rounded"
                  >
                    <option value="select-branch">Select Branch</option>
                    <option value="Aasra Colony">Asra colony</option>
                    <option value="Nandipeth">Nandipeth</option>
                    <option value="Yatra Chauk">Yatra Chauk</option>
                    <option value="Sainik-Colony">Sainik Colony </option>
                  </select>
                </div>
                <div className="flex flex-col">
                  <label className="font-semibold text-lg">Fullname</label>
                  <input
                    required
                    onChange={handleChange}
                    type="text"
                    name="fullname"
                    className="px-2 py-1 outline-blue-500 border border-gray-400 rounded"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="font-semibold text-lg">Email</label>
                  <input
                    required
                    onChange={handleChange}
                    type="email"
                    name="email"
                    className="px-2 py-1 outline-blue-500 border border-gray-400 rounded"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="font-semibold text-lg">Contact No.</label>
                  <input
                    required
                    onChange={handleChange}
                    type="number"
                    name="contact"
                    className="px-2 py-1 outline-blue-500 border border-gray-400 rounded"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="font-semibold text-lg">
                    Date of Joining
                  </label>
                  <input
                    required
                    onChange={handleChange}
                    type="date"
                    name="doj"
                    className="px-2 py-1 outline-blue-500 border border-gray-400 rounded"
                  />
                </div>
                <button className="bg-blue-600 text-white font-semibold py-2 rounded mt-3 cursor-pointer">
                  Submit
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
      {/* library features */}
      <div className="bg-gray-100 p-1 px-5">
        <h1 className="text-center text-4xl font-bold text-[rgb(44,61,116)] my-10">
          Mindvault Library Features
        </h1>
        <div className="grid lg:grid-cols-4 md:grid-cols-3 ">
          {menu.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center gap-2 p-5 md:w-[300px] text-center bg-white rounded-xl shadow-xl m-7 transform transition-transform hover:scale-105"
            >
              <img src={item.img} className="w-[90px] h-[90px]" />
              <h1 className="text-2xl text-[rgb(34,70,173)] font-semibold">
                {item.label}
              </h1>
              <p className="text-slate-600 text-lg">{item.info}</p>
            </div>
          ))}
        </div>
      </div>
      {/* photos of library */}
      <div className="p-5">
        <h1 className="text-center text-3xl font-bold text-[rgb(44,61,116)] my-5">
          Inside Mindvault Library
        </h1>
        <div className="grid grid-cols-1  sm:grid-cols-2 md:grid-cols-3 gap-5 my-10">
          <img
            src="images/mv1.jpg"
            className="sm:w-[400px] sm:h-[300px] object-cover"
          />
          <img
            src="images/mv2.jpg"
            className="sm:w-[400px] sm:h-[300px] object-cover"
          />
          <img
            src="images/mv3.jpg"
            className="sm:w-[400px] sm:h-[300px] object-cover"
          />
          <img
            src="images/mv4.jpg"
            className="sm:w-[400px] sm:h-[300px] object-cover"
          />
          <img
            src="images/mv5.jpg"
            className="sm:w-[400px] sm:h-[300px] object-cover"
          />
          <img
            src="images/mv6.jpg"
            className="sm:w-[400px] sm:h-[300px] object-cover"
          />
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Home;
