import React from "react";
import logo from "../assets/final_kaalrav_logo colored-Photoroom.png";

const Home: React.FC = () => {
  return (
    <div className="w-full bg-[#0a0a0a] items-center justify-center h-full overflow-auto">
      {/* Main content section 1: Logo - with relative positioning */}
      <div className="relative w-dvw h-dvh z-10 flex justify-center items-center">
        <img
          src={logo}
          alt="KAALRAV Logo"
          className="w-1/2 h-auto object-contain"
        />
      </div>

      {/* Main content section 2: About - with relative positioning */}
      <div className="relative w-dvw h-dvh z-10 flex items-center justify-center px-8 md:px-20 py-16">
        <div className="border border-gray-700 rounded-xl p-8 backdrop-blur-md bg-white/5 w-full max-w-6xl">
          <div className="flex flex-col md:flex-row gap-10">

            <div className="md:w-1/9 flex justify-center">
              <h3 className="text-3xl font-bold tracking-widest rotate-90deg md:rotate-[-90deg]">
                ABOUT KAALARAV
              </h3>
            </div>

            <div className="md:w-5/6 text-gray-300 text-sm leading-relaxed space-y-4">
              <p>
                Kalarav is the annual cultural fest of Sikkim Manipal Institute of Technology (SMIT) and one of the most awaited college festivals in Northeast India.
              </p>
              <p>
                It provides a stage for students to showcase their talent across music, dance, drama, fashion, and arts. The fest brings together creativity, culture, and celebration.
              </p>
              <p>
                Every edition of Kalarav is centered around a unique theme that reflects tradition and modern vibrance. With thrilling performances, celebrity nights, competitions, and exhibitions — it is a grand celebration of youth and culture.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
