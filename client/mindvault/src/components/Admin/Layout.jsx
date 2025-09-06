import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

const Layout = ({ children }) => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(false);

  const handleProfile = () => {
    setProfile((prev) => !prev);
  };

  const handleLogout = () => {
    localStorage.clear();
    // localStorage.setItem("isLoggedIn", "false");
    navigate("/");
  };

  const menus = [
    { icon: "ri-home-4-line", label: "Dashboard", link: "/admin/dashboard" },
    {
      icon: "ri-group-line",
      label: "Old Students",
      link: "/admin/oldstudents",
    },
    {
      icon: "ri-graduation-cap-fill",
      label: "New Students",
      link: "/admin/newstudents",
    },
    {
      icon: "ri-money-rupee-circle-line",
      label: "Payments",
      link: "/admin/payments",
    },
    {
      icon: "ri-timer-line",
      label: "Waiting List",
      link: "/admin/waitinglist",
    },
    { icon: "ri-sofa-fill", label: "Seats Availability", link: "/admin/seats" },
    {
      icon: "ri-edit-2-line",
      label: "Suggestions",
      link: "/admin/suggestions",
    },
    {
      icon: "ri-message-3-line",
      label: "Complaints",
      link: "/admin/complaints",
    },
    { icon: "ri-star-line", label: "Rating", link: "/admin/rating" },
  ];

  return (
    <div>
      {/* Desktop view */}
      <div className="md:block hidden">
        <aside className="bg-[#10163a] w-2/12 h-screen fixed left-0 p-2 flex flex-col gap-4 shadow-xl">
          <div className="bg-[#272c4a] rounded font-semibold text-slate-300">
            <select name="year" className="w-full p-2">
              <option value="">Select Year</option>
              <option value="2025">2025</option>
              <option value="2024">2024</option>
            </select>
          </div>
          {menus.map((item, index) => (
            <NavLink
              key={index}
              to={item.link}
              className={({ isActive }) =>
                `flex justify-center gap-2 rounded-md py-2 font-semibold text-lg transition-colors duration-200 ${
                  isActive
                    ? "bg-[#5e55c8] text-white"
                    : "bg-white hover:bg-[#5e55c8] hover:text-white"
                }`
              }
            >
              <i className={item.icon}></i>
              <h1>{item.label}</h1>
            </NavLink>
          ))}
        </aside>

        <div className="h-screen ml-57">
          <nav className="shadow-lg bg-gradient-to-r from-[#43CBFF] to-[#9708CC] h-15">
            <div className="flex items-center justify-between mr-5">
              <div className="flex items-center">
                <img src="/images/logo.png" alt="Logo" className="w-20 h-15" />
                <div>
                  <h1 className="font-bold text-2xl text-white">
                    Mindvault Library
                  </h1>
                  <h1 className="text-white text-md font-semibold">
                    ----Think.Learn.Evolve.-----
                  </h1>
                </div>
              </div>
              <div>
                <button onClick={handleProfile}>
                  <img
                    src="/images/avt.avif"
                    alt="Profile"
                    className="w-10 h-10 rounded-full"
                  />
                </button>
              </div>
              {profile && (
                <div className="w-[150px] h-[100px] bg-white shadow-lg rounded-lg p-3 absolute top-15 right-4">
                  <div className="flex flex-col items-center gap-2">
                    <h1 className="text-center font-semibold">Welcome</h1>
                    <button
                      onClick={handleLogout}
                      className="px-3 py-1 bg-blue-500 rounded text-white w-fit"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </nav>
          <div>{children}</div>
        </div>
      </div>

      {/* Mobile view */}
      <div className="md:hidden block">
        <aside className="bg-[#10163a] w-2/12 h-screen fixed left-0 p-2 flex flex-col gap-4 shadow-xl">
          <div className="bg-[#272c4a] rounded font-semibold text-slate-300">
            <select name="year" className="w-full p-2">
              <option value="">Select Year</option>
              <option value="2025">2025</option>
              <option value="2024">2024</option>
            </select>
          </div>
          {menus.map((item, index) => (
            <NavLink
              key={index}
              to={item.link}
              className={({ isActive }) =>
                `flex justify-center gap-2 rounded-md py-2 font-semibold text-lg transition-colors duration-200 ${
                  isActive
                    ? "bg-[#5e55c8] text-white"
                    : "bg-white hover:bg-[#5e55c8] hover:text-white"
                }`
              }
            >
              <i className={item.icon}></i>
            </NavLink>
          ))}
        </aside>

        <div className="h-screen ml-20">
          <nav className="shadow-lg bg-gradient-to-r from-[#43CBFF] to-[#9708CC] h-15">
            <div className="flex items-center justify-between mr-5">
              <div className="flex items-center">
                <img src="/images/logo.png" alt="Logo" className="w-20 h-15" />
                <div>
                  <h1 className="font-bold text-2xl text-white">
                    Mindvault Library
                  </h1>
                  <h1 className="text-white text-md font-semibold">
                    ----Think.Learn.Evolve.-----
                  </h1>
                </div>
              </div>
              <div>
                <img
                  src="/images/avt.avif"
                  alt="Profile"
                  className="w-10 h-10 rounded-full"
                />
              </div>
            </div>
          </nav>
          <div>{children}</div>
        </div>
      </div>
    </div>
  );
};

export default Layout;
