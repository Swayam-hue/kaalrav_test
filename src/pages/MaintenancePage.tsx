import React from "react";
import InstagramIcon from "../components/ui/instagram-icon";
import FacebookIcon from "../components/ui/facebook-icon";

const IK_RANDOM = "https://ik.imagekit.io/aursh/assets/random";
const logo = `${IK_RANDOM}/KAALRAV%20_26_footer.webp`;

const MaintenancePage: React.FC = () => {
    return (
        <div
            style={{
                minHeight: "100vh",
                background: "#0b0b0b",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "Geist Mono, monospace",
                padding: "2rem",
                position: "relative",
                overflow: "hidden",
            }}
        >
            {/* Ambient glow */}
            <div
                style={{
                    position: "absolute",
                    top: "30%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    width: "500px",
                    height: "500px",
                    borderRadius: "50%",
                    background:
                        "radial-gradient(circle, rgba(212,175,55,0.08) 0%, transparent 70%)",
                    pointerEvents: "none",
                }}
            />

            {/* Logo */}
            <img
                src={logo}
                alt="Kaalrav Logo"
                style={{
                    height: "140px",
                    objectFit: "contain",
                    marginBottom: "0.5rem",
                    filter: "drop-shadow(0 0 20px rgba(212,175,55,0.3))",
                    animation: "maintenanceFloat 4s ease-in-out infinite",
                }}
            />

            {/* Year tag */}
            <span
                style={{
                    color: "#c9a84c",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    letterSpacing: "0.25em",
                    marginBottom: "2.5rem",
                    textShadow: "0 0 8px rgba(201,168,76,0.4)",
                }}
            >
                2026
            </span>

            {/* Main heading */}
            <h1
                style={{
                    color: "#efebdd",
                    fontSize: "clamp(1.4rem, 4vw, 2.2rem)",
                    fontWeight: 700,
                    textAlign: "center",
                    margin: "0 0 0.75rem 0",
                    letterSpacing: "0.04em",
                    lineHeight: 1.3,
                }}
            >
                Website is Under{" "}
                <span
                    style={{
                        color: "#d4af37",
                        textShadow: "0 0 20px rgba(212,175,55,0.4)",
                    }}
                >
                    Maintenance
                </span>
            </h1>

            {/* Sub-text */}
            <p
                style={{
                    color: "#b8b3a5",
                    fontSize: "clamp(0.85rem, 2vw, 1rem)",
                    textAlign: "center",
                    maxWidth: "440px",
                    lineHeight: 1.6,
                    margin: "0 0 3rem 0",
                }}
            >
                We're making some improvements. We'll be back shortly
                <span className="maintenance-dots">...</span>
            </p>

            {/* Divider */}
            <div
                style={{
                    width: "60px",
                    height: "2px",
                    background:
                        "linear-gradient(90deg, transparent, #d4af37, transparent)",
                    marginBottom: "2rem",
                }}
            />

            {/* Social section */}
            <p
                style={{
                    color: "#b8b3a5",
                    fontSize: "clamp(0.8rem, 1.8vw, 0.95rem)",
                    textAlign: "center",
                    marginBottom: "1.25rem",
                    letterSpacing: "0.03em",
                }}
            >
                Meanwhile, check out our social handles
            </p>

            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "2rem",
                }}
            >
                <a
                    href="https://www.instagram.com/kaalrav"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: "0.5rem",
                        textDecoration: "none",
                        transition: "transform 0.2s ease",
                    }}
                    onMouseEnter={(e) =>
                        (e.currentTarget.style.transform = "scale(1.1)")
                    }
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                >
                    <InstagramIcon size={36} color="#efebdd" />
                    <span
                        style={{
                            color: "#b8b3a5",
                            fontSize: "0.7rem",
                            letterSpacing: "0.1em",
                            textTransform: "uppercase",
                        }}
                    >
                        Instagram
                    </span>
                </a>

                <a
                    href="https://www.facebook.com/kaalravsmit/"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: "0.5rem",
                        textDecoration: "none",
                        transition: "transform 0.2s ease",
                    }}
                    onMouseEnter={(e) =>
                        (e.currentTarget.style.transform = "scale(1.1)")
                    }
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                >
                    <FacebookIcon size={36} color="#efebdd" />
                    <span
                        style={{
                            color: "#b8b3a5",
                            fontSize: "0.7rem",
                            letterSpacing: "0.1em",
                            textTransform: "uppercase",
                        }}
                    >
                        Facebook
                    </span>
                </a>
            </div>

            {/* Keyframes */}
            <style>{`
        @keyframes maintenanceFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .maintenance-dots {
          display: inline-block;
          animation: dotPulse 1.5s ease-in-out infinite;
        }
        @keyframes dotPulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
      `}</style>
        </div>
    );
};

export default MaintenancePage;
