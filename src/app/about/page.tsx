"use client";

import Link from "next/link";
import ParticleCanvas from "@/components/ParticleCanvas";

export default function AboutPage() {
    const values = [
        {
            title: "Revenue First",
            description: "Every decision we make is measured by its impact on your bottom line—not aesthetics alone.",
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                </svg>
            ),
        },
        {
            title: "Speed Wins",
            description: "Fast response times close deals. We engineer systems that respond to leads in seconds, not hours.",
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8Z" />
                </svg>
            ),
        },
        {
            title: "Automation Over Headcount",
            description: "We replace manual processes with intelligent systems so you can scale without scaling your team.",
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="6" width="20" height="12" rx="2" />
                    <path d="M12 12h.01" />
                    <path d="M17 12h.01" />
                    <path d="M7 12h.01" />
                </svg>
            ),
        },
        {
            title: "Continuous Optimization",
            description: "Launch is just the start. We monitor, test, and refine your system to improve results every month.",
            icon: (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                    <polyline points="22 2 22 8 16 8" />
                </svg>
            ),
        },
    ];

    const stats = [
        { value: "50+", label: "Businesses Served" },
        { value: "3.2x", label: "Average ROI Increase" },
        { value: "24/7", label: "AI Availability" },
        { value: "<5s", label: "Lead Response Time" },
    ];

    return (
        <div style={{ background: "var(--bg-primary)", minHeight: "100vh", position: "relative", overflow: "hidden" }}>
            {/* Background effects */}
            <div className="gradient-mesh" />
            <div
                className="gradient-mesh-orb"
                style={{
                    width: 500, height: 500,
                    background: "radial-gradient(circle, rgba(37,99,235,0.18) 0%, transparent 70%)",
                    top: "15%", left: "10%", animationDelay: "-3s",
                }}
            />
            <div
                className="gradient-mesh-orb"
                style={{
                    width: 400, height: 400,
                    background: "radial-gradient(circle, rgba(6,182,212,0.15) 0%, transparent 70%)",
                    top: "50%", right: "5%", animationDelay: "-7s",
                }}
            />
            <div
                className="gradient-mesh-orb"
                style={{
                    width: 350, height: 350,
                    background: "radial-gradient(circle, rgba(37,99,235,0.1) 0%, transparent 70%)",
                    bottom: "10%", left: "40%", animationDelay: "-11s",
                }}
            />
            <div
                style={{
                    position: "absolute", inset: 0,
                    backgroundImage: "radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)",
                    backgroundSize: "40px 40px", zIndex: 1, pointerEvents: "none",
                }}
            />
            <ParticleCanvas />

            {/* Navbar */}
            <nav
                style={{
                    position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
                    padding: "14px 32px",
                    background: "rgba(11, 15, 20, 0.85)",
                    backdropFilter: "blur(20px)",
                    WebkitBackdropFilter: "blur(20px)",
                    borderBottom: "1px solid rgba(255,255,255,0.06)",
                }}
            >
                <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", color: "#fff", fontWeight: 700, fontSize: "1.3rem" }}>
                        <span style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg, #2563EB, #06B6D4)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1rem", fontWeight: 800 }}>CL</span>
                        <span>Close<span style={{ color: "#06B6D4" }}>Loop</span></span>
                    </Link>
                    <Link href="/" style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none", fontSize: "0.9rem", fontWeight: 500 }}>
                        ← Back to Home
                    </Link>
                </div>
            </nav>

            {/* Hero */}
            <section style={{ position: "relative", paddingTop: 160, paddingBottom: 60, textAlign: "center", zIndex: 2 }}>
                <div style={{ position: "relative", zIndex: 2, padding: "0 24px" }}>
                    <span
                        style={{
                            display: "inline-flex", alignItems: "center", gap: 8,
                            padding: "8px 20px", borderRadius: 9999,
                            background: "rgba(6,182,212,0.08)", border: "1px solid rgba(6,182,212,0.2)",
                            fontSize: "0.8rem", fontWeight: 600, color: "#06B6D4",
                            marginBottom: 24, letterSpacing: "0.05em",
                        }}
                    >
                        About Us
                    </span>
                    <h1
                        className="text-glow"
                        style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 800, lineHeight: 1.1, marginBottom: 16, letterSpacing: "-0.02em" }}
                    >
                        We Build Systems That{" "}
                        <span className="text-gradient">Close the Loop</span>
                    </h1>
                    <p style={{ fontSize: "clamp(1rem, 2.5vw, 1.15rem)", color: "rgba(255,255,255,0.6)", lineHeight: 1.7, maxWidth: 600, margin: "0 auto" }}>
                        CloseLoop Growth Systems was founded on a simple belief: service businesses
                        shouldn&apos;t lose customers because of slow response times and broken follow-up processes.
                    </p>
                </div>
            </section>

            {/* Stats */}
            <section style={{ position: "relative", zIndex: 2, padding: "0 24px 80px" }}>
                <div
                    style={{
                        maxWidth: 900, margin: "0 auto",
                        display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 24,
                    }}
                >
                    {stats.map((stat, i) => (
                        <div
                            key={i}
                            className="glass-card"
                            style={{ padding: "32px 24px", textAlign: "center" }}
                        >
                            <div
                                style={{
                                    fontSize: "2rem", fontWeight: 800,
                                    background: "var(--accent-gradient)",
                                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                                    marginBottom: 6,
                                }}
                            >
                                {stat.value}
                            </div>
                            <div style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.45)", fontWeight: 500 }}>
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Our Story */}
            <section style={{ position: "relative", zIndex: 2, padding: "0 24px 100px" }}>
                <div style={{ maxWidth: 720, margin: "0 auto" }}>
                    <span className="section-label" style={{ justifyContent: "center", display: "flex" }}>Our Story</span>
                    <h2 style={{ fontSize: "clamp(1.6rem, 4vw, 2.4rem)", fontWeight: 700, textAlign: "center", marginBottom: 32, lineHeight: 1.15 }}>
                        From Agency Frustration to{" "}
                        <span className="text-gradient">Automated Growth</span>
                    </h2>
                    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                        {[
                            "We saw the same pattern everywhere: businesses spending thousands on beautiful websites that didn't convert. Leads pouring in but nobody picking up the phone. Follow-up sequences that never got built.",
                            "So we asked a different question: What if we built the entire system—from first click to booked appointment—as one integrated machine?",
                            "That's CloseLoop. We combine conversion-optimized websites with AI voice agents and automated follow-up to create a seamless pipeline that captures, qualifies, and books leads 24/7—without adding staff.",
                            "Today, we serve service businesses across healthcare, real estate, home services, and consulting—helping them book more appointments, respond faster, and grow predictably."
                        ].map((text, i) => (
                            <p key={i} style={{ fontSize: "1.05rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.8, margin: 0 }}>
                                {text}
                            </p>
                        ))}
                    </div>
                </div>
            </section>

            {/* Values */}
            <section style={{ position: "relative", zIndex: 2, padding: "0 24px 100px" }}>
                <div style={{ maxWidth: 960, margin: "0 auto" }}>
                    <span className="section-label" style={{ justifyContent: "center", display: "flex" }}>What We Believe</span>
                    <h2 style={{ fontSize: "clamp(1.6rem, 4vw, 2.4rem)", fontWeight: 700, textAlign: "center", marginBottom: 48, lineHeight: 1.15 }}>
                        Our Core <span className="text-gradient">Values</span>
                    </h2>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 24 }}>
                        {values.map((val, i) => (
                            <div key={i} className="glass-card" style={{ padding: "36px 28px" }}>
                                <div
                                    style={{
                                        width: 52, height: 52, borderRadius: 12,
                                        background: "rgba(6,182,212,0.08)", border: "1px solid rgba(6,182,212,0.15)",
                                        display: "flex", alignItems: "center", justifyContent: "center",
                                        marginBottom: 20,
                                    }}
                                >
                                    {val.icon}
                                </div>
                                <h3 style={{ fontSize: "1.15rem", fontWeight: 700, color: "#fff", marginBottom: 10 }}>{val.title}</h3>
                                <p style={{ fontSize: "0.92rem", color: "rgba(255,255,255,0.55)", lineHeight: 1.7, margin: 0 }}>{val.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section style={{ position: "relative", zIndex: 2, padding: "0 24px 120px", textAlign: "center" }}>
                <h2 style={{ fontSize: "clamp(1.6rem, 4vw, 2.4rem)", fontWeight: 700, marginBottom: 16 }}>
                    Ready to <span className="text-gradient">Close the Loop?</span>
                </h2>
                <p style={{ fontSize: "1.05rem", color: "rgba(255,255,255,0.55)", maxWidth: 480, margin: "0 auto 36px", lineHeight: 1.7 }}>
                    Let&apos;s build a system that turns your traffic into booked appointments on autopilot.
                </p>
                <Link href="/contact" className="btn-primary btn-pulse" style={{ padding: "18px 44px", fontSize: "1.05rem" }}>
                    Book a Strategy Call
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                </Link>
            </section>

            {/* Footer */}
            <footer
                style={{
                    borderTop: "1px solid var(--border-subtle)",
                    background: "rgba(16, 21, 28, 0.5)",
                    position: "relative", zIndex: 3,
                }}
            >
                <div style={{ maxWidth: 1280, margin: "0 auto", padding: "48px 24px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <span style={{ width: 32, height: 32, borderRadius: 8, background: "linear-gradient(135deg, #2563EB, #06B6D4)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.8rem", fontWeight: 800, color: "#fff" }}>CL</span>
                        <span style={{ fontWeight: 700, color: "#fff", fontSize: "1.1rem" }}>Close<span style={{ color: "#06B6D4" }}>Loop</span></span>
                    </div>
                    <p style={{ color: "rgba(255,255,255,0.25)", fontSize: "0.8rem", margin: 0 }}>
                        © {new Date().getFullYear()} CloseLoop Growth Systems. All rights reserved.
                    </p>
                </div>
            </footer>
        </div>
    );
}
