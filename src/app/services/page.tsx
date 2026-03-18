"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const services = [
    {
        slug: "conversion-website-development",
        title: "Conversion Website Development",
        tagline: "Websites that don't just look good—they book customers.",
        description: "Every section is engineered to move visitors toward one action: scheduling an appointment. No fluff, no filler—just strategic design that drives revenue.",
        deliverables: [
            "Conversion architecture & funnel flow",
            "High-impact persuasive copywriting",
            "Mobile-first responsive UX design",
            "Lightning-fast performance optimization",
            "Integrated booking & calendar system",
            "Analytics & tracking setup",
        ],
        outcomes: ["40-60% increase in visitor-to-lead conversion", "Sub-2-second page load times", "Mobile conversion rates that match desktop"],
        icon: (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <path d="M3 9h18" />
                <path d="M9 21V9" />
            </svg>
        ),
    },
    {
        slug: "ai-voice-call-agents",
        title: "AI Voice Call Agents",
        tagline: "Your 24/7 receptionist that never misses a lead.",
        description: "Our AI voice agents answer every call instantly, handle FAQs, qualify prospects with custom logic, and book appointments directly into your calendar—all with natural, human-like conversation.",
        deliverables: [
            "Custom AI voice agent deployment",
            "Lead qualification logic & scripting",
            "Real-time calendar integration",
            "CRM logging & conversation summaries",
            "Multilingual response capability",
            "Call analytics dashboard",
        ],
        outcomes: ["Zero missed calls, 24/7/365", "3x faster lead qualification", "85%+ caller satisfaction scores"],
        icon: (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3Z" />
                <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                <line x1="12" y1="19" x2="12" y2="23" />
                <line x1="8" y1="23" x2="16" y2="23" />
            </svg>
        ),
    },
    {
        slug: "automation-crm-integration",
        title: "Automation & CRM Integration",
        tagline: "Turn cold leads into confirmed appointments on autopilot.",
        description: "We build intelligent follow-up sequences that run without your team lifting a finger—SMS, email, missed-call recovery, reminders, and re-engagement campaigns that keep leads warm and show-up rates high.",
        deliverables: [
            "SMS & email nurturing flows",
            "Missed-call recovery automation",
            "Appointment reminder sequences",
            "CRM setup & pipeline configuration",
            "Re-engagement campaigns",
            "Lead scoring & tagging",
        ],
        outcomes: ["35% increase in show-up rates", "50% reduction in manual follow-up time", "Recovered revenue from previously lost leads"],
        icon: (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0l8 6Z" />
                <path d="m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10" />
            </svg>
        ),
    },
    {
        slug: "conversion-optimization",
        title: "Conversion Optimization (CRO)",
        tagline: "More revenue from the same traffic.",
        description: "We continuously analyze visitor behavior, call recordings, and conversion data to refine every element of your system. A/B testing, funnel optimization, and call script refinement that compounds results month after month.",
        deliverables: [
            "Funnel analysis & optimization",
            "A/B testing on key pages & CTAs",
            "Call script refinement & analysis",
            "Conversion analytics dashboards",
            "Heatmaps & behavior tracking",
            "Monthly performance reports",
        ],
        outcomes: ["15-30% lift in conversion rates per quarter", "Data-driven decisions replacing guesswork", "Compounding ROI improvements over time"],
        icon: (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
            </svg>
        ),
    },
];

export default function ServicesPage() {
    useScrollReveal();

    return (
        <>
            <Navbar />
            <main style={{ background: "var(--bg-primary)" }}>
                {/* Hero */}
                <section style={{ position: "relative", paddingTop: 140, paddingBottom: 80, overflow: "hidden" }}>
                    <div className="gradient-mesh" />
                    <div className="gradient-mesh-orb" style={{ width: 500, height: 500, background: "radial-gradient(circle, rgba(37,99,235,0.2) 0%, transparent 70%)", top: "20%", left: "30%", animationDelay: "-3s" }} />
                    <div style={{ position: "relative", zIndex: 2, textAlign: "center", maxWidth: 720, margin: "0 auto", padding: "0 24px" }}>
                        <span className="section-label reveal" style={{ justifyContent: "center" }}>Our Services</span>
                        <h1 className="section-title reveal reveal-delay-1 text-glow" style={{ fontSize: "clamp(2.2rem, 5vw, 3.5rem)", textAlign: "center" }}>
                            Everything You Need to{" "}<span className="text-gradient">Capture & Convert</span>
                        </h1>
                        <p className="section-subtitle reveal reveal-delay-2" style={{ margin: "0 auto", textAlign: "center" }}>
                            Four integrated services that work together as one growth engine. Each is powerful alone—combined, they&apos;re unstoppable.
                        </p>
                    </div>
                    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 100, background: "linear-gradient(to top, var(--bg-primary), transparent)", zIndex: 2 }} />
                </section>

                {/* Service Blocks */}
                {services.map((service, i) => (
                    <section
                        key={i}
                        id={service.slug}
                        style={{ background: i % 2 === 0 ? "var(--bg-primary)" : "var(--bg-secondary)" }}
                    >
                        <div className="section" style={{ maxWidth: 1100, margin: "0 auto" }}>
                            <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 48 }}>
                                {/* Header */}
                                <div className="reveal">
                                    <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
                                        <div style={{ width: 60, height: 60, borderRadius: 14, background: "rgba(6,182,212,0.08)", border: "1px solid rgba(6,182,212,0.15)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                                            {service.icon}
                                        </div>
                                        <div>
                                            <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "rgba(6,182,212,0.5)", letterSpacing: "0.1em", textTransform: "uppercase" }}>Service 0{i + 1}</span>
                                            <h2 style={{ fontSize: "clamp(1.5rem, 3.5vw, 2rem)", fontWeight: 700, lineHeight: 1.2 }}>
                                                {service.title}
                                            </h2>
                                        </div>
                                    </div>
                                    <p style={{ fontSize: "1.2rem", fontWeight: 600, color: "#06B6D4", marginBottom: 12 }}>{service.tagline}</p>
                                    <p style={{ fontSize: "1rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.8, maxWidth: 700 }}>{service.description}</p>
                                </div>

                                {/* Deliverables + Outcomes Grid */}
                                <div className="reveal reveal-delay-1" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
                                    {/* Deliverables */}
                                    <div className="glass-card" style={{ padding: "32px 28px" }}>
                                        <h3 style={{ fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: 20 }}>What&apos;s Included</h3>
                                        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                                            {service.deliverables.map((d, j) => (
                                                <div key={j} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: "0.92rem", color: "rgba(255,255,255,0.7)" }}>
                                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
                                                    {d}
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Outcomes */}
                                    <div className="glass-card" style={{ padding: "32px 28px" }}>
                                        <h3 style={{ fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: 20 }}>Expected Outcomes</h3>
                                        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                                            {service.outcomes.map((o, j) => (
                                                <div key={j} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: "0.95rem", color: "#fff", fontWeight: 500 }}>
                                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginTop: 2, flexShrink: 0 }}><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>
                                                    {o}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* CTA */}
                                <div className="reveal reveal-delay-2" style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                                    <Link href={`/services/${service.slug}`} className="btn-primary" style={{ fontSize: "0.9rem", padding: "14px 28px" }}>
                                        Learn More
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                                    </Link>
                                    <Link href="/contact" className="btn-secondary" style={{ fontSize: "0.9rem", padding: "14px 28px" }}>
                                        Get a Quote
                                    </Link>
                                </div>
                            </div>

                            {i < services.length - 1 && <hr className="section-divider" style={{ marginTop: 80 }} />}
                        </div>
                    </section>
                ))}

                {/* Bottom CTA */}
                <section style={{ background: "var(--bg-primary)", position: "relative", overflow: "hidden" }}>
                    <div className="gradient-mesh" />
                    <div className="section reveal" style={{ position: "relative", zIndex: 2, textAlign: "center", padding: "100px 24px" }}>
                        <h2 className="section-title text-glow" style={{ textAlign: "center", marginBottom: 16 }}>
                            Need the <span className="text-gradient">Full System?</span>
                        </h2>
                        <p className="section-subtitle" style={{ margin: "0 auto 40px", textAlign: "center" }}>
                            Most clients see the best results when all four services work together as one integrated growth engine.
                        </p>
                        <Link href="/contact" className="btn-primary btn-pulse" style={{ padding: "18px 44px", fontSize: "1.05rem" }}>
                            Build My Growth System
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                        </Link>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
