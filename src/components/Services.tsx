"use client";

import { useState } from "react";

const services = [
    {
        title: "Conversion Website Development",
        description:
            "Websites engineered for clarity, speed, and persuasion. Every section designed to move visitors toward one action: booking.",
        features: [
            "Conversion architecture & funnel flow",
            "High-impact copywriting",
            "Mobile-first UX design",
            "Lightning-fast performance",
            "Integrated booking system",
        ],
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5Z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
            </svg>
        ),
    },
    {
        title: "AI Voice Call Agent Deployment",
        description:
            "Never miss another call. Your AI receptionist answers instantly, handles objections, qualifies leads, and schedules appointments automatically.",
        features: [
            "Natural human-like conversations",
            "Lead qualification logic",
            "Real-time calendar booking",
            "Multilingual responses",
            "CRM logging & summaries",
        ],
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3Z" />
                <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                <line x1="12" y1="19" x2="12" y2="23" />
            </svg>
        ),
    },
    {
        title: "Lead Capture & Follow-Up Automation",
        description:
            "Turn cold inquiries into confirmed appointments through intelligent follow-up sequences that run on autopilot.",
        features: [
            "SMS & email nurturing flows",
            "Missed-call recovery sequences",
            "Reminder and confirmation automation",
            "Re-engagement campaigns",
        ],
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10Z" />
            </svg>
        ),
    },
    {
        title: "Revenue Optimization & CRO",
        description:
            "We continuously analyze behavior, conversations, and drop-offs to increase conversion rates month after month.",
        features: [
            "Funnel optimization",
            "Call script refinement",
            "A/B testing on key pages",
            "Conversion analytics dashboards",
        ],
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
            </svg>
        ),
    },
];

export default function Services() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section id="services" style={{ position: "relative" }}>
            {/* Waveform decoration */}
            <div
                style={{
                    position: "absolute",
                    top: 80,
                    right: 60,
                    opacity: 0.15,
                    pointerEvents: "none",
                }}
            >
                <div className="waveform">
                    {[...Array(12)].map((_, i) => (
                        <div
                            key={i}
                            className="waveform-bar"
                            style={{ animationDelay: `${i * 0.1}s` }}
                        />
                    ))}
                </div>
            </div>

            <div className="section">
                <div style={{ textAlign: "center", maxWidth: 700, margin: "0 auto 64px" }}>
                    <span className="section-label reveal" style={{ justifyContent: "center" }}>
                        Services
                    </span>
                    <h2 className="section-title reveal reveal-delay-1" style={{ textAlign: "center" }}>
                        Everything You Need to{" "}
                        <span className="text-gradient">Close More Leads</span>
                    </h2>
                </div>

                {/* Accordion Cards */}
                <div style={{ maxWidth: 800, margin: "0 auto", display: "flex", flexDirection: "column", gap: 16 }}>
                    {services.map((service, i) => {
                        const isOpen = openIndex === i;
                        return (
                            <div
                                key={i}
                                className={`reveal reveal-delay-${Math.min(i + 1, 4)}`}
                                style={{
                                    background: isOpen ? "var(--bg-card-hover)" : "var(--bg-card)",
                                    backdropFilter: "blur(20px)",
                                    border: `1px solid ${isOpen ? "rgba(6,182,212,0.2)" : "var(--border-subtle)"}`,
                                    borderRadius: "var(--radius-md)",
                                    overflow: "hidden",
                                    transition: "all 0.4s ease",
                                    cursor: "pointer",
                                }}
                                onClick={() => setOpenIndex(isOpen ? null : i)}
                            >
                                {/* Header */}
                                <div
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "space-between",
                                        padding: "24px 28px",
                                        gap: 16,
                                    }}
                                >
                                    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                                        <div
                                            style={{
                                                width: 44,
                                                height: 44,
                                                borderRadius: 10,
                                                background: "rgba(6,182,212,0.08)",
                                                border: "1px solid rgba(6,182,212,0.15)",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                flexShrink: 0,
                                            }}
                                        >
                                            {service.icon}
                                        </div>
                                        <h3 style={{ fontSize: "1.1rem", fontWeight: 600, color: "#fff" }}>
                                            {service.title}
                                        </h3>
                                    </div>
                                    <svg
                                        width="20"
                                        height="20"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="rgba(255,255,255,0.4)"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        style={{
                                            transition: "transform 0.3s ease",
                                            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                                            flexShrink: 0,
                                        }}
                                    >
                                        <path d="M6 9l6 6 6-6" />
                                    </svg>
                                </div>

                                {/* Content */}
                                <div className={`accordion-content ${isOpen ? "open" : ""}`}>
                                    <p
                                        style={{
                                            color: "rgba(255,255,255,0.6)",
                                            fontSize: "0.95rem",
                                            lineHeight: 1.7,
                                            marginBottom: 20,
                                        }}
                                    >
                                        {service.description}
                                    </p>
                                    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                                        {service.features.map((feat, j) => (
                                            <div
                                                key={j}
                                                style={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                    gap: 10,
                                                    fontSize: "0.9rem",
                                                    color: "rgba(255,255,255,0.7)",
                                                }}
                                            >
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d="M20 6L9 17l-5-5" />
                                                </svg>
                                                {feat}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* CTA */}
                <div className="reveal" style={{ textAlign: "center", marginTop: 56 }}>
                    <a href="/contact" className="btn-primary">
                        Launch My Growth System
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </a>
                </div>
            </div>
        </section>
    );
}
