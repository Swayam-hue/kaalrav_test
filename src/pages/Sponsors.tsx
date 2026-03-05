import { useEffect, useRef, useState } from "react";
import SponsorCard from "../components/SponsorCard";
import FloatingLanterns from "../components/FloatingLanterns";
import TwinklingStars from "../components/TwinklingStars";

import eastmojoLogo from "../assets/currentSponsors/webp/LONG LOGO TRANSPARENCY.webp";

const IK = "https://ik.imagekit.io/aursh/assets";
const IK_SPONSORS = `${IK}/sponsors/currentSponsors`;

// New sponsor logos
const zebronicsLogo = `${IK_SPONSORS}/Zeb_HORIZONTAL_PNG_White.webp`;
const eventomLogo = `${IK_SPONSORS}/1000290245-removebg-preview.webp`;

// Current sponsor logos
const sikkimChronicleLogo = `${IK_SPONSORS}/IMG_0423.webp`;
const sikkimExpressLogo = `${IK_SPONSORS}/logo%20+%20SIKKIM%20EXPRESS.webp`;

const mediaPartners = [
  { id: 101, name: "EastMojo", logo: eastmojoLogo, link: "https://www.eastmojo.com", className: "!max-w-[280px]" },
  { id: 102, name: "Sikkim Chronicle", logo: sikkimChronicleLogo, link: "https://www.thesikkimchronicle.com/", className: "!max-w-[140px] !md:max-w-[180px]" },
];

const printMediaPartners = [
  { id: 201, name: "Sikkim Express", logo: sikkimExpressLogo, link: "https://www.sikkimexpress.com" },
];

const titleSponsors = [
  { id: 301, name: "Zebronics", logo: zebronicsLogo, link: "https://zebronics.com/" },
];

const entertainmentPartners = [
  { id: 401, name: "Eventom", logo: eventomLogo, link: "https://www.instagram.com/eventom.live/?hl=en", className: "!max-w-[180px] !md:max-w-[220px]" },
];

// Partner category sponsors
const gamingPartner = [
  { id: 508, name: "Krafton India", logo: `${IK_SPONSORS}/27.webp`, link: "https://krafton.in/" },
];
const strategicPartner = [
  { id: 504, name: "Chess.com", logo: `${IK_SPONSORS}/26.webp`, link: "https://www.chess.com" },
];
const merchandisePartner = [
  { id: 509, name: "RihaanSo Trends", logo: `${IK_SPONSORS}/17.webp`, link: "https://www.instagram.com/rihaansotrends/?hl=en" },
];
const educationPartner = [
  { id: 510, name: "Doctor's Zone", logo: `${IK_SPONSORS}/21.webp`, link: "https://www.doctorszone.in/" },
];
const evPartner = [
  { id: 506, name: "Green Auto", logo: `${IK_SPONSORS}/18.webp` },
];
const beveragePartner = [
  { id: 502, name: "Coca-Cola", logo: `${IK_SPONSORS}/19.webp`, link: "https://www.coca-cola.com/in/en" },
];
const fashionPartners = [
  { id: 505, name: "NewMe", logo: `${IK_SPONSORS}/20.webp`, link: "https://www.instagram.com/newme.asia/?hl=en" },
  { id: 501, name: "Yousta", logo: `${IK_SPONSORS}/23.webp`, link: "https://www.instagram.com/youstafashion/?hl=en" },
];
const digitalSupportPartner = [
  { id: 507, name: "Rahul Trader", logo: `${IK_SPONSORS}/22.webp` },
];
const sustainabilityPartner = [
  { id: 503, name: "Indian Oil", logo: `${IK_SPONSORS}/24.webp`, link: "https://iocl.com/" },
];
const refreshmentPartner = [
  { id: 511, name: "4X4", logo: `${IK_SPONSORS}/4X4%20SPONSOR%20BANNER.webp`, link: "https://www.facebook.com/SumnimaDepartmentl/" },
];

// All new sponsors combined (for desktop grid)
const allNewSponsors = [
  ...gamingPartner, ...strategicPartner, ...merchandisePartner,
  ...educationPartner, ...evPartner, ...beveragePartner, ...refreshmentPartner,
  ...fashionPartners, ...digitalSupportPartner, ...sustainabilityPartner,
];

// Partner categories for mobile sections
const partnerCategories = [
  { title: "Gaming Partner", sponsors: gamingPartner },
  { title: "Strategic Partner", sponsors: strategicPartner },
  { title: "Beverage Partner", sponsors: beveragePartner },
  { title: "Refreshment Partner", sponsors: refreshmentPartner },
  { title: "Fashion Partners", sponsors: fashionPartners },
  { title: "EV Partner", sponsors: evPartner },
  { title: "Sustainability Partner", sponsors: sustainabilityPartner },
  { title: "Education Partner", sponsors: educationPartner },
  { title: "Merchandise Partner", sponsors: merchandisePartner },
  { title: "Digital Support Partner", sponsors: digitalSupportPartner },
];



/**
 * Sponsors page:
 * On Mobile (< 768px): Uses the original design with parallax, scroll spy, and two sections.
 * On Desktop (>= 768px): Uses the new unified static inline grid.
 */
const Sponsors = () => {
  const [scrollY, setScrollY] = useState(0);
  const [firstVisible, setFirstVisible] = useState(false);
  const [printMediaVisible, setPrintMediaVisible] = useState(false);
  const [titleSponsorVisible, setTitleSponsorVisible] = useState(false);
  const [entertainmentVisible, setEntertainmentVisible] = useState(false);
  const [partnerVisibility, setPartnerVisibility] = useState<Record<string, boolean>>({});
  const [isMobile, setIsMobile] = useState(false);

  const firstSectionRef = useRef<HTMLElement>(null);
  const printMediaSectionRef = useRef<HTMLElement>(null);
  const titleSponsorSectionRef = useRef<HTMLElement>(null);
  const entertainmentSectionRef = useRef<HTMLElement>(null);
  const partnerSectionRefs = useRef<Map<string, HTMLElement>>(new Map());

  // Start at top when opening Sponsors (e.g. from navbar)
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Check for mobile device
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile(); // Check on mount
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
  }, [isMobile]);

  // Reveal sections when they enter viewport (mobile only)
  useEffect(() => {
    if (!isMobile) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === firstSectionRef.current && entry.isIntersecting)
            setFirstVisible(true);
          if (entry.target === printMediaSectionRef.current && entry.isIntersecting)
            setPrintMediaVisible(true);
          if (entry.target === titleSponsorSectionRef.current && entry.isIntersecting)
            setTitleSponsorVisible(true);
          if (entry.target === entertainmentSectionRef.current && entry.isIntersecting)
            setEntertainmentVisible(true);
          // Check partner category sections
          partnerSectionRefs.current.forEach((el, title) => {
            if (entry.target === el && entry.isIntersecting) {
              setPartnerVisibility((prev) => ({ ...prev, [title]: true }));
            }
          });
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -5% 0px" }
    );
    if (firstSectionRef.current) observer.observe(firstSectionRef.current);
    if (printMediaSectionRef.current) observer.observe(printMediaSectionRef.current);
    if (titleSponsorSectionRef.current) observer.observe(titleSponsorSectionRef.current);
    if (entertainmentSectionRef.current) observer.observe(entertainmentSectionRef.current);
    partnerSectionRefs.current.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isMobile]);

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

  // ==========================================
  // MOBILE RENDER (Original Parallax Layout)
  // ==========================================
  if (isMobile) {
    return (
      <div className="w-full relative overflow-hidden">
        <TwinklingStars />
        <FloatingLanterns />
        {/* Hero: only title, paragraph, and scroll-down hint */}
        <section
          className="min-h-screen flex flex-col justify-center items-center px-4 pt-24 pb-16 transition-opacity duration-700"
          aria-label="Sponsors introduction"
        >
          <div className="text-center max-w-2xl mx-auto">
            <h1
              className="text-3xl font-bold text-primaryText sm:text-4xl tracking-tight will-change-transform"
              style={{
                transform: `translate3d(0, ${scrollY * 0.5}px, 0)`,
                opacity: Math.max(0, 1 - scrollY / 400),
                filter: `blur(${Math.min(10, scrollY * 0.02)}px)`,
                textShadow: `0 0 20px rgba(255, 215, 0, ${Math.min(0.8, scrollY * 0.01)}), 0 0 40px rgba(255, 215, 0, ${Math.min(0.6, scrollY * 0.01)})`
              }}
            >
              Our Present Sponsors
            </h1>
            <p
              className="mt-4 text-secondaryText text-base sm:text-lg leading-relaxed will-change-transform"
              style={{
                transform: `translate3d(0, ${scrollY * 0.7}px, 0)`,
                opacity: Math.max(0, 1 - scrollY / 300),
                filter: `blur(${Math.min(10, scrollY * 0.04)}px)`
              }}
            >
              We are grateful for the support of these organizations.
            </p>
            <p className="mt-12 sm:mt-16 text-secondaryText/90 text-sm tracking-wide">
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

        {/* Title Sponsor section – reveal on scroll */}
        <section
          ref={titleSponsorSectionRef}
          className="mx-auto max-w-5xl px-4 py-12"
          aria-label="Title sponsor logos"
        >
          <div
            className={`transition-all duration-700 ease-out ${titleSponsorVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
              }`}
          >
            <h2
              className="text-2xl font-bold text-primaryText text-center mb-12"
              style={{
                textShadow: '0 0 10px rgba(255, 215, 0, 0.6), 0 0 20px rgba(255, 215, 0, 0.4), 0 0 40px rgba(255, 215, 0, 0.2), 0 0 60px rgba(255, 180, 0, 0.1)',
              }}
            >
              Title Sponsor
            </h2>
            <div className="flex justify-center max-w-md mx-auto">
              {titleSponsors.map((sponsor) => (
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

        {/* Media Partners section – reveal on scroll */}
        <section
          ref={firstSectionRef}
          className="mx-auto max-w-5xl px-4 py-12"
          aria-label="Media partner logos"
        >
          <div
            className={`transition-all duration-700 ease-out ${firstVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
              }`}
          >
            <h2
              className="text-2xl font-bold text-primaryText text-center mb-12"
              style={{
                textShadow: '0 0 10px rgba(255, 215, 0, 0.6), 0 0 20px rgba(255, 215, 0, 0.4), 0 0 40px rgba(255, 215, 0, 0.2), 0 0 60px rgba(255, 180, 0, 0.1)',
              }}
            >
              Media Partners
            </h2>
            <div className="grid grid-cols-1 gap-6 max-w-2xl mx-auto">
              {mediaPartners.map((sponsor, index) => {
                const parallaxOffset = -scrollY * (0.04 + index * 0.02) + 80;
                return (
                  <div
                    key={sponsor.id}
                    className="will-change-transform"
                    style={{ transform: `translate3d(0, ${parallaxOffset}px, 0)` }}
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
          className="mx-auto max-w-5xl px-4 py-12"
          aria-label="Print media partner logos"
        >
          <div
            className={`transition-all duration-700 ease-out delay-100 ${printMediaVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
              }`}
          >
            <h2
              className="text-2xl font-bold text-primaryText text-center mb-12"
              style={{
                textShadow: '0 0 10px rgba(255, 215, 0, 0.6), 0 0 20px rgba(255, 215, 0, 0.4), 0 0 40px rgba(255, 215, 0, 0.2), 0 0 60px rgba(255, 180, 0, 0.1)',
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

        {/* Entertainment Partner section – reveal on scroll */}
        <section
          ref={entertainmentSectionRef}
          className="mx-auto max-w-5xl px-4 py-12"
          aria-label="Entertainment partner logos"
        >
          <div
            className={`transition-all duration-700 ease-out delay-100 ${entertainmentVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
              }`}
          >
            <h2
              className="text-2xl font-bold text-primaryText text-center mb-12"
              style={{
                textShadow: '0 0 10px rgba(255, 215, 0, 0.6), 0 0 20px rgba(255, 215, 0, 0.4), 0 0 40px rgba(255, 215, 0, 0.2), 0 0 60px rgba(255, 180, 0, 0.1)',
              }}
            >
              Entertainment Partner
            </h2>
            <div className="flex justify-center max-w-md mx-auto">
              {entertainmentPartners.map((sponsor) => (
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

        {/* Partner Category sections – reveal on scroll */}
        {partnerCategories.map((category) => (
          <section
            key={category.title}
            ref={(el) => { if (el) partnerSectionRefs.current.set(category.title, el); }}
            className="mx-auto max-w-5xl px-4 py-12"
            aria-label={`${category.title} logos`}
          >
            <div
              className={`transition-all duration-700 ease-out ${partnerVisibility[category.title]
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
                }`}
            >
              <h2
                className="text-2xl font-bold text-primaryText text-center mb-12"
                style={{
                  textShadow: '0 0 10px rgba(255, 215, 0, 0.6), 0 0 20px rgba(255, 215, 0, 0.4), 0 0 40px rgba(255, 215, 0, 0.2), 0 0 60px rgba(255, 180, 0, 0.1)',
                }}
              >
                {category.title}
              </h2>
              <div className={`flex flex-wrap justify-center gap-6 max-w-md mx-auto`}>
                {category.sponsors.map((sponsor) => (
                  <div key={sponsor.id} className="w-full">
                    <SponsorCard
                      name={sponsor.name}
                      logo={sponsor.logo}
                      link={(sponsor as any).link}
                      className="!max-w-[300px]"
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>
        ))}

      </div>
    );
  }

  // ==========================================
  // DESKTOP RENDER (New Unified Static Grid)
  // ==========================================
  return (
    <div className="w-full relative overflow-hidden">
      <TwinklingStars />
      <FloatingLanterns />

      {/* Main Content Section */}
      <section
        className="min-h-screen flex flex-col items-center px-4 pt-32 pb-16"
        aria-label="Sponsors introduction and logos"
      >
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <h1
            className="text-3xl font-bold text-primaryText sm:text-4xl md:text-5xl tracking-tight"
            style={{
              textShadow: "0 0 20px rgba(255, 215, 0, 0.4), 0 0 40px rgba(255, 215, 0, 0.2)"
            }}
          >
            Our Present Sponsors
          </h1>
        </div>

        {/* Sponsor Cards Grid */}
        <div className="w-full mx-auto max-w-7xl">
          <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-12 max-w-5xl mx-auto">
            {[...titleSponsors, ...mediaPartners, ...entertainmentPartners, ...printMediaPartners, ...allNewSponsors].map((sponsor, index) => {
              const speed = 0.035 + (index % 5) * 0.012;
              const direction = index % 2 === 0 ? -1 : 1;
              const rawOffset = (scrollY - 200) * speed * direction;
              const parallaxOffset = Math.max(-60, Math.min(60, rawOffset));
              return (
                <div
                  key={sponsor.id}
                  className="w-full lg:w-auto flex justify-center basis-full lg:basis-auto will-change-transform hover:scale-105 hover:-translate-y-2 transition-[scale] duration-300"
                  style={{ transform: `translate3d(0, ${parallaxOffset}px, 0)` }}
                >
                  <SponsorCard
                    name={sponsor.name}
                    logo={sponsor.logo}
                    link={(sponsor as any).link}
                    className={`${(sponsor as any).className || ""} !w-full lg:!w-96`}
                  />
                </div>
              );
            })}
          </div>

          <div className="text-center mt-16 sm:mt-20">
            <p className="text-secondaryText text-lg sm:text-xl md:text-2xl leading-relaxed">
              We are grateful for the support of these organizations.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Sponsors;
