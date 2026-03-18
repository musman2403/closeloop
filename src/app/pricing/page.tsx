"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const plans = [
    {
        name: "Starter Growth System",
        tagline: "For businesses ready to stop losing leads",
        features: [
            "Conversion-optimized website (up to 5 pages)",
            "Mobile-first responsive design",
            "Basic booking integration",
            "SEO technical foundation",
            "Analytics & tracking setup",
            "30-day post-launch support",
        ],
        ideal: "New businesses or those replacing an outdated website.",
        highlighted: false,
    },
    {
        name: "Advanced Automation Stack",
        tagline: "For businesses ready to automate growth",
        features: [
            "Everything in Starter, plus:",
            "AI Voice Call Agent (24/7)",
            "CRM setup & pipeline configuration",
            "SMS & email nurturing sequences",
            "Missed-call recovery automation",
            "Appointment reminder flows",
            "Monthly performance reports",
            "60-day optimization window",
        ],
        ideal: "Established businesses losing leads to slow response times.",
        highlighted: true,
    },
    {
        name: "Enterprise Conversion Engine",
        tagline: "For businesses scaling aggressively",
        features: [
            "Everything in Advanced, plus:",
            "Multi-location support",
            "Advanced CRO & A/B testing",
            "Custom integrations & API work",
            "Multilingual AI agent capability",
            "Dedicated account manager",
            "Quarterly strategy reviews",
            "Priority support & SLA",
            "Revenue attribution dashboard",
        ],
        ideal: "Multi-location or high-volume businesses demanding maximum ROI.",
        highlighted: false,
    },
];

export default function PricingPage() {
    useScrollReveal();

    return (
        <>
            <Navbar />
            <main style={{ background: "var(--bg-primary)" }}>
                {/* Hero */}
                <section style={{ position: "relative", paddingTop: 140, paddingBottom: 80, overflow: "hidden" }}>
                    <div className="gradient-mesh" />
                    <div style={{ position: "relative", zIndex: 2, textAlign: "center", maxWidth: 720, margin: "0 auto", padding: "0 24px" }}>
                        <span className="section-label reveal" style={{ justifyContent: "center" }}>Pricing</span>
                        <h1 className="section-title reveal reveal-delay-1 text-glow" style={{ fontSize: "clamp(2.2rem, 5vw, 3.5rem)", textAlign: "center" }}>
                            Investment Models Built for{" "}<span className="text-gradient">ROI</span>
                        </h1>
                        <p className="section-subtitle reveal reveal-delay-2" style={{ margin: "0 auto", textAlign: "center" }}>
                            Every engagement is custom-scoped to your business. Here&apos;s how our plans are structured.
                        </p>
                    </div>
                </section>

                {/* Pricing Cards */}
                <section style={{ padding: "0 24px 100px", position: "relative", zIndex: 2 }}>
                    <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24, alignItems: "stretch" }}>
                        {plans.map((plan, i) => (
                            <div
                                key={i}
                                className={`glass-card reveal reveal-delay-${i + 1}`}
                                style={{
                                    padding: "40px 32px",
                                    display: "flex",
                                    flexDirection: "column",
                                    border: plan.highlighted ? "1px solid rgba(6,182,212,0.3)" : undefined,
                                    position: "relative",
                                    overflow: "hidden",
                                }}
                            >
                                {plan.highlighted && (
                                    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: "var(--accent-gradient)" }} />
                                )}
                                {plan.highlighted && (
                                    <span style={{ alignSelf: "flex-start", padding: "4px 12px", borderRadius: 9999, background: "rgba(6,182,212,0.1)", border: "1px solid rgba(6,182,212,0.2)", fontSize: "0.7rem", fontWeight: 700, color: "#06B6D4", letterSpacing: "0.05em", marginBottom: 16 }}>
                                        MOST POPULAR
                                    </span>
                                )}
                                <h3 style={{ fontSize: "1.3rem", fontWeight: 700, marginBottom: 6 }}>{plan.name}</h3>
                                <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.9rem", marginBottom: 28, lineHeight: 1.5 }}>{plan.tagline}</p>

                                <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 28, flex: 1 }}>
                                    {plan.features.map((f, j) => (
                                        <div key={j} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: "0.9rem", color: "rgba(255,255,255,0.7)" }}>
                                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
                                            {f}
                                        </div>
                                    ))}
                                </div>

                                <div style={{ padding: "14px 16px", background: "rgba(255,255,255,0.02)", borderRadius: "var(--radius-sm)", border: "1px solid var(--border-subtle)", marginBottom: 24 }}>
                                    <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.4)", margin: 0 }}>
                                        <strong style={{ color: "rgba(255,255,255,0.6)" }}>Best for:</strong> {plan.ideal}
                                    </p>
                                </div>

                                <Link
                                    href="/contact"
                                    className={plan.highlighted ? "btn-primary" : "btn-secondary"}
                                    style={{ textAlign: "center", padding: "14px 24px", fontSize: "0.9rem" }}
                                >
                                    Get a Custom Quote
                                </Link>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Custom Note */}
                <section style={{ background: "var(--bg-secondary)" }}>
                    <div className="section reveal" style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
                        <h2 style={{ fontSize: "1.4rem", fontWeight: 700, marginBottom: 16 }}>Need Something Custom?</h2>
                        <p style={{ color: "rgba(255,255,255,0.55)", lineHeight: 1.7, marginBottom: 28 }}>
                            Every business is different. If our standard packages don&apos;t fit your exact needs, we&apos;ll build a custom engagement model tailored to your goals, budget, and growth timeline.
                        </p>
                        <Link href="/demo" className="btn-primary" style={{ padding: "14px 32px" }}>
                            Schedule a Scoping Call
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                        </Link>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
