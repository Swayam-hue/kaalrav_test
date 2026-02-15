"use client";
import { useScroll, useTransform, useSpring } from "motion/react";
import { useRef, useState, useEffect } from "react";
import { motion } from "motion/react";

import { cn } from "@/lib/utils";

export const ParallaxScroll = ({
    images,
    className,
}: {
    images: string[];
    className?: string;
}) => {
    const gridRef = useRef<any>(null);
    const { scrollYProgress } = useScroll({
        target: gridRef,
    });

    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };
        checkMobile();
        window.addEventListener("resize", checkMobile);
        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    const translateFirst = useTransform(smoothProgress, [0, 1], [0, isMobile ? 0 : -200]);
    const translateSecond = useTransform(smoothProgress, [0, 1], [0, isMobile ? 0 : 200]);
    const translateThird = useTransform(smoothProgress, [0, 1], [0, isMobile ? 0 : -200]);

    const third = Math.ceil(images.length / 3);

    const firstPart = images.slice(0, third);
    const secondPart = images.slice(third, 2 * third);
    const thirdPart = images.slice(2 * third);

    return (
        <div
            className={cn("items-start w-full", className)}
            ref={gridRef}
        >
            <div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-start  max-w-5xl mx-auto gap-10 md:gap-20 pb-20 md:pb-80 pt-10 px-4 md:px-10"
            >
                <div className="grid gap-10">
                    {firstPart.map((el, idx) => (
                        <motion.div
                            style={{ y: translateFirst }}
                            key={"grid-1" + idx}
                            className="relative group will-change-transform"
                        >
                            <div
                                className="absolute inset-0 bg-cover bg-center blur-2xl opacity-0 group-hover:opacity-75 transition-opacity duration-500 -z-10 scale-110 rounded-3xl saturate-150 brightness-110"
                                style={{ backgroundImage: `url(${el})` }}
                            />
                            <img
                                src={el}
                                className="w-full h-auto aspect-[3/4] object-cover object-left-top rounded-lg gap-10 !m-0 !p-0 relative z-10 transition-transform duration-500 group-hover:scale-[1.02]"
                                height="400"
                                width="400"
                                alt="thumbnail"
                                loading="lazy"
                                decoding="async"
                            />
                        </motion.div>
                    ))}
                </div>
                <div className="grid gap-10">
                    {secondPart.map((el, idx) => (
                        <motion.div
                            style={{ y: translateSecond }}
                            key={"grid-2" + idx}
                            className="relative group will-change-transform"
                        >
                            <div
                                className="absolute inset-0 bg-cover bg-center blur-2xl opacity-0 group-hover:opacity-75 transition-opacity duration-500 -z-10 scale-110 rounded-3xl saturate-150 brightness-110"
                                style={{ backgroundImage: `url(${el})` }}
                            />
                            <img
                                src={el}
                                className="w-full h-auto aspect-[3/4] object-cover object-left-top rounded-lg gap-10 !m-0 !p-0 relative z-10 transition-transform duration-500 group-hover:scale-[1.02]"
                                height="400"
                                width="400"
                                alt="thumbnail"
                                loading="lazy"
                                decoding="async"
                            />
                        </motion.div>
                    ))}
                </div>
                <div className="grid gap-10">
                    {thirdPart.map((el, idx) => (
                        <motion.div
                            style={{ y: translateThird }}
                            key={"grid-3" + idx}
                            className="relative group will-change-transform"
                        >
                            <div
                                className="absolute inset-0 bg-cover bg-center blur-2xl opacity-0 group-hover:opacity-60 transition-opacity duration-500 -z-10 scale-105"
                                style={{ backgroundImage: `url(${el})` }}
                            />
                            <img
                                src={el}
                                className="w-full h-auto aspect-[3/4] object-cover object-left-top rounded-lg gap-10 !m-0 !p-0 relative z-10 transition-transform duration-500 group-hover:scale-[1.02]"
                                height="400"
                                width="400"
                                alt="thumbnail"
                                loading="lazy"
                                decoding="async"
                            />
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};
