import React, { useState } from "react";
import logo from "../assets/final_kaalrav_logo colored-Photoroom.png";
import ScrambleScroll from "@/components/ui/scramble-scroll"
import { ParallaxScroll } from "@/components/ui/parallaxScroll";
import GradientText from "../components/GradientText";
import GradientText2 from "@/components/GradientText2";
import footerBg from "../assets/footer_bg_3.jpeg";
import Card from "@/components/ui/card";
import { Button } from "@/components/ui/stateful_button";

const Home: React.FC = () => {
  const [pixelSize, setPixelSize] = useState(12);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isRevealing, setIsRevealing] = useState(false);
  const revealResolveRef = React.useRef<(() => void) | null>(null);

  const handleReveal = async () => {
    setIsRevealing(true);
    setIsRevealed(true);
    // Wait for card animation to signal completion via ref
    await new Promise<void>((resolve) => {
      revealResolveRef.current = resolve;
    });
    setIsRevealing(false);
  };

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
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
        >
          <source src="/videos/homepage_1.mp4" type="video/mp4" />
        </video>

        {/* Dark overlay for readability */}
        <div className="hero-video-overlay" />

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
        <div className="border border-gray-700 rounded-xl p-8 backdrop-blur-md bg-white/5 overflow-hidden">
          <div className="flex flex-col md:flex-row gap-10">
            <div className="flex items-center justify-center">
              <h3 className="text-3xl font-bold tracking-widest" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
                <GradientText2>ABOUT KAALARAV</GradientText2>
              </h3>
            </div>

            <div className="flex-1 text-gray-300 text-sm leading-relaxed space-y-4 text-justify">
              <p>
                <b style={{ fontSize: "1.1rem", color: "#ec812aff" }}>Kaalrav</b> is the <b style={{ color: "#7859f3ff" }}>annual cultural fest</b> of <b style={{ fontSize: "0.93rem", color: "#ec812aff" }}>Sikkim Manipal Institute of Technology (SMIT)</b> and one of the most awaited college festivals in Northeast India. A vibrant celebration of creativity and talent, it provides a stage for students to showcase their skills across cultural, artistic, and technical domains.
              </p>
              <p>
                With high-energy events such as dance competitions, solo singing, beatboxing, rapping, battle of bands, street plays, e-sports tournaments, hackathons, and fashion shows, Kaalrav has evolved into a melting pot of art, passion, and youthful spirit.
              </p>
              <p>
                Every edition of Kaalrav is centered around a unique theme that defines the festival's ambiance. In 2025, <b style={{ color: "#ec812aff" }}>"Bollywood Extravaganza"</b> celebrated the magic of Indian cinema with electrifying performances by Msonic and Twin Strings.
              </p>
              <p>
                Looking ahead, Kaalrav 2026 will embrace the theme <GradientText>"Echoes of Asia"</GradientText>, promising an immersive celebration of Asian cultures and traditions. Over the years, the festival has hosted some of the biggest names in entertainment, including Ricky Kej (3x Grammy Winner), Twin Strings, Mantra, Euphoria, Naalayak, The Local Train, Ritviz, Julia Bliss, and Shirley Setia, along with comedians like Biswa Kalyan Rath, Rajat Chauhan, and Ashish Solanki.
              </p>
            </div>
          </div>
        </div>
      </section>
      <div className="relative h-screen w-full overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="stats-video"
        >
          <source src="/videos/homepage_vid_2.mp4" type="video/mp4" />
        </video>

        {/* Bottom gradient overlay */}
        <div className="stats-bottom-gradient" />

        {/* Stats content */}
        <div className="stats-content">
          <div className="stats-item">
            <span className="stats-number"><ScrambleScroll text="2500+" scrambleSpeed={150} maxIterations={20} sequential={true} revealDirection="start" useOriginalCharsOnly={false} characters="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+" className="" scrambledClassName="" threshold={1.0} /></span>
            <span className="stats-label">Footfall</span>
          </div>
          <div className="stats-item">
            <span className="stats-number"><ScrambleScroll text="35+" scrambleSpeed={95} maxIterations={15} sequential={true} revealDirection="start" useOriginalCharsOnly={false} characters="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+" className="" scrambledClassName="" threshold={1.0} /></span>
            <span className="stats-label">Events</span>
          </div>
          <div className="stats-item">
            <span className="stats-number"><ScrambleScroll text="1500+" scrambleSpeed={150} maxIterations={20} sequential={true} revealDirection="start" useOriginalCharsOnly={false} characters="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+" className="" scrambledClassName="" threshold={1.0} /></span>
            <span className="stats-label">Colleges</span>
          </div>
        </div>
      </div>


      <div className="flex justify-center items-center pt-20 pb-0">
        <h2 className="text-4xl md:text-6xl font-bold text-white tracking-[0.2em] uppercase drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
          Gallery
        </h2>
      </div>
      <ParallaxScroll images={images} />

      <div className="flex flex-col items-center justify-center pt-10 pb-12">
        <h2 className="text-4xl md:text-6xl font-bold text-white tracking-[0.2em] uppercase drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
          Artist Reveal
        </h2>
      </div>

      <div className="flex flex-col items-center justify-center gap-8 pt-10 pb-8">
        <div className="flex flex-row gap-14">
          <Card
            image={footerBg}
            reveal={isRevealed}
            onRevealComplete={() => {
              if (revealResolveRef.current) revealResolveRef.current();
            }}
          />
          <Card image={footerBg} reveal={isRevealed} />
        </div>
        <div className="cursor-pointer transition-transform hover:scale-105 flex items-center justify-center pt-8">
          <Button onClick={handleReveal} disabled={isRevealed || isRevealing}>
            {isRevealing ? "Revealing..." : isRevealed ? "Revealed" : "Reveal Artist"}
          </Button>
        </div>
      </div>
      {/* Pixelated Image Section */}
      <div
        className="relative w-full h-[50vh] flex items-center justify-center overflow-hidden mt-10 mb-5 cursor-crosshair group"
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width; // 0 to 1
          // React to mouse x position: Left = Clearer (4px), Right = Blocky (30px)
          const newSize = 4 + Math.floor(x * 26);
          setPixelSize(newSize);
        }}
        onMouseLeave={() => setPixelSize(12)}
      >

      </div>
    </>
  );
};

export default Home;
const images = [
  "https://images.unsplash.com/photo-1554080353-a576cf803bda?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3387&q=80",
  "https://images.unsplash.com/photo-1505144808419-1957a94ca61e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3070&q=80",
  "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3540&q=80",
  "https://images.unsplash.com/photo-1554080353-a576cf803bda?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3387&q=80",
  "https://images.unsplash.com/photo-1505144808419-1957a94ca61e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3070&q=80",
  "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3540&q=80",
  "https://images.unsplash.com/photo-1682686581854-5e71f58e7e3f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3540&q=80",
  "https://images.unsplash.com/photo-1510784722466-f2aa9c52fff6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3540&q=80",
  "https://images.unsplash.com/photo-1505765050516-f72dcac9c60e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3540&q=80",
  "https://images.unsplash.com/photo-1439853949127-fa647821eba0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2640&q=80",
  "https://images.unsplash.com/photo-1554080353-a576cf803bda?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3387&q=80",
  "https://images.unsplash.com/photo-1505144808419-1957a94ca61e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3070&q=80",
  "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3540&q=80",
  "https://images.unsplash.com/photo-1554080353-a576cf803bda?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3387&q=80",
  "https://images.unsplash.com/photo-1505144808419-1957a94ca61e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3070&q=80",
  "https://images.unsplash.com/photo-1554080353-a576cf803bda?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3387&q=80",
  "https://images.unsplash.com/photo-1505144808419-1957a94ca61e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3070&q=80",
  "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3540&q=80",
  "https://images.unsplash.com/photo-1554080353-a576cf803bda?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3387&q=80",
  "https://images.unsplash.com/photo-1505144808419-1957a94ca61e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3070&q=80",
  "https://images.unsplash.com/photo-1554080353-a576cf803bda?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3387&q=80",
  "https://images.unsplash.com/photo-1505144808419-1957a94ca61e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3070&q=80",
  "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3540&q=80",
  "https://images.unsplash.com/photo-1554080353-a576cf803bda?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3387&q=80",
  "https://images.unsplash.com/photo-1505144808419-1957a94ca61e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3070&q=80",
];