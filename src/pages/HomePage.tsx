import React from "react";
import logo from "../assets/final_kaalrav_logo colored-Photoroom.png";

const Home: React.FC = () => {
  return (
    <>
      {/* Hero section with background video */}
      <div className="relative h-screen w-full overflow-hidden">
        {/* Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="hero-video"
        >
          <source src="/videos/homepage_1.mp4" type="video/mp4" />
        </video>

        {/* Dark overlay for readability */}
        <div className="hero-video-overlay" />

        {/* Content on top of video */}
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center">
          <img
            src={logo}
            alt="KAALRAV Logo"
            className="w-1/2 h-auto object-contain drop-shadow-[0_0_50px_rgba(0,0,0,0.8)]"
          />
        </div>
      </div>

      {/* About Section */}
      <section className="px-8 md:px-20 py-16">
        <div className="border border-gray-700 rounded-xl p-8 backdrop-blur-md bg-white/5">
          <div className="flex flex-col md:flex-row gap-10">
            <div className="md:w-1/9 flex justify-center">
              <h3 className="text-3xl font-bold tracking-widest rotate-90deg md:rotate-[-90deg]">
                ABOUT KAALARAV
              </h3>
            </div>

            <div className="md:w-5/6 text-gray-300 text-sm leading-relaxed space-y-4">
              <p>
                <b>Kaalrav</b> is the annual cultural fest of <b>Sikkim Manipal Institute of Technology (SMIT)</b> and one of the most awaited college festivals in Northeast India. A vibrant celebration of creativity and talent, it provides a stage for students to showcase their skills across cultural, artistic, and technical domains.
              </p>
              <p>
                With high-energy events such as dance competitions, solo singing, beatboxing, rapping, battle of bands, street plays, e-sports tournaments, hackathons, and fashion shows, Kaalrav has evolved into a melting pot of art, passion, and youthful spirit.
              </p>
              <p>
                Every edition of Kaalrav is centered around a unique theme that defines the festival's ambiance. In 2024, "Bollywood Extravaganza" celebrated the magic of Indian cinema with electrifying performances by Msonic and Twin Strings.
              </p>
              <p>
                Looking ahead, Kaalrav 2025 embraces the theme "Around the World," promising an immersive experience of global cultures and traditions. Over the years, the festival has hosted some of the biggest names in entertainment, including Ricky Kej (3x Grammy Winner), Twin Strings, Mantra, Euphoria, Naalayak, The Local Train, Ritviz, Julia Bliss, and Shirley Setia, along with comedians like Biswa Kalyan Rath, Rajat Chauhan, and Ashish Solanki.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
