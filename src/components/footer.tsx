import React from "react";
import logo from "../assets/final_kaalrav_logo colored-Photoroom.png";
import smitLogo from "../assets/smitLogo.png";
import bg from "../assets/footer_bg_3.jpeg";
import InstagramIcon from "./ui/instagram-icon";
import FacebookIcon from "./ui/facebook-icon";
import GmailIcon from "./ui/gmail-icon";

const Footer: React.FC = () => {
  return (

    <div className="relative w-full bg-white text-white">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={bg}
          alt="footer_bg"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" /> {/* Slight overlay for readability */}
        <div className="absolute top-0 left-0 w-full h-2.5 bg-gradient-to-b from-black/80 to-transparent z-10 pointer-events-none" />
      </div>

      {/* Main Content */}
      <div className="relative z-20 container mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">

        {/* Kaalrav Logo */}
        <div className="flex-shrink-0">
          <img
            src={logo}
            alt="KAALRAV Logo"
            className="h-24 md:h-40 object-contain drop-shadow-[0_0_7px_rgba(0,0,0,1.2)]"
          />
        </div>

        {/* Right Side Group (SMIT + Socials) */}
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16">
          {/* SMIT Logo */}
          <a
            href="https://smu.edu.in/smit/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0"
          >
            <img
              src={smitLogo}
              alt="SMIT Logo"
              className="h-20 md:h-28 object-contain opacity-90 drop-shadow-[0_0_10px_rgba(0,0,0,0.5)] hover:opacity-100 transition-opacity"
            />
          </a>

          {/* Socials */}
          <div className="flex flex-col items-center md:items-end gap-2 text-[#ff5941]">
            <span className="text-white font-semibold tracking-wide">Follow us</span>
            <div className="flex items-center gap-4 mt-2">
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
            </div>
          </div>
        </div>
      </div>

      {/* Copyright content */}
      <div className="relative z-30 w-full flex flex-col items-center justify-center py-4 bg-black/20 backdrop-blur-sm gap-1 border-t border-white/10">
        <p className="text-[10px] text-white/80 font-medium tracking-widest uppercase">
          &copy; {new Date().getFullYear()}{" "}
          <a
            href="/team#web-developers"
            className="text-white font-bold hover:text-[#FFD700] transition-colors duration-300"
          >
            Kaalrav Dev Team
          </a>
          .
        </p>
        <p className="text-[10px] text-white/80 font-medium tracking-widest uppercase">
          All rights reserved. <span className="mx-2 text-white/40">|</span>{" "}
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
