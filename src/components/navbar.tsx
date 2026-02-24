"use client";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Info } from "lucide-react";
import { useEffect, useState, useRef, useCallback } from "react";
import { createPortal } from "react-dom";

const navItems = [
  { label: "Sponsors", path: "/sponsors" },
  { label: "Events", path: "/events" },
  { label: "Home", path: "/" },
  { label: "Register", path: "/register" },
  { label: "Team", path: "/team" },
];

const mobileNavItems = [
  { label: "Home", path: "/" },
  { label: "Events", path: "/events" },
  { label: "Sponsors", path: "/sponsors" },
  { label: "Register", path: "/register" },
  { label: "Team", path: "/team" },
];

// Interpolation helper for liquid-smooth cursor tracking
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const Navbar = () => {
  const [compressed, setCompressed] = useState(false);
  const location = useLocation();
  const navRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);



  // Animation state stored in refs for rAF loop (no re-renders)
  const pillRef = useRef<HTMLLIElement>(null);
  const currentPill = useRef({ left: 0, width: 0, height: 0, opacity: 0 });
  const mouseX = useRef<number | null>(null);
  const isHovering = useRef(false);
  const animFrameId = useRef<number>(0);

  // Track the nearest item to stretch toward cursor
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const activeIndex = navItems.findIndex((item) => {
    if (item.path === "/") return location.pathname === "/";
    return location.pathname.startsWith(item.path);
  });

  // Store desired index in a ref so the rAF loop can access it
  const desiredIndex = useRef(activeIndex);
  useEffect(() => {
    desiredIndex.current = hoveredIndex !== null ? hoveredIndex : activeIndex;
  }, [hoveredIndex, activeIndex]);





  // rAF animation loop — reads live DOM positions each frame for zero-lag tracking
  const animate = useCallback(() => {
    const idx = desiredIndex.current;
    const container = navRef.current;
    const c = currentPill.current;
    const smoothing = 0.13;


    if (idx >= 0 && container) {
      const el = itemRefs.current[idx];
      if (el) {
        const cRect = container.getBoundingClientRect();
        const eRect = el.getBoundingClientRect();
        const padX = 10;
        const padY = 6;

        let targetLeft = eRect.left - cRect.left - padX;
        let targetWidth = eRect.width + padX * 2;
        const targetHeight = eRect.height + padY * 2;

        // If hovering, apply subtle cursor pull
        if (isHovering.current && mouseX.current !== null) {
          const itemCenter = eRect.left - cRect.left + eRect.width / 2;
          const offset = (mouseX.current - itemCenter) * 0.25;
          targetLeft += offset;
          const distRatio =
            Math.abs(mouseX.current - itemCenter) / (eRect.width / 2 + 40);
          targetWidth += distRatio * 8;
        }

        c.left = lerp(c.left, targetLeft, smoothing);
        c.width = lerp(c.width, targetWidth, smoothing);
        c.height = lerp(c.height, targetHeight, smoothing);
        c.opacity = lerp(c.opacity, 1, 0.18);
      }
    } else {
      c.opacity = lerp(c.opacity, 0, 0.18);
    }

    const pillEl = pillRef.current;
    if (pillEl) {
      pillEl.style.transform = `translate3d(${c.left}px, -50%, 0)`;
      pillEl.style.width = `${c.width}px`;
      pillEl.style.height = `${c.height}px`;
      pillEl.style.opacity = `${c.opacity}`;
    }



    animFrameId.current = requestAnimationFrame(animate);
  }, []);

  // Start animation loop once on mount
  useEffect(() => {
    animFrameId.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animFrameId.current);
  }, [animate]);

  // Initialize pill snap on route change (no lerp for initial position)
  useEffect(() => {
    const timer = setTimeout(() => {
      if (activeIndex >= 0) {
        const el = itemRefs.current[activeIndex];
        const container = navRef.current;
        if (el && container) {
          const cRect = container.getBoundingClientRect();
          const eRect = el.getBoundingClientRect();
          const padX = 10;
          const padY = 6;
          currentPill.current = {
            left: eRect.left - cRect.left - padX,
            width: eRect.width + padX * 2,
            height: eRect.height + padY * 2,
            opacity: 1,
          };
        }
      }
    }, 50);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => setCompressed(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track mouse X position — the rAF loop uses this directly
  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const container = navRef.current;
    if (!container) return;
    const cRect = container.getBoundingClientRect();
    mouseX.current = e.clientX - cRect.left;
  }, []);

  const handleMouseLeave = useCallback(() => {
    isHovering.current = false;
    mouseX.current = null;
    setHoveredIndex(null);
  }, []);

  const handleItemEnter = useCallback((index: number) => {
    isHovering.current = true;
    setHoveredIndex(index);
  }, []);



  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const mobileButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isMobileMenuOpen &&
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target as Node) &&
        !mobileButtonRef.current?.contains(event.target as Node)
      ) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMobileMenuOpen]);

  // Info Button Logic
  const [isInfoOpen, setIsInfoOpen] = useState(false);
  const infoDropdownRef = useRef<HTMLDivElement>(null);
  const infoButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleClickOutsideInfo = (event: MouseEvent) => {
      if (
        isInfoOpen &&
        infoDropdownRef.current &&
        !infoDropdownRef.current.contains(event.target as Node) &&
        !infoButtonRef.current?.contains(event.target as Node)
      ) {
        setIsInfoOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutsideInfo);
    return () => {
      document.removeEventListener("mousedown", handleClickOutsideInfo);
    };
  }, [isInfoOpen]);

  return (
    <>
      <nav className="hidden lg:flex fixed top-0 left-0 w-full z-50 justify-center transition-all duration-300">
        <div
          className={`flex items-center justify-center border border-white/10 shadow-lg transition-all duration-800 ${compressed
            ? "h-14 w-auto mt-3 px-6 md:px-8"
            : "h-14 w-[90%] lg:w-[60%] xl:w-[50%] max-w-4xl mt-6 px-6 md:px-10 lg:px-14"
            }`}
          style={{
            background: compressed
              ? "linear-gradient(180deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0) 100%), rgba(9, 10, 17, 0.3)"
              : "linear-gradient(180deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0) 100%), rgba(9, 10, 17, 0.1)",
            borderRadius: compressed ? "24px" : "12px",
            backdropFilter: compressed
              ? "blur(56px) saturate(200%) brightness(1.15) contrast(1.05)"
              : "blur(25px) saturate(107%)",
            WebkitBackdropFilter: compressed
              ? "blur(56px) saturate(200%) brightness(1.15) contrast(1.05)"
              : "blur(25px) saturate(107%)",
            transitionTimingFunction: "cubic-bezier(0.25, 0.8, 0.25, 1)",
            willChange: "width, height, background-color, backdrop-filter, border-radius",
          }}
        >

          <ul
            ref={navRef}
            className={`
            relative flex gap-8 tracking-wide text-white items-center
            transition-all duration-500
            ${compressed ? "text-sm" : "text-base"}
          `}
            style={{ transitionTimingFunction: "cubic-bezier(0.25, 0.8, 0.25, 1)", willChange: "transform, font-size" }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            {/* Glassmorphism sliding pill — animated via rAF for liquid feel */}
            <li
              ref={pillRef}
              aria-hidden
              className="pointer-events-none absolute top-1/2 will-change-transform"
              style={{
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.13) 0%, rgba(255,255,255,0.06) 100%)",
                borderRadius: "20px",
                transition: "border-radius 0.15s ease-out",
                border: "1px solid rgba(255,255,255,0.2)",
                boxShadow: [
                  "0 8px 32px 0 rgba(0,0,0,0.22)",
                  "inset 0 1px 0 0 rgba(255,255,255,0.15)",
                  "inset 0 -1px 0 0 rgba(255,255,255,0.05)",
                  "0 0 0 0.5px rgba(255,255,255,0.08)",
                  "0 0 20px rgba(255,255,255,0.03)",
                ].join(", "),
              }}
            />

            {navItems.map(({ label, path }, index) => (
              <li
                key={label}
                ref={(el) => {
                  itemRefs.current[index] = el;
                }}
                onMouseEnter={() => handleItemEnter(index)}
                className="relative z-10"
              >
                <Link
                  to={path}
                  className={`
                  block px-2 py-1.5
                  transition-all duration-300
                  ${activeIndex === index
                      ? "text-yellow-300"
                      : "text-white/80 hover:text-white"
                    }
                `}
                  style={{
                    letterSpacing:
                      (hoveredIndex !== null ? hoveredIndex : activeIndex) === index
                        ? "0.06em"
                        : "normal",
                    transition:
                      "letter-spacing 0.4s cubic-bezier(0.22, 1, 0.36, 1), color 0.3s",
                  }}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Mobile Hamburger Button & Menu Portal */}
      {createPortal(
        <>
          <button
            ref={mobileButtonRef}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden absolute top-3 right-4 pointer-events-auto text-white p-3 rounded-full border border-white/10 hover:bg-white/10 transition-colors"
            style={{
              background: "linear-gradient(135deg, rgba(255, 255, 255, 0.35) 0%, rgba(255, 255, 255, 0.1) 50%, rgba(255, 255, 255, 0) 100%), rgba(30, 30, 35, 0.2)",
              backdropFilter: "blur(20px) saturate(180%)",
              WebkitBackdropFilter: "blur(20px) saturate(180%)",
            }}
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait">
              {isMobileMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.2 }}
                >
                  <X size={24} />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ opacity: 0, rotate: 90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: -90 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu size={24} />
                </motion.div>
              )}
            </AnimatePresence>
          </button>

          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                ref={mobileMenuRef}
                initial={{ opacity: 0, scale: 0.8, y: -20, filter: "blur(10px)" }}
                animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.8, y: -20, filter: "blur(10px)" }}
                transition={{ type: "spring", stiffness: 300, damping: 20, mass: 0.8 }}
                className="absolute top-17 right-4 pointer-events-auto flex flex-col gap-1 p-3 min-w-[10rem] rounded-2xl border border-white/10 shadow-2xl lg:hidden origin-top-right overflow-hidden"
                style={{
                  background: "linear-gradient(135deg, rgba(255, 255, 255, 0.35) 0%, rgba(255, 255, 255, 0.1) 50%, rgba(255, 255, 255, 0) 100%), rgba(30, 30, 35, 0.2)",
                  backdropFilter: "blur(20px) saturate(180%)",
                  WebkitBackdropFilter: "blur(20px) saturate(180%)",
                }}
              >
                {mobileNavItems.map(({ label, path }) => (
                  <Link
                    key={label}
                    to={path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`text-base font-medium tracking-wide px-4 py-2 rounded-xl transition-all duration-200 ${location.pathname === path || (path !== "/" && location.pathname.startsWith(path))
                      ? "bg-white/10 text-yellow-300"
                      : "text-white/80 hover:bg-white/5 hover:text-white"
                      }`}
                  >
                    {label}
                  </Link>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </>,
        document.getElementById("mobile-nav-portal") || document.body
      )}

      {/* Info Floating Button (Home Page Only) */}
      {location.pathname === "/" && createPortal(
        <div className="fixed z-[60] top-20 right-4 lg:top-6 lg:right-10">
          <div className="relative">
            <motion.button
              ref={infoButtonRef}
              onClick={() => setIsInfoOpen(!isInfoOpen)}
              className="p-3 lg:p-2.5 text-white rounded-full border border-white/10 hover:bg-white/10 transition-colors shadow-lg backdrop-blur-md"
              style={{
                background: "linear-gradient(135deg, rgba(255, 180, 180, 0.4) 0%, rgba(255, 255, 255, 0.1) 50%, rgba(255, 255, 255, 0) 100%), rgba(80, 0, 0, 0.25)",
              }}
              animate={{ scale: [1, 1.1, 1] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              {isInfoOpen ? <X size={24} /> : <Info size={24} />}
            </motion.button>

            <AnimatePresence>
              {isInfoOpen && (
                <motion.div
                  ref={infoDropdownRef}
                  initial={{ opacity: 0, scale: 0.9, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-2 w-54 p-3 text-xs rounded-xl border border-white/10 text-white text-center shadow-xl backdrop-blur-md bg-black/40"
                  style={{
                    background: "rgba(30, 30, 35, 0.6)",
                  }}
                >
                  We are aware of the registration revert email issue, we are working on it!
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>,
        document.body
      )}
    </>
  );
};

export default Navbar;
