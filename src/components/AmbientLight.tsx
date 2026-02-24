import { useRef, useEffect, useState } from "react";

interface AmbientColors {
    top: string;
    bottom: string;
    left: string;
    right: string;
}

interface AmbientLightProps {
    videoRef: React.RefObject<HTMLVideoElement | null>;
    intensity?: number; // 0–1, default 0.35
    blurRadius?: number; // px, default 60
    sampleInterval?: number; // ms, default 200 (~5fps)
}

function sampleEdgeColors(
    video: HTMLVideoElement,
    canvas: HTMLCanvasElement,
    ctx: CanvasRenderingContext2D
): AmbientColors {
    const w = 32; // tiny canvas for performance
    const h = 18;
    canvas.width = w;
    canvas.height = h;

    try {
        ctx.drawImage(video, 0, 0, w, h);
    } catch {
        // drawImage can fail if video is cross-origin or not ready
        return { top: "transparent", bottom: "transparent", left: "transparent", right: "transparent" };
    }

    const getAvg = (data: Uint8ClampedArray) => {
        let r = 0, g = 0, b = 0, count = 0;
        for (let i = 0; i < data.length; i += 4) {
            r += data[i];
            g += data[i + 1];
            b += data[i + 2];
            count++;
        }
        if (count === 0) return "transparent";
        return `${Math.round(r / count)}, ${Math.round(g / count)}, ${Math.round(b / count)}`;
    };

    // getImageData() throws SecurityError on tainted (cross-origin) canvas.
    // Wrap to prevent uncaught errors from crashing the React tree.
    try {
        const topData = ctx.getImageData(0, 0, w, 3).data;
        const bottomData = ctx.getImageData(0, h - 3, w, 3).data;
        const leftData = ctx.getImageData(0, 0, 3, h).data;
        const rightData = ctx.getImageData(w - 3, 0, 3, h).data;

        return {
            top: getAvg(topData),
            bottom: getAvg(bottomData),
            left: getAvg(leftData),
            right: getAvg(rightData),
        };
    } catch {
        // Canvas tainted by cross-origin video — gracefully degrade
        return { top: "transparent", bottom: "transparent", left: "transparent", right: "transparent" };
    }
}

export default function AmbientLight({
    videoRef,
    intensity = 0.35,
    blurRadius = 60,
    sampleInterval = 200,
}: AmbientLightProps) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
    const [colors, setColors] = useState<AmbientColors>({
        top: "transparent",
        bottom: "transparent",
        left: "transparent",
        right: "transparent",
    });

    useEffect(() => {
        const canvas = document.createElement("canvas");
        canvasRef.current = canvas;
        ctxRef.current = canvas.getContext("2d", { willReadFrequently: true });

        const interval = setInterval(() => {
            const video = videoRef.current;
            const ctx = ctxRef.current;
            if (!video || !ctx || video.paused || video.readyState < 2) return;

            const newColors = sampleEdgeColors(video, canvas, ctx);
            setColors(newColors);
        }, sampleInterval);

        return () => clearInterval(interval);
    }, [videoRef, sampleInterval]);

    const edgeStyle = (
        edge: "top" | "bottom" | "left" | "right",
        color: string
    ): React.CSSProperties => {
        const base: React.CSSProperties = {
            position: "absolute",
            pointerEvents: "none",
            zIndex: 0,
            transition: "box-shadow 0.6s ease, background 0.6s ease",
            borderRadius: "50%",
        };

        const spread = blurRadius;
        const size = edge === "top" || edge === "bottom" ? "100%" : `${spread * 2}px`;
        const height = edge === "top" || edge === "bottom" ? `${spread * 2}px` : "100%";

        const positions: Record<string, React.CSSProperties> = {
            top: { top: `-${spread * 0.5}px`, left: 0, right: 0, height },
            bottom: { bottom: `-${spread * 0.5}px`, left: 0, right: 0, height },
            left: { left: `-${spread * 0.5}px`, top: 0, bottom: 0, width: size },
            right: { right: `-${spread * 0.5}px`, top: 0, bottom: 0, width: size },
        };

        return {
            ...base,
            ...positions[edge],
            background: `radial-gradient(ellipse at ${edge === "left" ? "right" : edge === "right" ? "left" : "center"
                } ${edge === "top" ? "bottom" : edge === "bottom" ? "top" : "center"
                }, rgba(${color}, ${intensity}) 0%, transparent 70%)`,
            filter: `blur(${blurRadius}px)`,
        };
    };

    return (
        <>
            <div style={edgeStyle("top", colors.top)} />
            <div style={edgeStyle("bottom", colors.bottom)} />
            <div style={edgeStyle("left", colors.left)} />
            <div style={edgeStyle("right", colors.right)} />
        </>
    );
}
