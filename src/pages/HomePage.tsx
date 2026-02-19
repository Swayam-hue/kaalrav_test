import React, { useState, useRef, useEffect, useCallback, useMemo } from "react";
import { motion } from "motion/react";
import ScrambleScroll from "@/components/ui/scramble-scroll"
import { ParallaxScroll } from "@/components/ui/parallaxScroll";
import GradientText from "../components/GradientText";
import GradientText2 from "@/components/GradientText2";
import Card from "@/components/ui/card";
import { Button } from "@/components/ui/stateful_button";
import AmbientLight from "@/components/AmbientLight";
import CircularGallery from "@/components/ui/circularGallery";
import Countdown from "@/components/Countdown";
import DragElements from "@/components/ui/drag-elements-demo";

const IK = "https://ik.imagekit.io/aursh/assets";
const logo = `${IK}/random/KAALRAV%20_26%20(1).webp`;
const artistReveal = `${IK}/random/artistReveal.webp`;

const images = [
  `${IK}/gallery/177A0796.webp`,
  `${IK}/gallery/IMG_1819.webp`,
  `${IK}/gallery/177A0998.webp`,
  `${IK}/gallery/177A0699.webp`,
  `${IK}/gallery/177A1560.webp`,
  `${IK}/gallery/177A1028.webp`,
  `${IK}/gallery/177A1903.webp`,
  `${IK}/gallery/177A1917.webp`,
  `${IK}/gallery/177A2154.webp`,
  `${IK}/gallery/177A2374.webp`,
  `${IK}/gallery/177A2389.webp`,
  `${IK}/gallery/177A2403.webp`,
];

const randomInt = (min: number, max: number) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

const Home: React.FC = () => {
  // Upstream state for Pixel and Reveal
  // const [pixelSize, setPixelSize] = useState(12); // Unused
  const [isRevealed, setIsRevealed] = useState(false);
  const [isRevealing, setIsRevealing] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const revealResolveRef = React.useRef<(() => void) | null>(null);
  const dragAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Memoize random values for cards to prevent re-renders causing jumps
  const cardsData = useMemo(() => {
    return Array(6).fill(artistReveal).map((image) => ({
      src: image,
      rotation: randomInt(-12, 12),
      widthOffsets: [140, 200], // [mobile, desktop]
      heightOffsets: [200, 300],
    }));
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
            <source src="https://ik.imagekit.io/aursh/homepage_1%20(2).mp4" type="video/mp4" />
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
                Every edition of Kaalrav is centered around a unique theme that defines the festival's ambiance. In 2025, <b style={{ color: "#ec812aff" }}>"Around the World"</b> celebrated the diversity of cultures across the globe with electrifying performances by Varun Jain, Alo The Band and Anurag Halder.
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
          <source src="https://ik.imagekit.io/aursh/assets/videos/homepage_2.mp4?updatedAt=1771493454540" type="video/mp4" />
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
            <span className="stats-number"><ScrambleScroll text="20+" scrambleSpeed={95} maxIterations={15} sequential={true} revealDirection="start" useOriginalCharsOnly={false} characters="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+" className="" scrambledClassName="" threshold={1.0} /></span>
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
      <div ref={dragAreaRef} className="relative isolate w-full min-h-[40vh] md:h-screen overflow-clip flex flex-col md:flex-row items-center justify-center gap-6 md:gap-32 px-4 md:px-20 py-8 pb-12 md:py-0" style={{ clipPath: 'inset(0)' }}>
        {/* Cards */}
        <div className="relative w-[160px] h-[220px] md:w-[220px] md:h-[340px] shrink-0">
          <DragElements dragMomentum={false} dragElastic={0} dragConstraints={dragAreaRef} dragTransition={{ bounceStiffness: 0, bounceDamping: 0 }} className="w-full h-full relative z-10">
            {cardsData.map((card, index) => {
              const width = isMobile ? card.widthOffsets[0] : card.widthOffsets[1];
              const height = isMobile ? card.heightOffsets[0] : card.heightOffsets[1];

              // Control padding inside the card
              const padding = isMobile ? 6 : 10;
              const bottomPadding = isMobile ? 12 : 20;

              return (
                <div
                  key={index}
                  className="flex items-start justify-center bg-white shadow-2xl absolute"
                  style={{
                    transform: `rotate(${card.rotation}deg)`,
                    width: `${width}px`,
                    height: `${height}px`,
                    padding: `${padding}px`,
                    paddingBottom: `${bottomPadding}px`,
                    left: "0px",
                    top: "0px",
                  }}
                >
                  <div className="relative overflow-hidden w-full h-full">
                    <img
                      src={card.src}
                      alt={`Memory ${index + 1}`}
                      className="object-cover w-full h-full pointer-events-none select-none"
                      draggable={false}
                    />
                  </div>
                </div>
              );
            })}
          </DragElements>
        </div>

        {/* Guide text */}
        <div className="pointer-events-none select-none">
          <h2 className="text-lg md:text-5xl font-bold text-white/20 text-center md:text-right uppercase tracking-[0.15em] md:tracking-[0.2em] leading-relaxed">
            Move the cards <br />
            <span className="text-white/40">to reveal</span> <br />
            the <GradientText>artist</GradientText>
          </h2>
        </div>
      </div>
    </>
  );
};

export default Home;