"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const industries = [
    {
        name: "Healthcare & Clinics",
        slug: "clinics",
        description: "Medical practices, dental offices, med-spas, and therapy clinics that need more patient bookings and zero missed calls.",
        problems: ["Missed calls during appointments", "No-shows costing revenue", "Manual patient follow-up"],
        solutions: ["AI receptionist answering 24/7", "Automated reminder sequences", "Online booking integration"],
        metric: { value: "340%", label: "Avg booking increase" },
        icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>,
    },
    {
        name: "Real Estate",
        slug: "real-estate",
        description: "Agencies and independent agents looking to capture, qualify, and convert property inquiries into showings and closings.",
        problems: ["Slow response to listing inquiries", "Agents buried in admin work", "Leads going cold"],
        solutions: ["Instant lead qualification via AI", "Automated listing follow-ups", "CRM pipeline management"],
        metric: { value: "5.2x", label: "Average ROI" },
        icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9,22 9,12 15,12 15,22" /></svg>,
    },
    {
        name: "Home Services",
        slug: "home-services",
        description: "Plumbers, electricians, HVAC, contractors, and cleaners who need to fill their calendars and handle seasonal demand spikes.",
        problems: ["After-hours calls lost entirely", "High no-show rates", "Seasonal demand overwhelm"],
        solutions: ["24/7 call answering & booking", "Appointment reminders & confirmations", "Missed-call text-back"],
        metric: { value: "24/7", label: "Call coverage" },
        icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" /></svg>,
    },
    {
        name: "Consulting & Professional Services",
        slug: "consulting",
        description: "Consultants, coaches, legal firms, and accountants who need to attract higher-quality leads and book discovery calls efficiently.",
        problems: ["Unqualified leads wasting time", "No systematic follow-up", "Generic website not converting"],
        solutions: ["Lead scoring & qualification AI", "Intelligent nurturing sequences", "Conversion-optimized site"],
        metric: { value: "73%", label: "Qualified lead rate" },
        icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><line x1="19" y1="8" x2="19" y2="14" /><line x1="22" y1="11" x2="16" y2="11" /></svg>,
    },
];

export default function IndustriesPage() {
    useScrollReveal();

    return (
        <>
            <Navbar />
            <main style={{ background: "var(--bg-primary)" }}>
                {/* Hero */}
                <section style={{ position: "relative", paddingTop: 140, paddingBottom: 80, overflow: "hidden" }}>
                    <div className="gradient-mesh" />
                    <div style={{ position: "relative", zIndex: 2, textAlign: "center", maxWidth: 720, margin: "0 auto", padding: "0 24px" }}>
                        <span className="section-label reveal" style={{ justifyContent: "center" }}>Industries</span>
                        <h1 className="section-title reveal reveal-delay-1 text-glow" style={{ fontSize: "clamp(2.2rem, 5vw, 3.5rem)", textAlign: "center" }}>
                            Built for <span className="text-gradient">Your Industry</span>
                        </h1>
                        <p className="section-subtitle reveal reveal-delay-2" style={{ margin: "0 auto", textAlign: "center" }}>
                            We specialize in appointment-based service businesses. Our systems are tailored to the specific challenges and opportunities in your industry.
                        </p>
                    </div>
                </section>

                {/* Industry Sections */}
                {industries.map((ind, i) => (
                    <section key={i} style={{ background: i % 2 === 0 ? "var(--bg-secondary)" : "var(--bg-primary)" }}>
                        <div className="section" style={{ maxWidth: 1000, margin: "0 auto" }}>
                            <div className="reveal" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 40 }}>
                                {/* Left */}
                                <div>
                                    <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
                                        <div style={{ width: 52, height: 52, borderRadius: 12, background: "rgba(6,182,212,0.08)", border: "1px solid rgba(6,182,212,0.15)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{ind.icon}</div>
                                        <h2 style={{ fontSize: "1.5rem", fontWeight: 700 }}>{ind.name}</h2>
                                    </div>
                                    <p style={{ fontSize: "1rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.8, marginBottom: 24 }}>{ind.description}</p>
                                    <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
                                        <div style={{ padding: "16px 24px", background: "rgba(6,182,212,0.04)", border: "1px solid rgba(6,182,212,0.12)", borderRadius: "var(--radius-sm)", textAlign: "center" }}>
                                            <div className="counter-value" style={{ fontSize: "1.6rem" }}>{ind.metric.value}</div>
                                            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.78rem", marginTop: 2 }}>{ind.metric.label}</p>
                                        </div>
                                    </div>
                                    <Link href="/contact" className="btn-primary" style={{ fontSize: "0.88rem", padding: "12px 24px" }}>
                                        Get a {ind.name} Solution
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                                    </Link>
                                </div>
                                {/* Right: Problems → Solutions */}
                                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                                    <div className="glass-card" style={{ padding: "24px 22px" }}>
                                        <h3 style={{ fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.35)", marginBottom: 14 }}>Common Problems</h3>
                                        {ind.problems.map((p, j) => (
                                            <div key={j} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10, fontSize: "0.9rem", color: "rgba(255,255,255,0.6)" }}>
                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                                                {p}
                                            </div>
                                        ))}
                                    </div>
                                    <div className="glass-card" style={{ padding: "24px 22px" }}>
                                        <h3 style={{ fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.35)", marginBottom: 14 }}>Our Solutions</h3>
                                        {ind.solutions.map((s, j) => (
                                            <div key={j} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10, fontSize: "0.9rem", color: "rgba(255,255,255,0.7)" }}>
                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
                                                {s}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                ))}

                {/* Bottom CTA */}
                <section style={{ position: "relative", overflow: "hidden" }}>
                    <div className="gradient-mesh" />
                    <div className="section reveal" style={{ position: "relative", zIndex: 2, textAlign: "center", padding: "100px 24px" }}>
                        <h2 className="section-title text-glow" style={{ textAlign: "center", marginBottom: 16 }}>
                            Don&apos;t See Your Industry?
                        </h2>
                        <p className="section-subtitle" style={{ margin: "0 auto 40px", textAlign: "center" }}>If your business depends on appointments, we can help. Let&apos;s talk about your specific needs.</p>
                        <Link href="/contact" className="btn-primary btn-pulse" style={{ padding: "18px 44px", fontSize: "1.05rem" }}>
                            Let&apos;s Talk
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                        </Link>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
