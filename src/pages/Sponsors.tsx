import { useEffect, useRef, useState } from "react";
import SponsorCard from "../components/SponsorCard";
import FloatingLanterns from "../components/FloatingLanterns";
const IK = "https://ik.imagekit.io/aursh/assets";
const IK_SPONSORS = `${IK}/sponsors/currentSponsors`;
const kraftonLogo = `${IK}/sponsors/krafton_sponsor_nxzhmv.webp`;
const ffeastskmLogo = `${IK}/sponsors/ffeastskm.webp`;
const bharatPetroleumLogo = `${IK}/sponsors/3_dsxjf3.webp`;
const swaglokLogo = `${IK}/random/swaglok.webp`;
const skcabLogo = `${IK}/random/sikkimCab.webp`;
const cocaColaLogo = `${IK}/random/coca_cola_sponsor_gprgws.webp`;

// Current sponsor logos
const eastmojoLogo = new URL("../assets/currentSponsors/webp/LONG LOGO TRANSPARENCY.webp", import.meta.url).href;
const sikkimChronicleLogo = `${IK_SPONSORS}/IMG_0423.webp`;
const sikkimExpressLogo = `${IK_SPONSORS}/logo%20+%20SIKKIM%20EXPRESS.webp`;
import TwinklingStars from "../components/TwinklingStars";

const mediaPartners = [
  { id: 101, name: "EastMojo", logo: eastmojoLogo, link: "https://www.eastmojo.com", className: "!max-w-[280px]" },
  { id: 102, name: "Sikkim Chronicle", logo: sikkimChronicleLogo, link: "https://www.sikkimchronicle.com" },
];

const printMediaPartners = [
  { id: 201, name: "Sikkim Express", logo: sikkimExpressLogo, link: "https://www.sikkimexpress.com" },
];

const previousSponsors = [
  { id: 11, name: "Coca-Cola", logo: cocaColaLogo, link: "https://www.coca-cola.com/in/en" },
  { id: 12, name: "KRAFTON India Esports", logo: kraftonLogo, link: "https://krafton.in/" },
  { id: 10, name: "Bharat Petroleum", logo: bharatPetroleumLogo, link: "https://www.bharatpetroleum.in/index" },
  { id: 9, name: "SK Cab", logo: skcabLogo, link: "https://cab.sntd.in/" },
  { id: 8, name: "Fastest Fast Sikkim", logo: ffeastskmLogo, link: "https://www.facebook.com/Fastestfastsikkim/" },
  { id: 7, name: "SwaGlok", logo: swaglokLogo, link: "" },
];

/**
 * Sponsors page: hero with title + scroll hint, then parallax sponsor sections
 * with smooth reveal on scroll.
 */
const Sponsors = () => {
  const [scrollY, setScrollY] = useState(0);
  const [firstVisible, setFirstVisible] = useState(false);
  const [printMediaVisible, setPrintMediaVisible] = useState(false);
  const [secondVisible, setSecondVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const firstSectionRef = useRef<HTMLElement>(null);
  const printMediaSectionRef = useRef<HTMLElement>(null);
  const secondSectionRef = useRef<HTMLElement>(null);

  // Start at top when opening Sponsors (e.g. from navbar)
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Check for mobile device
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Smooth parallax: update scroll position with requestAnimationFrame
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Reveal sections when they enter viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === firstSectionRef.current && entry.isIntersecting)
            setFirstVisible(true);
          if (entry.target === printMediaSectionRef.current && entry.isIntersecting)
            setPrintMediaVisible(true);
          if (entry.target === secondSectionRef.current && entry.isIntersecting)
            setSecondVisible(true);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -5% 0px" }
    );
    if (firstSectionRef.current) observer.observe(firstSectionRef.current);
    if (printMediaSectionRef.current) observer.observe(printMediaSectionRef.current);
    if (secondSectionRef.current) observer.observe(secondSectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Disable right-click on the page
  useEffect(() => {
    const handleContextmenu = (e: MouseEvent) => {
      e.preventDefault();
    };
    document.addEventListener("contextmenu", handleContextmenu);
    return () => {
      document.removeEventListener("contextmenu", handleContextmenu);
    };
  }, []);





  return (
    <div className="w-full relative overflow-hidden">
      <TwinklingStars />
      <FloatingLanterns />
      {/* Hero: only title, paragraph, and scroll-down hint (first thing user sees) */}
      <section
        className="min-h-screen flex flex-col justify-center items-center px-4 pt-24 pb-16 transition-opacity duration-700"
        aria-label="Sponsors introduction"
      >
        <div className="text-center max-w-2xl mx-auto">
          <h1
            className="text-3xl font-bold text-primaryText sm:text-4xl md:text-5xl tracking-tight will-change-transform"
            style={{
              transform: !isMobile ? `translate3d(0, ${scrollY * 0.5}px, 0)` : undefined,
              opacity: !isMobile ? Math.max(0, 1 - scrollY / 400) : 1,
              filter: !isMobile ? `blur(${Math.min(10, scrollY * 0.02)}px)` : undefined,
              // Glow starts at 0 and intensifies with scroll
              textShadow: `0 0 20px rgba(255, 215, 0, ${Math.min(0.8, scrollY * 0.01)}), 0 0 40px rgba(255, 215, 0, ${Math.min(0.6, scrollY * 0.01)})`
            }}
          >
            Our Present Sponsors
          </h1>
          <p
            className="mt-4 text-secondaryText text-base sm:text-lg md:text-xl leading-relaxed will-change-transform"
            style={{
              transform: !isMobile ? `translate3d(0, ${scrollY * 0.7}px, 0)` : undefined,
              opacity: !isMobile ? Math.max(0, 1 - scrollY / 300) : 1,
              filter: !isMobile ? `blur(${Math.min(10, scrollY * 0.04)}px)` : undefined
            }}
          >
            We are grateful for the support of these organizations.
          </p>
          <p className="mt-12 sm:mt-16 text-secondaryText/90 text-sm sm:text-base tracking-wide">
            Explore Sponsors
          </p>
          <div
            className="mt-2 flex justify-center animate-scroll-hint"
            aria-hidden
          >
            <svg
              className="w-6 h-6 text-primaryText/80"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* Media Partners section – reveal on scroll */}
      <section
        ref={firstSectionRef}
        className="mx-auto max-w-5xl px-4 py-12 sm:py-16"
        aria-label="Media partner logos"
      >
        <div
          className={`transition-all duration-700 ease-out ${firstVisible
            ? "translate-y-0 opacity-100"
            : "translate-y-8 opacity-0"
            }`}
        >
          <h2
            className="text-2xl font-bold text-primaryText sm:text-3xl text-center mb-12 sm:mb-16 will-change-transform"
            style={{
              transform: !isMobile ? `translate3d(0, ${(scrollY - 600) * 0.15}px, 0)` : undefined,
            }}
          >
            Media Partners
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 max-w-2xl mx-auto">
            {mediaPartners.map((sponsor, index) => {
              const parallaxOffset = !isMobile ? -scrollY * (0.04 + index * 0.02) + 80 : 0;
              return (
                <div
                  key={sponsor.id}
                  style={{ transform: !isMobile ? `translate3d(0, ${parallaxOffset}px, 0)` : undefined }}
                  className="will-change-transform"
                >
                  <SponsorCard
                    name={sponsor.name}
                    logo={sponsor.logo}
                    link={sponsor.link}
                    className={(sponsor as any).className}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Print Media Partner section – reveal on scroll */}
      <section
        ref={printMediaSectionRef}
        className="mx-auto max-w-5xl px-4 py-12 sm:py-16"
        aria-label="Print media partner logos"
      >
        <div
          className={`transition-all duration-700 ease-out delay-100 ${printMediaVisible
            ? "translate-y-0 opacity-100"
            : "translate-y-8 opacity-0"
            }`}
        >
          <h2
            className="text-2xl font-bold text-primaryText sm:text-3xl text-center mb-12 sm:mb-16 will-change-transform"
            style={{
              transform: !isMobile ? `translate3d(0, ${(scrollY - 900) * 0.15}px, 0)` : undefined,
            }}
          >
            Print Media Partner
          </h2>
          <div className="flex justify-center max-w-md mx-auto">
            {printMediaPartners.map((sponsor) => (
              <div key={sponsor.id} className="w-full">
                <SponsorCard
                  name={sponsor.name}
                  logo={sponsor.logo}
                  link={sponsor.link}
                  className="!max-w-[300px]"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Previous Sponsors – parallax wrapper + reveal on scroll */}
      <section
        ref={secondSectionRef}
        className="mx-auto max-w-5xl px-4 pt-6 pb-20 sm:pt-10 sm:pb-24 relative z-10"
        aria-label="Previous sponsor logos"
      >
        <div
          className={`transition-all duration-700 ease-out delay-150 ${secondVisible
            ? "translate-y-0 opacity-100"
            : "translate-y-8 opacity-0"
            }`}
        >
          <h2
            className={`text-2xl font-bold text-primaryText sm:text-3xl text-center ${isMobile ? "mb-12" : "mb-28 sm:mb-40"} will-change-transform`}
            style={{
              transform: !isMobile ? `translate3d(0, ${(scrollY - 1100) * 0.15}px, 0)` : undefined,
            }}
          >
            Our Previous Sponsors
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
            {previousSponsors.map((sponsor, index) => {
              const colIndex = index % 3;
              // Reduced speed and added positive 'offset' to prevent overlap with header
              // Since scrollY is large here, we need to compensate.
              const parallaxOffset = -scrollY * (0.04 + colIndex * 0.02) + 120;

              return (
                <div
                  key={sponsor.id}
                  style={{ transform: !isMobile ? `translate3d(0, ${parallaxOffset}px, 0)` : undefined }}
                  className="will-change-transform"
                >
                  <SponsorCard
                    name={sponsor.name}
                    logo={sponsor.logo}
                    // @ts-ignore
                    className={sponsor.className}
                    // @ts-ignore
                    link={sponsor.link}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Sponsors;
