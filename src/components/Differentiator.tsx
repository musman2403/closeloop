"use client";

const comparisons = [
    { agency: "Deliver pages", closeloop: "Deliver pipeline" },
    { agency: "Focus on aesthetics", closeloop: "Focus on conversions" },
    { agency: "Measure impressions", closeloop: "Measure booked calls" },
    { agency: "Manual follow-up", closeloop: "Automated follow-up" },
    { agency: "Launch and leave", closeloop: "Optimize continuously" },
];

export default function Differentiator() {
    return (
        <section id="differentiator" style={{ background: "var(--bg-secondary)" }}>
            <div className="section">
                <div style={{ textAlign: "center", maxWidth: 700, margin: "0 auto 56px" }}>
                    <span className="section-label reveal" style={{ justifyContent: "center" }}>
                        The Difference
                    </span>
                    <h2 className="section-title reveal reveal-delay-1" style={{ textAlign: "center" }}>
                        Not a Website.{" "}
                        <span className="text-gradient">A Booking Machine.</span>
                    </h2>
                    <p
                        className="section-subtitle reveal reveal-delay-2"
                        style={{ margin: "0 auto", textAlign: "center" }}
                    >
                        Every decision is based on revenue impact, not visuals.
                    </p>
                </div>

                {/* Comparison Table */}
                <div
                    style={{
                        maxWidth: 700,
                        margin: "0 auto",
                        borderRadius: "var(--radius-md)",
                        overflow: "hidden",
                        border: "1px solid var(--border-subtle)",
                    }}
                >
                    {/* Header */}
                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "1fr 1fr",
                            background: "rgba(255,255,255,0.03)",
                            borderBottom: "1px solid var(--border-subtle)",
                        }}
                    >
                        <div
                            style={{
                                padding: "16px 24px",
                                fontSize: "0.8rem",
                                fontWeight: 700,
                                letterSpacing: "0.1em",
                                textTransform: "uppercase",
                                color: "rgba(255,255,255,0.35)",
                                borderRight: "1px solid var(--border-subtle)",
                            }}
                        >
                            Typical Agency
                        </div>
                        <div
                            style={{
                                padding: "16px 24px",
                                fontSize: "0.8rem",
                                fontWeight: 700,
                                letterSpacing: "0.1em",
                                textTransform: "uppercase",
                                color: "#06B6D4",
                            }}
                        >
                            CloseLoop
                        </div>
                    </div>

                    {/* Rows */}
                    {comparisons.map((row, i) => (
                        <div
                            key={i}
                            className={`reveal reveal-delay-${Math.min(i + 1, 4)}`}
                            style={{
                                display: "grid",
                                gridTemplateColumns: "1fr 1fr",
                                borderBottom:
                                    i < comparisons.length - 1
                                        ? "1px solid var(--border-subtle)"
                                        : "none",
                                transition: "background 0.3s ease",
                            }}
                            onMouseEnter={(e) =>
                                (e.currentTarget.style.background = "rgba(6,182,212,0.04)")
                            }
                            onMouseLeave={(e) =>
                                (e.currentTarget.style.background = "transparent")
                            }
                        >
                            <div
                                style={{
                                    padding: "18px 24px",
                                    fontSize: "0.95rem",
                                    color: "rgba(255,255,255,0.4)",
                                    borderRight: "1px solid var(--border-subtle)",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 10,
                                }}
                            >
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="2.5" strokeLinecap="round">
                                    <path d="M18 6L6 18M6 6l12 12" />
                                </svg>
                                {row.agency}
                            </div>
                            <div
                                style={{
                                    padding: "18px 24px",
                                    fontSize: "0.95rem",
                                    color: "#fff",
                                    fontWeight: 500,
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 10,
                                }}
                            >
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M20 6L9 17l-5-5" />
                                </svg>
                                {row.closeloop}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
