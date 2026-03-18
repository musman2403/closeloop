"use client";

import { useState } from "react";
import Link from "next/link";
import ParticleCanvas from "@/components/ParticleCanvas";

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        company: "",
        message: "",
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <div style={{ background: "var(--bg-primary)", minHeight: "100vh", position: "relative", overflow: "hidden" }}>
            {/* Full-page gradient mesh background */}
            <div className="gradient-mesh" />
            <div
                className="gradient-mesh-orb"
                style={{
                    width: 500,
                    height: 500,
                    background: "radial-gradient(circle, rgba(37,99,235,0.2) 0%, transparent 70%)",
                    top: "30%",
                    left: "20%",
                    animationDelay: "-4s",
                }}
            />
            <div
                className="gradient-mesh-orb"
                style={{
                    width: 450,
                    height: 450,
                    background: "radial-gradient(circle, rgba(6,182,212,0.15) 0%, transparent 70%)",
                    top: "60%",
                    right: "10%",
                    animationDelay: "-8s",
                }}
            />
            <div
                className="gradient-mesh-orb"
                style={{
                    width: 350,
                    height: 350,
                    background: "radial-gradient(circle, rgba(37,99,235,0.12) 0%, transparent 70%)",
                    bottom: "10%",
                    left: "50%",
                    animationDelay: "-12s",
                }}
            />

            {/* Dot grid overlay */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    backgroundImage: "radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)",
                    backgroundSize: "40px 40px",
                    zIndex: 1,
                    pointerEvents: "none",
                }}
            />

            {/* Interactive Particle Canvas */}
            <ParticleCanvas />

            {/* Navbar */}
            <nav
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    right: 0,
                    zIndex: 100,
                    padding: "14px 32px",
                    background: "rgba(11, 15, 20, 0.85)",
                    backdropFilter: "blur(20px)",
                    WebkitBackdropFilter: "blur(20px)",
                    borderBottom: "1px solid rgba(255,255,255,0.06)",
                }}
            >
                <div
                    style={{
                        maxWidth: 1280,
                        margin: "0 auto",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                    }}
                >
                    <Link
                        href="/"
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                            textDecoration: "none",
                            color: "#fff",
                            fontWeight: 700,
                            fontSize: "1.3rem",
                        }}
                    >
                        <span
                            style={{
                                width: 36,
                                height: 36,
                                borderRadius: 10,
                                background: "linear-gradient(135deg, #2563EB, #06B6D4)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: "1rem",
                                fontWeight: 800,
                            }}
                        >
                            CL
                        </span>
                        <span>
                            Close<span style={{ color: "#06B6D4" }}>Loop</span>
                        </span>
                    </Link>
                    <Link
                        href="/"
                        style={{
                            color: "rgba(255,255,255,0.7)",
                            textDecoration: "none",
                            fontSize: "0.9rem",
                            fontWeight: 500,
                        }}
                    >
                        ← Back to Home
                    </Link>
                </div>
            </nav>

            {/* Hero */}
            <section
                style={{
                    position: "relative",
                    paddingTop: 160,
                    paddingBottom: 40,
                    textAlign: "center",
                    zIndex: 2,
                }}
            >
                <div style={{ position: "relative", zIndex: 2, padding: "0 24px" }}>
                    <span
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 8,
                            padding: "8px 20px",
                            borderRadius: 9999,
                            background: "rgba(6,182,212,0.08)",
                            border: "1px solid rgba(6,182,212,0.2)",
                            fontSize: "0.8rem",
                            fontWeight: 600,
                            color: "#06B6D4",
                            marginBottom: 24,
                            letterSpacing: "0.05em",
                        }}
                    >
                        Let&apos;s Talk
                    </span>
                    <h1
                        className="text-glow"
                        style={{
                            fontSize: "clamp(2rem, 5vw, 3.5rem)",
                            fontWeight: 800,
                            lineHeight: 1.1,
                            marginBottom: 16,
                            letterSpacing: "-0.02em",
                        }}
                    >
                        Book a{" "}
                        <span className="text-gradient">Strategy Call</span>
                    </h1>
                    <p
                        style={{
                            fontSize: "clamp(1rem, 2.5vw, 1.15rem)",
                            color: "rgba(255,255,255,0.6)",
                            lineHeight: 1.7,
                            maxWidth: 520,
                            margin: "0 auto",
                        }}
                    >
                        Tell us about your business and we&apos;ll show you how to turn more traffic into booked appointments.
                    </p>
                </div>
            </section>

            {/* Form Section */}
            <section
                style={{
                    maxWidth: 640,
                    margin: "0 auto",
                    padding: "40px 24px 120px",
                    position: "relative",
                    zIndex: 3,
                }}
            >
                {submitted ? (
                    /* Success State */
                    <div
                        style={{
                            textAlign: "center",
                            padding: "60px 40px",
                            background: "var(--bg-card)",
                            backdropFilter: "blur(20px)",
                            border: "1px solid rgba(6,182,212,0.2)",
                            borderRadius: "var(--radius-lg)",
                        }}
                    >
                        <div
                            style={{
                                width: 64,
                                height: 64,
                                borderRadius: "50%",
                                background: "rgba(6,182,212,0.1)",
                                border: "1px solid rgba(6,182,212,0.3)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                margin: "0 auto 24px",
                            }}
                        >
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20 6L9 17l-5-5" />
                            </svg>
                        </div>
                        <h2 style={{ fontSize: "1.6rem", fontWeight: 700, marginBottom: 12 }}>
                            We&apos;ll Be in Touch!
                        </h2>
                        <p style={{ color: "rgba(255,255,255,0.6)", lineHeight: 1.7, marginBottom: 32 }}>
                            Thanks, {formData.name || "there"}! Our team will reach out within 24 hours to schedule your strategy call.
                        </p>
                        <Link href="/" className="btn-secondary">
                            ← Back to Home
                        </Link>
                    </div>
                ) : (
                    /* Form */
                    <form
                        onSubmit={handleSubmit}
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: 20,
                            padding: "48px 36px",
                            background: "var(--bg-card)",
                            backdropFilter: "blur(20px)",
                            border: "1px solid var(--border-subtle)",
                            borderRadius: "var(--radius-lg)",
                        }}
                    >
                        {/* Name + Email row */}
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
                            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                                <label htmlFor="name" style={{ fontSize: "0.85rem", fontWeight: 600, color: "rgba(255,255,255,0.7)" }}>
                                    Full Name *
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="John Smith"
                                    style={inputStyle}
                                />
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                                <label htmlFor="email" style={{ fontSize: "0.85rem", fontWeight: 600, color: "rgba(255,255,255,0.7)" }}>
                                    Email Address *
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="john@company.com"
                                    style={inputStyle}
                                />
                            </div>
                        </div>

                        {/* Phone + Company row */}
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
                            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                                <label htmlFor="phone" style={{ fontSize: "0.85rem", fontWeight: 600, color: "rgba(255,255,255,0.7)" }}>
                                    Phone Number
                                </label>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="+1 (555) 000-0000"
                                    style={inputStyle}
                                />
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                                <label htmlFor="company" style={{ fontSize: "0.85rem", fontWeight: 600, color: "rgba(255,255,255,0.7)" }}>
                                    Company Name
                                </label>
                                <input
                                    type="text"
                                    id="company"
                                    name="company"
                                    value={formData.company}
                                    onChange={handleChange}
                                    placeholder="Your Business LLC"
                                    style={inputStyle}
                                />
                            </div>
                        </div>

                        {/* Message */}
                        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                            <label htmlFor="message" style={{ fontSize: "0.85rem", fontWeight: 600, color: "rgba(255,255,255,0.7)" }}>
                                How can we help? *
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                required
                                rows={5}
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Tell us about your business, your goals, and any challenges you're facing with lead generation..."
                                style={{
                                    ...inputStyle,
                                    resize: "vertical" as const,
                                    minHeight: 120,
                                }}
                            />
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            className="btn-primary btn-pulse"
                            style={{
                                width: "100%",
                                marginTop: 8,
                                fontSize: "1.05rem",
                                padding: "18px 36px",
                                border: "none",
                            }}
                        >
                            Send My Request
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </button>

                        <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.35)", textAlign: "center", margin: 0 }}>
                            We typically respond within 24 hours. No spam, ever.
                        </p>
                    </form>
                )}
            </section>

            {/* Footer */}
            <footer
                style={{
                    borderTop: "1px solid var(--border-subtle)",
                    background: "rgba(16, 21, 28, 0.5)",
                    position: "relative",
                    zIndex: 3,
                }}
            >
                <div
                    style={{
                        maxWidth: 1280,
                        margin: "0 auto",
                        padding: "48px 24px",
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 24,
                    }}
                >
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <span
                            style={{
                                width: 32,
                                height: 32,
                                borderRadius: 8,
                                background: "linear-gradient(135deg, #2563EB, #06B6D4)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: "0.8rem",
                                fontWeight: 800,
                                color: "#fff",
                            }}
                        >
                            CL
                        </span>
                        <span style={{ fontWeight: 700, color: "#fff", fontSize: "1.1rem" }}>
                            Close<span style={{ color: "#06B6D4" }}>Loop</span>
                        </span>
                    </div>
                    <p style={{ color: "rgba(255,255,255,0.25)", fontSize: "0.8rem", margin: 0 }}>
                        © {new Date().getFullYear()} CloseLoop Growth Systems. All rights reserved.
                    </p>
                </div>
            </footer>
        </div>
    );
}

const inputStyle: React.CSSProperties = {
    padding: "14px 16px",
    fontSize: "0.95rem",
    color: "#fff",
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 10,
    outline: "none",
    transition: "border-color 0.3s ease, box-shadow 0.3s ease",
    fontFamily: "inherit",
};
