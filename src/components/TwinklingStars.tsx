import { useEffect, useState } from "react";

type Star = {
    id: number;
    left: number;
    top: number;
    size: number;
    delay: number;
    duration: number;
};

const TwinklingStars = () => {
    const [stars, setStars] = useState<Star[]>([]);

    useEffect(() => {
        const starCount = 50;
        const newStars: Star[] = [];
        for (let i = 0; i < starCount; i++) {
            newStars.push({
                id: i,
                left: Math.random() * 100,
                top: Math.random() * 100,
                size: Math.random() * 2 + 1, // 1px to 3px
                delay: Math.random() * 5,
                duration: 3 + Math.random() * 4, // 3s to 7s cycle
            });
        }
        setStars(newStars);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
            {stars.map((star) => (
                <div
                    key={star.id}
                    className="absolute rounded-full bg-white opacity-20 animate-twinkle"
                    style={{
                        left: `${star.left}%`,
                        top: `${star.top}%`,
                        width: `${star.size}px`,
                        height: `${star.size}px`,
                        animationDelay: `${star.delay}s`,
                        animationDuration: `${star.duration}s`,
                    }}
                />
            ))}
        </div>
    );
};

export default TwinklingStars;
