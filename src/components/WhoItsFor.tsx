"use client";

const industries = [
    {
        title: "Clinics & Medical Practices",
        icon: (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" />
                <path d="M12 14v4M10 16h4" />
            </svg>
        ),
    },
    {
        title: "Real Estate Agencies",
        icon: (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6" />
            </svg>
        ),
    },
    {
        title: "Home Services",
        icon: (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z" />
            </svg>
        ),
    },
    {
        title: "Consultants & Professional Firms",
        icon: (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                <rect x="1" y="10" width="22" height="12" rx="2" />
            </svg>
        ),
    },
];

export default function WhoItsFor() {
    return (
        <section id="who-its-for" style={{ background: "var(--bg-secondary)" }}>
            <div className="section">
                <div style={{ textAlign: "center", maxWidth: 700, margin: "0 auto 56px" }}>
                    <span className="section-label reveal" style={{ justifyContent: "center" }}>
                        Who It&apos;s For
                    </span>
                    <h2 className="section-title reveal reveal-delay-1" style={{ textAlign: "center" }}>
                        Built for Service Businesses That Need{" "}
                        <span className="text-gradient">Consistent Bookings</span>
                    </h2>
                </div>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
                        gap: 24,
                        maxWidth: 960,
                        margin: "0 auto 48px",
                    }}
                >
                    {industries.map((ind, i) => (
                        <div
                            key={i}
                            className={`glass-card reveal reveal-delay-${i + 1}`}
                            style={{
                                padding: "36px 28px",
                                textAlign: "center",
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                gap: 16,
                            }}
                        >
                            <div
                                style={{
                                    width: 64,
                                    height: 64,
                                    borderRadius: 16,
                                    background: "rgba(6,182,212,0.06)",
                                    border: "1px solid rgba(6,182,212,0.12)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                }}
                            >
                                {ind.icon}
                            </div>
                            <h3 style={{ fontSize: "1.05rem", fontWeight: 600, color: "#fff" }}>
                                {ind.title}
                            </h3>
                        </div>
                    ))}
                </div>

                <p
                    className="reveal"
                    style={{
                        textAlign: "center",
                        color: "rgba(255,255,255,0.55)",
                        fontSize: "1rem",
                        maxWidth: 600,
                        margin: "0 auto",
                        lineHeight: 1.7,
                    }}
                >
                    If your revenue depends on appointments,{" "}
                    <span style={{ color: "#06B6D4", fontWeight: 600 }}>
                        this system multiplies capacity without hiring more staff.
                    </span>
                </p>
            </div>
        </section>
    );
}
