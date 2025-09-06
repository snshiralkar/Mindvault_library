import { NavLink, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const Nav = () => {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn") === "true";
    setIsLoggedIn(loggedIn);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
    navigate("/login");
  };

  const menu = [
    { lable: "Home", link: "/" },
    { lable: "About Us", link: "/about" },
    { lable: "Contact", link: "/contact" },
    // Login link only if NOT logged in
    ...(!isLoggedIn ? [{ lable: "Login", link: "/login" }] : []),
    { lable: "Admin", link: "/adminRegister" },
  ];

  return (
    <div className="flex flex-col md:flex-row justify-between items-center md:px-5 py-3 md:h-20 shadow-lg fixed top-0 w-full z-20 bg-white">
      {/* Logo */}
      <div className="flex justify-center items-center">
        <img src="images/logo.png" alt="logo" className="w-22 h-20" />
        <div>
          <h1 className="font-bold text-2xl text-[rgb(113,84,236)]">
            Mindvault library
          </h1>
          <h1 className="text-[rgb(113,84,236)] text-md font-semibold">
            ----Think.Learn.Evolve.-----
          </h1>
        </div>
      </div>

      {/* Menu + Logout */}
      <div className="flex items-center">
        {menu.map((item, index) => (
          <NavLink
            key={index}
            to={item.link}
            className={({ isActive }) =>
              isActive
                ? "text-white rounded-xl font-semibold px-4 py-3 bg-[rgb(67,107,227)] hover:bg-[rgb(67,107,227)] shadow ml-3"
                : "text-gray-600 px-4 py-3 ml-3 font-semibold rounded hover:bg-[rgb(67,107,227)] hover:text-white hover:rounded-xl"
            }
          >
            {item.lable}
          </NavLink>
        ))}

        {isLoggedIn && (
          <button
            onClick={handleLogout}
            className="text-white rounded-xl font-semibold px-4 py-3 bg-red-500 hover:bg-red-600 shadow ml-3"
          >
            Logout
          </button>
        )}
      </div>
    </div>
  );
};

export default Nav;
