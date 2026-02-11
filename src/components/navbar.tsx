"use client";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import logo from "../assets/final_kaalrav_logo colored.png";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Events", path: "/events" },
  { label: "Sponsors", path: "/sponsors" },
  { label: "Team", path: "/team" },
  { label: "Register", path: "/register" },
];

const Navbar = () => {
  const [compressed, setCompressed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setCompressed(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex justify-center transition-all duration-300">
      
      <div
        className={`
          flex items-center
          justify-between
          px-10
          backdrop-blur-[25px]
          backdrop-saturate-107%
          bg-[rgba(9,10,17,0.63)]
          border border-white/10
          rounded-xl
          shadow-lg
          
          transition-all duration-300 ease-in-out
          
          ${compressed 
            ? "h-14 w-[70%] max-w-5xl mt-3" 
            : "h-20 w-[95%] max-w-7xl mt-6"}
        `}
      >
        {/* LEFT: Logo */}
        <div className="flex items-center">
          <img
            src={logo}
            alt="KAALRAV Logo"
            className={`transition-all duration-300 object-contain ${
              compressed ? "h-8" : "h-12"
            }`}
          />
        </div>

        {/* RIGHT: Nav Links */}
        <ul
          className={`
            flex gap-8 tracking-wide text-white
            transition-all duration-300
            ${compressed ? "text-sm" : "text-base"}
          `}
        >
          {navItems.map(({ label, path }) => (
            <li key={label}>
              <Link
                to={path}
                className="hover:text-yellow-400 transition-colors duration-300"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
