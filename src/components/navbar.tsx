"use client";
import { Link, useLocation } from "react-router-dom";
import { motion, useAnimate, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import { useEffect, useState, useRef, useCallback } from "react";

const navItems = [
  { label: "Sponsors", path: "/sponsors" },
  { label: "Events", path: "/events" },
  { label: "Home", path: "/" },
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

  return (
    <>
      <nav className="hidden md:flex fixed top-0 left-0 w-full z-50 justify-center transition-all duration-300">
        <div
          className={`flex items-center justify-center px-6 md:px-10 lg:px-16 border border-white/10 shadow-lg transition-all duration-800 ${compressed
            ? "h-14 w-auto mt-3"
            : "h-16 w-[90%] lg:w-[55%] max-w-4xl mt-6"
            }`}
          style={{
            backgroundColor: compressed
              ? "rgba(9, 10, 17, 0.25)"
              : "rgba(9, 10, 17, 0.18)",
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

      {/* Mobile Hamburger Button */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="md:hidden fixed top-6 right-6 z-[60] text-white p-3 rounded-full bg-black/20 backdrop-blur-md border border-white/10 hover:bg-white/10 transition-colors"
        aria-label="Toggle menu"
      >
        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {navItems.map(({ label, path }) => (
              <Link
                key={label}
                to={path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-2xl font-medium tracking-wide ${location.pathname === path || (path !== "/" && location.pathname.startsWith(path))
                  ? "text-yellow-300"
                  : "text-white/80"
                  }`}
              >
                {label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
