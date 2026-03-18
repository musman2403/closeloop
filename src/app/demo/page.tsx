"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import ParticleCanvas from "@/components/ParticleCanvas";

export default function DemoPage() {
    useScrollReveal();

    const qualificationQuestions = [
        "What industry are you in?",
        "How many leads/calls do you get per month?",
        "What's your biggest growth bottleneck?",
        "What's your target monthly booking volume?",
    ];

    const trustSignals = [
        { value: "50+", label: "Businesses Served" },
        { value: "3.2x", label: "Average ROI" },
        { value: "<24hr", label: "Response Time" },
        { value: "100%", label: "Custom Solutions" },
    ];

    return (
        <>
            <Navbar />
            <main style={{ background: "var(--bg-primary)", position: "relative", overflow: "hidden" }}>
                <div className="gradient-mesh" />
                <div className="gradient-mesh-orb" style={{ width: 500, height: 500, background: "radial-gradient(circle, rgba(37,99,235,0.18) 0%, transparent 70%)", top: "20%", left: "15%", animationDelay: "-4s" }} />
                <div className="gradient-mesh-orb" style={{ width: 400, height: 400, background: "radial-gradient(circle, rgba(6,182,212,0.15) 0%, transparent 70%)", top: "55%", right: "10%", animationDelay: "-8s" }} />
                <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)", backgroundSize: "40px 40px", zIndex: 1, pointerEvents: "none" }} />
                <ParticleCanvas />

                {/* Hero */}
                <section style={{ position: "relative", zIndex: 2, paddingTop: 140, paddingBottom: 40, textAlign: "center" }}>
                    <div style={{ padding: "0 24px", maxWidth: 700, margin: "0 auto" }}>
                        <span className="section-label reveal" style={{ justifyContent: "center" }}>Book a Demo</span>
                        <h1 className="section-title reveal reveal-delay-1 text-glow" style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", textAlign: "center" }}>
                            See Your <span className="text-gradient">Growth System</span> in Action
                        </h1>
                        <p className="section-subtitle reveal reveal-delay-2" style={{ margin: "0 auto", textAlign: "center" }}>
                            Get a personalized walkthrough of how CloseLoop can automate your lead capture, qualification, and booking process.
                        </p>
                    </div>
                </section>

                {/* Trust Strip */}
                <section style={{ position: "relative", zIndex: 2, padding: "40px 24px 60px" }}>
                    <div style={{ maxWidth: 800, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 16 }}>
                        {trustSignals.map((t, i) => (
                            <div key={i} className="reveal" style={{ textAlign: "center", padding: "20px 12px" }}>
                                <div style={{ fontSize: "1.6rem", fontWeight: 800, background: "var(--accent-gradient)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{t.value}</div>
                                <div style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.4)", fontWeight: 500, marginTop: 2 }}>{t.label}</div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Main Content: What to Expect + Form */}
                <section style={{ position: "relative", zIndex: 3, padding: "0 24px 120px" }}>
                    <div style={{ maxWidth: 1000, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 40, alignItems: "start" }}>
                        {/* Left: What to expect */}
                        <div className="reveal">
                            <h2 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: 28 }}>
                                What to Expect on Your Call
                            </h2>
                            {[
                                { title: "Audit Your Current Setup", desc: "We'll review your website, lead flow, and follow-up process to find gaps." },
                                { title: "Custom Growth Blueprint", desc: "You'll get a tailored strategy showing exactly how to increase bookings." },
                                { title: "Live System Demo", desc: "See our AI agent, automation flows, and conversion tools in action." },
                                { title: "Clear Next Steps", desc: "Walk away with a defined action plan—whether you work with us or not." },
                            ].map((item, i) => (
                                <div key={i} style={{ display: "flex", gap: 16, marginBottom: 24 }}>
                                    <div style={{ width: 36, height: 36, borderRadius: 10, background: "rgba(6,182,212,0.08)", border: "1px solid rgba(6,182,212,0.15)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: "0.85rem", fontWeight: 700, color: "#06B6D4" }}>
                                        {i + 1}
                                    </div>
                                    <div>
                                        <h3 style={{ fontSize: "1rem", fontWeight: 600, marginBottom: 4 }}>{item.title}</h3>
                                        <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.9rem", lineHeight: 1.6, margin: 0 }}>{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                            <div style={{ marginTop: 32, padding: "20px 24px", borderLeft: "3px solid #06B6D4", background: "rgba(6,182,212,0.03)", borderRadius: "0 var(--radius-sm) var(--radius-sm) 0" }}>
                                <p style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.6, margin: 0 }}>
                                    <strong style={{ color: "#fff" }}>No pressure, no obligation.</strong> Even if we&apos;re not the right fit, you&apos;ll walk away with actionable insights for your growth.
                                </p>
                            </div>
                        </div>

                        {/* Right: Form */}
                        <div className="reveal reveal-delay-1">
                            <form
                                onSubmit={(e) => e.preventDefault()}
                                style={{ display: "flex", flexDirection: "column", gap: 18, padding: "40px 32px", background: "var(--bg-card)", backdropFilter: "blur(20px)", border: "1px solid var(--border-subtle)", borderRadius: "var(--radius-lg)" }}
                            >
                                <h3 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: 4 }}>Book Your Free Strategy Call</h3>
                                <p style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.4)", margin: "0 0 8px" }}>Fill out the form and we&apos;ll reach out within 24 hours.</p>

                                {[
                                    { label: "Full Name *", type: "text", placeholder: "John Smith" },
                                    { label: "Email *", type: "email", placeholder: "john@company.com" },
                                    { label: "Phone", type: "tel", placeholder: "+1 (555) 000-0000" },
                                    { label: "Company", type: "text", placeholder: "Your Business LLC" },
                                ].map((field, i) => (
                                    <div key={i} style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                                        <label style={{ fontSize: "0.82rem", fontWeight: 600, color: "rgba(255,255,255,0.65)" }}>{field.label}</label>
                                        <input type={field.type} placeholder={field.placeholder} style={{ padding: "12px 14px", fontSize: "0.92rem", color: "#fff", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, outline: "none", fontFamily: "inherit" }} />
                                    </div>
                                ))}

                                <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                                    <label style={{ fontSize: "0.82rem", fontWeight: 600, color: "rgba(255,255,255,0.65)" }}>Industry *</label>
                                    <select style={{ padding: "12px 14px", fontSize: "0.92rem", color: "rgba(255,255,255,0.6)", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, outline: "none", fontFamily: "inherit" }}>
                                        <option value="">Select your industry</option>
                                        <option value="healthcare">Healthcare / Clinics</option>
                                        <option value="real-estate">Real Estate</option>
                                        <option value="home-services">Home Services</option>
                                        <option value="consulting">Consulting / Professional</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>

                                <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                                    <label style={{ fontSize: "0.82rem", fontWeight: 600, color: "rgba(255,255,255,0.65)" }}>Biggest challenge? *</label>
                                    <textarea rows={3} placeholder="Tell us about your growth goals and current challenges..." style={{ padding: "12px 14px", fontSize: "0.92rem", color: "#fff", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, outline: "none", fontFamily: "inherit", resize: "vertical" as const }} />
                                </div>

                                <button type="submit" className="btn-primary btn-pulse" style={{ width: "100%", marginTop: 8, border: "none", padding: "16px", fontSize: "1rem" }}>
                                    Book My Free Strategy Call
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                                </button>
                                <p style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.3)", textAlign: "center", margin: 0 }}>
                                    Free consultation · No obligation · Respond within 24hrs
                                </p>
                            </form>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
