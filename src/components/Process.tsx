"use client";

const steps = [
    {
        step: "01",
        title: "Strategy & Positioning",
        description: "We define your offer, audience, and conversion path.",
    },
    {
        step: "02",
        title: "Build & Integrate",
        description:
            "Website, AI voice agent, CRM, and booking flows deployed as one unified system.",
    },
    {
        step: "03",
        title: "Optimize & Scale",
        description:
            "We monitor conversions, refine scripts, and increase booking rates continuously.",
    },
];

export default function Process() {
    return (
        <section id="process" style={{ position: "relative" }}>
            <div className="section">
                <div style={{ textAlign: "center", maxWidth: 700, margin: "0 auto 64px" }}>
                    <span className="section-label reveal" style={{ justifyContent: "center" }}>
                        Our Process
                    </span>
                    <h2 className="section-title reveal reveal-delay-1" style={{ textAlign: "center" }}>
                        From Idea to{" "}
                        <span className="text-gradient">Fully Automated Booking System</span>
                    </h2>
                </div>

                {/* Timeline */}
                <div
                    style={{
                        maxWidth: 640,
                        margin: "0 auto",
                        position: "relative",
                    }}
                >
                    {/* Vertical Line */}
                    <div className="timeline-line" />

                    {steps.map((item, i) => (
                        <div
                            key={i}
                            className={`reveal reveal-delay-${i + 1}`}
                            style={{
                                display: "flex",
                                gap: 28,
                                marginBottom: i < steps.length - 1 ? 56 : 0,
                                position: "relative",
                            }}
                        >
                            {/* Dot */}
                            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                                <div className="timeline-dot" />
                            </div>

                            {/* Content */}
                            <div style={{ paddingTop: 0 }}>
                                <span
                                    style={{
                                        fontSize: "0.75rem",
                                        fontWeight: 700,
                                        color: "#06B6D4",
                                        letterSpacing: "0.1em",
                                        display: "block",
                                        marginBottom: 8,
                                    }}
                                >
                                    STEP {item.step}
                                </span>
                                <h3
                                    style={{
                                        fontSize: "1.3rem",
                                        fontWeight: 700,
                                        color: "#fff",
                                        marginBottom: 8,
                                    }}
                                >
                                    {item.title}
                                </h3>
                                <p
                                    style={{
                                        fontSize: "0.95rem",
                                        color: "rgba(255,255,255,0.55)",
                                        lineHeight: 1.7,
                                        maxWidth: 460,
                                    }}
                                >
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
