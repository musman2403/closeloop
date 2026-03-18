"use client";

const steps = [
    {
        number: "01",
        title: "Conversion-Focused Website",
        description:
            "Strategic structure, persuasive copy, and frictionless funnels built to drive action.",
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <path d="M3 9h18" />
                <path d="M9 21V9" />
            </svg>
        ),
    },
    {
        number: "02",
        title: "AI Voice Call Agent",
        description:
            "Answers calls instantly, handles FAQs, qualifies prospects, and books appointments in real time.",
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3Z" />
                <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                <line x1="12" y1="19" x2="12" y2="23" />
                <line x1="8" y1="23" x2="16" y2="23" />
            </svg>
        ),
    },
    {
        number: "03",
        title: "Smart Lead Routing",
        description:
            "Hot prospects sent directly to your calendar or sales team with full conversation context.",
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 3h5v5" />
                <path d="M8 3H3v5" />
                <path d="M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3" />
                <path d="m15 9 6-6" />
            </svg>
        ),
    },
    {
        number: "04",
        title: "Follow-Up Automation",
        description:
            "SMS and email sequences that revive missed leads and increase show-up rates.",
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0l8 6Z" />
                <path d="m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10" />
            </svg>
        ),
    },
];

export default function Mechanism() {
    return (
        <section id="mechanism" style={{ position: "relative" }}>
            <div className="section">
                <div style={{ textAlign: "center", maxWidth: 700, margin: "0 auto 64px" }}>
                    <span className="section-label reveal" style={{ justifyContent: "center" }}>
                        The Mechanism
                    </span>
                    <h2 className="section-title reveal reveal-delay-1" style={{ textAlign: "center" }}>
                        The CloseLoop{" "}
                        <span className="text-gradient">Conversion Engine</span>
                    </h2>
                    <p className="section-subtitle reveal reveal-delay-2" style={{ margin: "0 auto", textAlign: "center" }}>
                        A complete growth system engineered to capture, qualify, and book
                        leads automatically.
                    </p>
                </div>

                {/* Grid */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                        gap: 24,
                    }}
                >
                    {steps.map((step, i) => (
                        <div
                            key={i}
                            className={`glass-card reveal reveal-delay-${i + 1}`}
                            style={{ padding: "36px 28px", position: "relative", overflow: "hidden" }}
                        >
                            {/* Hover glow */}
                            <div
                                style={{
                                    position: "absolute",
                                    top: -60,
                                    right: -60,
                                    width: 160,
                                    height: 160,
                                    borderRadius: "50%",
                                    background:
                                        "radial-gradient(circle, rgba(6,182,212,0.08), transparent 70%)",
                                    transition: "opacity 0.4s",
                                    opacity: 0.5,
                                    pointerEvents: "none",
                                }}
                            />

                            <div
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 14,
                                    marginBottom: 20,
                                }}
                            >
                                <div
                                    style={{
                                        width: 52,
                                        height: 52,
                                        borderRadius: 12,
                                        background: "rgba(6, 182, 212, 0.08)",
                                        border: "1px solid rgba(6, 182, 212, 0.15)",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        flexShrink: 0,
                                    }}
                                >
                                    {step.icon}
                                </div>
                                <span
                                    style={{
                                        fontSize: "0.75rem",
                                        fontWeight: 700,
                                        color: "rgba(6, 182, 212, 0.4)",
                                        letterSpacing: "0.1em",
                                    }}
                                >
                                    STEP {step.number}
                                </span>
                            </div>

                            <h3
                                style={{
                                    fontSize: "1.2rem",
                                    fontWeight: 700,
                                    marginBottom: 10,
                                    color: "#fff",
                                }}
                            >
                                {step.title}
                            </h3>
                            <p
                                style={{
                                    fontSize: "0.92rem",
                                    color: "rgba(255,255,255,0.55)",
                                    lineHeight: 1.7,
                                }}
                            >
                                {step.description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className="reveal" style={{ textAlign: "center", marginTop: 56 }}>
                    <a href="/contact" className="btn-primary">
                        Build My Conversion Engine
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </a>
                </div>
            </div>
        </section>
    );
}
