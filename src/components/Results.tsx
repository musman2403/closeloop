"use client";

const results = [
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8Z" />
            </svg>
        ),
        text: "Faster response to every inquiry",
    },
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
            </svg>
        ),
        text: "Higher conversion from visitor to booked call",
    },
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
            </svg>
        ),
        text: "Less manual follow-up work",
    },
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" />
                <path d="M9 16l2 2 4-4" />
            </svg>
        ),
        text: "Predictable, automated appointment flow",
    },
];

export default function Results() {
    return (
        <section id="results" style={{ background: "var(--bg-secondary)" }}>
            <div className="section">
                <div style={{ textAlign: "center", maxWidth: 700, margin: "0 auto 56px" }}>
                    <span className="section-label reveal" style={{ justifyContent: "center" }}>
                        Results Promise
                    </span>
                    <h2 className="section-title reveal reveal-delay-1" style={{ textAlign: "center" }}>
                        What Changes{" "}
                        <span className="text-gradient">After Launch</span>
                    </h2>
                </div>

                <div
                    style={{
                        maxWidth: 640,
                        margin: "0 auto",
                        display: "flex",
                        flexDirection: "column",
                        gap: 20,
                    }}
                >
                    {results.map((item, i) => (
                        <div
                            key={i}
                            className={`kinetic-item`}
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 20,
                                padding: "24px 28px",
                                background: "var(--bg-card)",
                                backdropFilter: "blur(16px)",
                                border: "1px solid var(--border-subtle)",
                                borderRadius: "var(--radius-md)",
                                transition: "all 0.3s ease",
                                animationDelay: `${i * 0.15}s`,
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.borderColor = "rgba(6,182,212,0.2)";
                                e.currentTarget.style.background = "var(--bg-card-hover)";
                                e.currentTarget.style.transform = "translateX(8px)";
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.borderColor = "var(--border-subtle)";
                                e.currentTarget.style.background = "var(--bg-card)";
                                e.currentTarget.style.transform = "translateX(0)";
                            }}
                        >
                            <div
                                style={{
                                    width: 48,
                                    height: 48,
                                    borderRadius: 12,
                                    background: "rgba(6,182,212,0.08)",
                                    border: "1px solid rgba(6,182,212,0.12)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    flexShrink: 0,
                                }}
                            >
                                {item.icon}
                            </div>
                            <p
                                style={{
                                    fontSize: "1.1rem",
                                    fontWeight: 600,
                                    color: "#fff",
                                    margin: 0,
                                }}
                            >
                                {item.text}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
