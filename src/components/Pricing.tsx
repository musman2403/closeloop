"use client";

export default function Pricing() {
    return (
        <section id="pricing" style={{ position: "relative" }}>
            <div className="section">
                <div
                    className="reveal"
                    style={{
                        maxWidth: 720,
                        margin: "0 auto",
                        textAlign: "center",
                        padding: "60px 40px",
                        background: "var(--bg-card)",
                        backdropFilter: "blur(20px)",
                        border: "1px solid var(--border-subtle)",
                        borderRadius: "var(--radius-lg)",
                        position: "relative",
                        overflow: "hidden",
                    }}
                >
                    {/* Background glow */}
                    <div
                        style={{
                            position: "absolute",
                            top: -80,
                            left: "50%",
                            transform: "translateX(-50%)",
                            width: 400,
                            height: 400,
                            borderRadius: "50%",
                            background:
                                "radial-gradient(circle, rgba(6,182,212,0.06), transparent 70%)",
                            pointerEvents: "none",
                        }}
                    />

                    <span className="section-label" style={{ justifyContent: "center" }}>
                        Pricing
                    </span>
                    <h2
                        className="section-title"
                        style={{ textAlign: "center", marginBottom: 16 }}
                    >
                        Built for <span className="text-gradient">ROI</span>, Not Vanity
                        Metrics
                    </h2>
                    <p
                        style={{
                            fontSize: "1.1rem",
                            color: "rgba(255,255,255,0.6)",
                            lineHeight: 1.7,
                            maxWidth: 520,
                            margin: "0 auto 36px",
                        }}
                    >
                        You&apos;re not buying pages. You&apos;re installing a{" "}
                        <span style={{ color: "#fff", fontWeight: 600 }}>
                            revenue engine
                        </span>{" "}
                        that compounds over time.
                    </p>

                    {/* ROI mock metrics */}
                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(3, 1fr)",
                            gap: 20,
                            marginBottom: 40,
                        }}
                    >
                        {[
                            { value: "3-5x", label: "Average ROI" },
                            { value: "48hrs", label: "To Launch" },
                            { value: "24/7", label: "Lead Capture" },
                        ].map((m, i) => (
                            <div key={i} style={{ textAlign: "center" }}>
                                <div
                                    style={{
                                        fontSize: "1.6rem",
                                        fontWeight: 800,
                                        background: "var(--accent-gradient)",
                                        WebkitBackgroundClip: "text",
                                        WebkitTextFillColor: "transparent",
                                        backgroundClip: "text",
                                        marginBottom: 4,
                                    }}
                                >
                                    {m.value}
                                </div>
                                <div
                                    style={{
                                        fontSize: "0.8rem",
                                        color: "rgba(255,255,255,0.4)",
                                        fontWeight: 500,
                                    }}
                                >
                                    {m.label}
                                </div>
                            </div>
                        ))}
                    </div>

                    <a href="/contact" className="btn-primary">
                        Calculate My ROI
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </a>
                </div>
            </div>
        </section>
    );
}
