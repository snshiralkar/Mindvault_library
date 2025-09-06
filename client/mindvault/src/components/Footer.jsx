import React from "react";
import { NavLink } from "react-router-dom";

const Footer = () => {
  return (
    <div className=" bg-[rgb(26,75,221)] text-white">
      <div className=" bg-[rgb(26,75,221)]  grid md:grid-cols-4 gap-5 p-15">
        <div className="flex flex-col items-start gap-2">
          <h1 className="text-2xl font-semibold ">Mindvault Library</h1>
          <p className="text-md font-semibold">Think.Learn.Evolve</p>
        </div>
        <div className="flex flex-col items-start gap-2">
          <h1 className="text-2xl font-semibold">Quick Links</h1>
          <NavLink to={"/"} className="font-semibold">
            Home
          </NavLink>
          <NavLink to={"/about"} className="font-semibold">
            About
          </NavLink>
          <NavLink to={"/contact"} className="font-semibold">
            Contact
          </NavLink>
        </div>
        <div className="flex flex-col items-start gap-2">
          <h1 className="text-2xl font-semibold">
            Mindvault Library <p>(Branch 1)</p>{" "}
          </h1>
          <p>
            123 Knowledge Lane, Sector 5, Wakad, Pune, Maharashtra – 411057
            <br /> 📞 +91 98765 43210
          </p>
        </div>
        <div className="flex flex-col items-start gap-2">
          <h1 className="text-2xl font-semibold">
            Mindvault Library <p>(Branch 2)</p>
          </h1>
          <p>
            742 Bookworm Blvd, Suite 300, Fiction City, CA 90210, USA
            <br /> 📞 (555) 123-4567
          </p>
        </div>
      </div>
      <h1 className="text-center">
        ©2021 - 2025 Mindvault Library. All rights reserved.
      </h1>
      <p className="text-center">Privacy Policy </p>
      <p className="text-center">Terms and Conditions</p>
    </div>
  );
};

export default Footer;
