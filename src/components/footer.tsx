import React from "react"
const IK_RANDOM = "https://ik.imagekit.io/aursh/assets/random";
const logo = `${IK_RANDOM}/KAALRAV%20_26_footer.webp`;
const smitLogo = `${IK_RANDOM}/smitLogo.webp`;
const bg = `${IK_RANDOM}/footer_bg_3.webp`;
import InstagramIcon from "./ui/instagram-icon"
import FacebookIcon from "./ui/facebook-icon"
import GmailIcon from "./ui/gmail-icon"


const Footer: React.FC = () => {
  return (
    <div className="sticky z-0 bottom-0 left-0 w-full min-h-[13rem] h-auto lg:h-52 bg-white flex justify-center items-center shadow-[inset_0_10px_40px_rgba(255,255,255,0.1)]">
      <img src={bg} alt="footer_bg" className="absolute top-0 left-0 w-full h-full object-cover z-0" />
      {/* Top shadow for depth effect - removed specific gradient strip, using container shadow instead */}
      <div className="relative z-20 overflow-hidden w-full h-full flex flex-col lg:flex-row justify-center lg:justify-end items-center lg:items-start p-6 lg:px-12 lg:py-12 text-[#ff5941] text-center lg:text-right gap-6 lg:gap-0">
        <div className="flex flex-col lg:flex-row space-y-4 lg:space-y-0 lg:space-x-24 text-sm sm:text-lg lg:text-xl relative z-30">
          <ul className="space-y-2">
            <li className="text-white mt-4 font-semibold tracking-wide">Follow us</li>
            <li className="inline-flex items-center gap-4 justify-center lg:justify-end">
              <InstagramIcon size={24} color="#ffffff" link="https://www.instagram.com/kaalrav" />
              <FacebookIcon size={24} color="#ffffff" link="https://www.facebook.com/SMIT.StudentCouncil.SMIT?rdid=Nf3594Iplr2848Hp&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F17Xn79xxPg%2F#" />
              <GmailIcon size={24} color="#ffffff" email="kaalrav2026@gmail.com" />
            </li>
          </ul>
        </div>
        <a href="https://smu.edu.in/smit/" target="_blank" rel="noopener noreferrer" className="relative lg:absolute lg:top-1/2 lg:right-40 lg:-translate-y-1/2 transform transition-transform hover:scale-105">
          <img
            src={smitLogo}
            alt="SMIT Logo"
            className="h-24 sm:h-36 object-contain opacity-90 drop-shadow-[0_0_10px_rgba(0,0,0,0.5)]"
          />
        </a>
        <div className="relative lg:absolute lg:top-1/2 lg:left-10 lg:-translate-y-1/2 flex flex-col items-center order-first lg:order-last">
          <img
            src={logo}
            alt="KAALRAV Logo"
            className="h-24 sm:h-44 object-contain opacity-100 drop-shadow-[0_0_7px_rgba(0,0,0,1.2)]"
          />
          <span className="text-[#c9a84c] text-[10px] sm:text-xs font-semibold tracking-[0.25em] -mt-6 drop-shadow-[0_0_4px_rgba(0,0,0,0.9)]">2026</span>
        </div>
      </div>

      {/* Copyright content */}
      <div className="absolute bottom-0 w-full z-30 flex flex-col items-center justify-center py-2 gap-1">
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
  )
}

export default Footer
