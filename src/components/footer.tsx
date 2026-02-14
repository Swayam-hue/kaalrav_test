import React from "react";
import logo from "../assets/final_kaalrav_logo colored-Photoroom.png";
import smitLogo from "../assets/smitLogo.png";
import bg from "../assets/footer_bg_3.jpeg";
import InstagramIcon from "./ui/instagram-icon";
import FacebookIcon from "./ui/facebook-icon";
import GmailIcon from "./ui/gmail-icon";

const Footer: React.FC = () => {
  return (
    <div className="sticky z-0 bottom-0 left-0 w-full h-52 bg-white flex justify-center items-center">
      <img
        src={bg}
        alt="footer_bg"
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      />
      {/* Top shadow for depth effect */}
      <div className="absolute top-0 left-0 w-full h-2.5 bg-gradient-to-b from-black/80 to-transparent z-10 pointer-events-none" />
      <div className="relative z-20 overflow-hidden w-full h-full flex justify-end px-12 text-right items-start py-12 text-[#ff5941]">
        <div className="flex flex-row space-x-12 sm:space-x-16 md:space-x-24 text-sm sm:text-lg md:text-xl">
          <ul className="space-y-2">
            <li className="text-white mt-4">Follow us</li>
            <li className="inline-flex items-center gap-4">
              <InstagramIcon
                size={24}
                color="#ffffff"
                link="https://www.instagram.com/kaalrav"
              />
              <FacebookIcon
                size={24}
                color="#ffffff"
                link="https://www.facebook.com/SMIT.StudentCouncil.SMIT?rdid=Nf3594Iplr2848Hp&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F17Xn79xxPg%2F#"
              />
              <GmailIcon
                size={24}
                color="#ffffff"
                email="kaalrav2026@gmail.com"
              />
            </li>
          </ul>
        </div>
        <a
          href="https://smu.edu.in/smit/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src={smitLogo}
            alt="SMIT Logo"
            className="absolute top-1/2 right-40 -translate-y-1/2 h-28 sm:h-36 object-contain opacity-90 drop-shadow-[0_0_10px_rgba(0,0,0,0.5)]"
          />
        </a>
        <img
          src={logo}
          alt="KAALRAV Logo"
          className="absolute bottom-[-25px] left-0 translate-y-[10%] sm:h-[300px] h-[100px] object-contain opacity-100 drop-shadow-[0_0_7px_rgba(0,0,0,1.2)]"
        />
      </div>

      {/* Copyright content */}
      <div className="absolute bottom-1 w-full z-30 flex flex-col items-center justify-center pointer-events-auto py-2 bg-transparent gap-1">
        <p className="text-[10px] text-white font-medium tracking-widest uppercase">
          &copy; {new Date().getFullYear()}{" "}
          <a
            href="/team#web-developers"
            className="text-white font-bold hover:text-[#FFD700] transition-colors duration-300"
          >
            Kaalrav Dev Team
          </a>
          .
        </p>
        <p className="text-[10px] text-white font-medium tracking-widest uppercase">
          All rights reserved. <span className="mx-2 text-white/60">|</span>{" "}
          Licensed under{" "}
          <a
            href="/LICENSE"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors duration-300 underline decoration-dotted decoration-white/50 underline-offset-4"
          >
            MIT
          </a>
        </p>
      </div>
    </div>
  );
};

export default Footer;
