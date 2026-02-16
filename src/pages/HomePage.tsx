import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion } from "motion/react";
import logo from "../assets/KAALRAV ‘26 (1).png";
import ScrambleScroll from "@/components/ui/scramble-scroll"
import { ParallaxScroll } from "@/components/ui/parallaxScroll";
import GradientText from "../components/GradientText";
import GradientText2 from "@/components/GradientText2";
import footerBg from "../assets/footer_bg_3.jpeg";
import Card from "@/components/ui/card";
import { Button } from "@/components/ui/stateful_button";
import AmbientLight from "@/components/AmbientLight";
import CircularGallery from "@/components/ui/circularGallery";
import Countdown from "@/components/Countdown";

import artistReveal from '../assets/artist_reveal.png';
import img1 from '../assets/gallery/177A0796.JPG';
import img2 from '../assets/gallery/IMG_1819.JPG';
import img3 from '../assets/gallery/177A0699.JPG';
import img5 from '../assets/gallery/177A0998.JPG';
import img6 from '../assets/gallery/177A1028.JPG';
import img7 from '../assets/gallery/177A1560.JPG';
import img8 from '../assets/gallery/177A1903.JPG';
import img9 from '../assets/gallery/177A1917.JPG';
import img10 from '../assets/gallery/177A2154.JPG';
import img11 from '../assets/gallery/177A2374.JPG';
import img12 from '../assets/gallery/177A2389.JPG';
import img13 from '../assets/gallery/177A2403.JPG';

const images = [
  img1,
  img2,
  img5,
  img3,
  img7,
  img6,
  img8,
  img9,
  img10,
  img11,
  img12,
  img13,
];

const Home: React.FC = () => {
  // Upstream state for Pixel and Reveal
  // const [pixelSize, setPixelSize] = useState(12); // Unused
  const [isRevealed, setIsRevealed] = useState(false);
  const [isRevealing, setIsRevealing] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const revealResolveRef = React.useRef<(() => void) | null>(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // User refs for Video and Parallax
  const heroVideoRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const countdownRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const heroVideoElRef = useRef<HTMLVideoElement>(null);
  const statsVideoElRef = useRef<HTMLVideoElement>(null);
  const rafId = useRef<number>(0);

  // Upstream Reveal Handler
  const handleReveal = async () => {
    setIsRevealing(true);
    setIsRevealed(true);
    // Wait for card animation to signal completion via ref
    await new Promise<void>((resolve) => {
      revealResolveRef.current = resolve;
    });
    setIsRevealing(false);
  };

  // User Parallax Handler
  const handleParallax = useCallback(() => {
    const scrollY = window.scrollY;

    // Hero video moves slower than scroll (sticky/lagging feel)
    if (heroVideoRef.current) {
      heroVideoRef.current.style.transform = `translateY(${scrollY * 0.55}px)`;
    }
    // Hero logo/content moves even slower for depth
    if (heroContentRef.current) {
      heroContentRef.current.style.transform = `translateY(${scrollY * 0.35}px)`;
    }
    // Countdown fades out on scroll
    if (countdownRef.current) {
      const opacity = Math.max(0, 1 - scrollY / 300);
      countdownRef.current.style.opacity = opacity.toString();
      countdownRef.current.style.transform = `translateY(${scrollY * 0.2}px)`; // slight parallax for countdown too
    }
    // About section rises up slightly as you scroll to it
    if (aboutRef.current) {
      const aboutTop = aboutRef.current.offsetTop;
      const offset = (scrollY - aboutTop + window.innerHeight) * 0.04;
      aboutRef.current.style.transform = `translateY(${Math.max(-50, Math.min(0, -offset + 50))}px)`;
    }
  }, []);

  useEffect(() => {
    const onScroll = () => {
      cancelAnimationFrame(rafId.current);
      rafId.current = requestAnimationFrame(handleParallax);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    handleParallax();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafId.current);
    };
  }, [handleParallax]);

  return (
    <>
      {/* Hero section with background video */}
      <div className="relative h-screen w-full overflow-hidden">
        {/* Background Video */}
        <div ref={heroVideoRef} className="absolute inset-0 will-change-transform">
          <video
            ref={heroVideoElRef}
            autoPlay
            loop
            muted
            playsInline
            className="hero-video"
          >
            <source src="/videos/homepage_1.mp4" type="video/mp4" />
          </video>
        </div>

        {/* Ambient light glow from video edges */}
        <AmbientLight videoRef={heroVideoElRef} intensity={0.55} blurRadius={70} />

        {/* Dark overlay for readability */}
        <div className="hero-video-overlay" />

        {/* Bottom gradient fade for seamless transition */}
        <div className="hero-bottom-fade" />

        {/* Content on top of video */}
        <div ref={heroContentRef} className="absolute inset-0 z-10 flex flex-col items-center justify-center will-change-transform">
          <img
            src={logo}
            alt="KAALRAV Logo"
            className="w-[85%] sm:w-3/4 md:w-2/3 lg:w-1/2 h-auto object-contain drop-shadow-[0_0_50px_rgba(0,0,0,0.8)]"
          />
          <div ref={countdownRef} className="will-change-opacity transition-opacity duration-100 ease-out">
            <Countdown />
          </div>
        </div>
      </div>

      {/* About Section */}
      <section ref={aboutRef} className="relative px-6 md:px-12 lg:px-20 py-10 lg:py-16 will-change-transform">
        {/* Top gradient fade for seamless transition from hero */}
        <div className="section-top-fade" />
        <div className="border border-gray-700 rounded-xl p-8 backdrop-blur-md bg-white/5 overflow-hidden">
          <div className="flex flex-col lg:flex-row gap-10">
            <div className="flex items-center justify-center">
              <h3 className="text-3xl font-bold tracking-widest mt-2 lg:mt-[-1] lg:[writing-mode:vertical-rl] lg:rotate-180">
                <GradientText2>ABOUT KAALRAV</GradientText2>
              </h3>
            </div>

            {/* Right Column: Description */}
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
        {/* Bottom gradient fade for seamless transition to stats */}
        <div className="section-bottom-fade" />
      </section>
      <div className="relative h-screen w-full overflow-hidden">
        {/* Top gradient fade for seamless transition from about */}
        <div className="stats-top-gradient" />
        <video
          ref={statsVideoElRef}
          autoPlay
          loop
          muted
          playsInline
          className="stats-video"
        >
          <source src="/videos/homepage_vid_2.mp4" type="video/mp4" />
        </video>

        {/* Ambient light glow from video edges */}
        <AmbientLight videoRef={statsVideoElRef} intensity={0.5} blurRadius={80} />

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

      {/* Gallery Section with User's fade preference */}
      <div className="relative">
        {/* <div className="section-top-fade" /> */}
        <div className="flex justify-center items-center pt-20 pb-0 px-4 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white tracking-widest md:tracking-[0.2em] uppercase drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
            Gallery
          </h2>
        </div>
        {isMobile ? (
          <div style={{ height: '600px', width: '100%', position: 'relative' }}>
            <CircularGallery
              items={images.map((img) => ({ image: img, text: "" }))}
              bend={1}
              textColor="#ffffff"
              borderRadius={0.05}
            />
          </div>
        ) : (
          <ParallaxScroll images={images} />
        )}
      </div>

      {/* Artist Reveal Section (From Upstream) */}
      <div className="flex flex-col items-center justify-center pt-10 pb-12 px-4 text-center">
        <motion.h2
          animate={{
            backgroundPosition: ["200% center", "-200% center"],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            backgroundImage: "linear-gradient(90deg, #FFFFFF 0%, #fecaca 40%, #ffdde1 60%, #FFFFFF 100%)",
            backgroundSize: "200% auto",
            color: "transparent",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
          }}
          className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-widest md:tracking-[0.2em] uppercase"
        >
          Artist Reveal
        </motion.h2>
      </div>

      <div className="flex flex-col items-center justify-center gap-8 pt-10 pb-12 relative overflow-hidden">
        <img
          src="/images/HeroImageBottom.png"
          alt="Decorative Element"
          className="absolute left-0 top-1/2 -translate-y-1/2 w-[300px] md:w-[500px] -translate-x-[50%] opacity-80 pointer-events-none z-0"
          style={{ filter: "drop-shadow(0 0 20px rgba(34, 211, 238, 0.4))" }}
        />
        <img
          src="/images/HeroImageTop.png"
          alt="Decorative Element Top"
          className="absolute right-0 top-0 -translate-y-[40%] w-[200px] md:w-[300px] translate-x-[30%] opacity-80 pointer-events-none z-0"
          style={{ filter: "drop-shadow(0 0 20px rgba(251, 113, 133, 0.4))" }}
        />
        <div className="flex flex-col lg:flex-row gap-8 md:gap-14 relative z-10">
          <Card
            image={artistReveal}
            reveal={isRevealed}
            onRevealComplete={() => {
              if (revealResolveRef.current) revealResolveRef.current();
            }}
            imageScale={1}
          />
          <div
            onMouseEnter={() => {
              console.log("momos");
              console.log("momos");
            }}
          >
            <Card image={footerBg} reveal={isRevealed} />
          </div>
        </div>
        <div className="cursor-pointer transition-transform hover:scale-105 flex items-center justify-center pt-8 relative z-10">
          <Button onClick={handleReveal} disabled={isRevealed || isRevealing}>
            {isRevealing ? "Revealing..." : isRevealed ? "Revealed" : "Reveal Artist"}
          </Button>
        </div>
      </div>

      {/* Pixelated Image Section (From Upstream) */}
      <div
        className="relative w-full h-[15vh] flex items-center justify-center overflow-hidden mt-2 mb-2 cursor-crosshair group"
      >
        {/* Intentionally empty for pixel effect or missing image? Upstream had this empty div structure in conflict. 
            Checking upstream code in conflict: yes, it was empty div with handlers. 
            Probably relies on CSS or background? Or maybe incomplete in upstream. 
            Retaining strictly what was in upstream conflict block. */}
      </div>

    </>
  );
};

export default Home;