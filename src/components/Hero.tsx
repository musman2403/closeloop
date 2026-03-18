"use client";

export default function Hero() {
    return (
        <section
            id="hero"
            style={{
                position: "relative",
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
                paddingTop: 100,
            }}
        >
            {/* Animated Gradient Mesh Background */}
            <div className="gradient-mesh" />
            <div
                className="gradient-mesh-orb"
                style={{
                    width: 400,
                    height: 400,
                    background: "radial-gradient(circle, rgba(37,99,235,0.3) 0%, transparent 70%)",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    animationDelay: "-3s",
                }}
            />

            {/* Grid pattern overlay */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    backgroundImage:
                        "radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)",
                    backgroundSize: "40px 40px",
                    zIndex: 1,
                }}
            />

            {/* Content */}
            <div
                style={{
                    position: "relative",
                    zIndex: 2,
                    textAlign: "center",
                    maxWidth: 860,
                    padding: "0 24px",
                }}
            >
                {/* Badge */}
                <div
                    className="reveal"
                    style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                        padding: "8px 20px",
                        borderRadius: 9999,
                        background: "rgba(6, 182, 212, 0.08)",
                        border: "1px solid rgba(6, 182, 212, 0.2)",
                        fontSize: "0.8rem",
                        fontWeight: 600,
                        color: "#06B6D4",
                        marginBottom: 32,
                        letterSpacing: "0.05em",
                    }}
                >
                    <span
                        style={{
                            width: 8,
                            height: 8,
                            borderRadius: "50%",
                            background: "#06B6D4",
                            boxShadow: "0 0 12px rgba(6,182,212,0.6)",
                            animation: "pulse-glow 2s infinite",
                        }}
                    />
                    AI-Powered Growth Systems
                </div>

                {/* Headline */}
                <h1
                    className="reveal reveal-delay-1 text-glow"
                    style={{
                        fontSize: "clamp(2.4rem, 6vw, 4.2rem)",
                        fontWeight: 800,
                        lineHeight: 1.08,
                        marginBottom: 24,
                        letterSpacing: "-0.02em",
                    }}
                >
                    Turn Every Click and Call
                    <br />
                    Into a{" "}
                    <span className="text-gradient">Booked Customer</span>
                </h1>

                {/* Subheadline */}
                <p
                    className="reveal reveal-delay-2"
                    style={{
                        fontSize: "clamp(1rem, 2.5vw, 1.25rem)",
                        color: "rgba(255,255,255,0.65)",
                        lineHeight: 1.7,
                        maxWidth: 620,
                        margin: "0 auto 40px",
                    }}
                >
                    We build high-conversion websites paired with AI voice agents that
                    answer, qualify, and schedule leads 24/7.{" "}
                    <span style={{ color: "#fff", fontWeight: 600 }}>
                        No missed calls. No lost revenue.
                    </span>
                </p>

                {/* CTAs */}
                <div
                    className="reveal reveal-delay-3"
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 16,
                        flexWrap: "wrap",
                        marginBottom: 56,
                    }}
                >
                    <a href="/contact" className="btn-primary btn-pulse">
                        Get My Conversion System
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </a>
                    <a href="#mechanism" className="btn-secondary">
                        See How It Works
                    </a>
                </div>

                {/* Proof Strip */}
                <div
                    className="reveal reveal-delay-4"
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 32,
                        flexWrap: "wrap",
                        fontSize: "0.85rem",
                        color: "rgba(255,255,255,0.45)",
                        fontWeight: 500,
                    }}
                >
                    {["More booked calls", "Faster response time", "Higher close rates"].map(
                        (item, i) => (
                            <span
                                key={i}
                                style={{ display: "flex", alignItems: "center", gap: 8 }}
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M20 6L9 17l-5-5" />
                                </svg>
                                {item}
                            </span>
                        )
                    )}
                </div>
            </div>

            {/* Bottom gradient fade */}
            <div
                style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: 120,
                    background:
                        "linear-gradient(to top, var(--bg-primary), transparent)",
                    zIndex: 2,
                }}
            />
        </section>
    );
}
