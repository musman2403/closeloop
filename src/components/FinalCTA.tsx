"use client";

export default function FinalCTA() {
    return (
        <section
            id="final-cta"
            style={{
                position: "relative",
                overflow: "hidden",
            }}
        >
            {/* Gradient Mesh */}
            <div className="gradient-mesh" />
            <div
                className="gradient-mesh-orb"
                style={{
                    width: 500,
                    height: 500,
                    background:
                        "radial-gradient(circle, rgba(37,99,235,0.25) 0%, transparent 70%)",
                    top: "40%",
                    left: "30%",
                    animationDelay: "-4s",
                }}
            />
            <div
                className="gradient-mesh-orb"
                style={{
                    width: 400,
                    height: 400,
                    background:
                        "radial-gradient(circle, rgba(6,182,212,0.2) 0%, transparent 70%)",
                    top: "20%",
                    right: "10%",
                    animationDelay: "-8s",
                }}
            />

            <div
                className="section"
                style={{
                    position: "relative",
                    zIndex: 2,
                    textAlign: "center",
                    padding: "140px 24px",
                }}
            >
                <span className="section-label reveal" style={{ justifyContent: "center" }}>
                    Get Started
                </span>
                <h2
                    className="section-title reveal reveal-delay-1 text-glow"
                    style={{
                        fontSize: "clamp(2rem, 5vw, 3.5rem)",
                        textAlign: "center",
                        maxWidth: 700,
                        margin: "0 auto 20px",
                    }}
                >
                    Stop Losing Leads to{" "}
                    <span className="text-gradient">Slow Response Times</span>
                </h2>
                <p
                    className="section-subtitle reveal reveal-delay-2"
                    style={{
                        margin: "0 auto 48px",
                        textAlign: "center",
                        maxWidth: 560,
                    }}
                >
                    Install a system that captures, qualifies, and books customers
                    automatically—day and night.
                </p>

                <div
                    className="reveal reveal-delay-3"
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 16,
                        flexWrap: "wrap",
                    }}
                >
                    <a href="/contact" className="btn-primary btn-pulse" style={{ padding: "18px 44px", fontSize: "1.05rem" }}>
                        Book a Strategy Call
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </a>
                    <a href="/contact" className="btn-secondary" style={{ padding: "18px 44px", fontSize: "1.05rem" }}>
                        See Live Demo
                    </a>
                </div>
            </div>
        </section>
    );
}
