import { useEffect, useState } from "react";

type Lantern = {
    id: number;
    left: number; // percentage (0-100)
    top: number; // percentage (0-100)
    scale: number; // 0.5 - 1.0 (depth)
    speed: number; // parallax factor
    opacity: number; // random opacity
    delay: number; // animation delay
};

const FloatingLanterns = () => {
    const [lanterns, setLanterns] = useState<Lantern[]>([]);
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        // Generate random lanterns
        const count = 30;
        const newLanterns: Lantern[] = [];
        for (let i = 0; i < count; i++) {
            newLanterns.push({
                id: i,
                left: Math.random() * 100,
                top: Math.random() * 100, // Initial random vertical position
                scale: 0.5 + Math.random() * 0.5, // Random size
                speed: 0.05 + Math.random() * 0.1, // Random speed
                opacity: 0.3 + Math.random() * 0.3, // Subtle opacity
                delay: Math.random() * 5,
            });
        }
        setLanterns(newLanterns);
    }, []);

    // Update scroll position for parallax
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

    return (
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
            {lanterns.map((lantern) => {
                // Lanterns move UP as you scroll DOWN (negative parallax)
                // We add a continuous floating animation via CSS as well for "aliveness"
                const parallaxY = -scrollY * lantern.speed;

                return (
                    <div
                        key={lantern.id}
                        className="absolute will-change-transform"
                        style={{
                            left: `${lantern.left}%`,
                            top: `${lantern.top}%`,
                            transform: `translate3d(0, ${parallaxY}px, 0) scale(${lantern.scale})`,
                            opacity: lantern.opacity,
                            transition: "transform 0.1s linear", // Smooth out scroll updates slightly
                        }}
                    >
                        <div className="animate-float-slow" style={{ animationDelay: `${lantern.delay}s` }}>
                            {/* Simple Lantern SVG */}
                            <svg
                                width="40"
                                height="60"
                                viewBox="0 0 40 60"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                className="drop-shadow-lg"
                            >
                                {/* Lantern Body */}
                                <path
                                    d="M10 10 C 5 20, 5 40, 10 50 L 30 50 C 35 40, 35 20, 30 10 Z"
                                    fill="#FFD700"
                                    fillOpacity="0.8"
                                />
                                {/* Top Cap */}
                                <rect x="12" y="8" width="16" height="2" fill="#333" />
                                {/* Bottom Cap */}
                                <rect x="12" y="50" width="16" height="2" fill="#333" />
                                {/* Inner Glow */}
                                <circle cx="20" cy="30" r="10" fill="#FFF" fillOpacity="0.3" filter="blur(5px)" />
                            </svg>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default FloatingLanterns;
