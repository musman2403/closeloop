"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const transformations = [
    { before: "78% of leads lost to slow follow-up", after: "Instant AI response within 5 seconds", metric: "94% lead capture rate" },
    { before: "40% of calls going unanswered", after: "24/7 AI voice agent covering every call", metric: "Zero missed calls" },
    { before: "28% appointment no-show rate", after: "Automated reminder & confirmation sequences", metric: "8% no-show rate" },
    { before: "$0 from after-hours inquiries", after: "Round-the-clock booking & qualification", metric: "$38K recovered/month" },
    { before: "4+ hour average response time", after: "AI qualifies and books in real time", metric: "<30 second response" },
    { before: "Manual admin consuming 60% of time", after: "Full CRM automation & pipeline management", metric: "67% less admin work" },
];

const impactMetrics = [
    { value: "3.2x", label: "Average client ROI" },
    { value: "50+", label: "Businesses transformed" },
    { value: "$2.1M", label: "Revenue generated for clients" },
    { value: "150K+", label: "Leads captured & qualified" },
];

export default function ResultsPage() {
    useScrollReveal();

    return (
        <>
            <Navbar />
            <main style={{ background: "var(--bg-primary)" }}>
                {/* Hero */}
                <section style={{ position: "relative", paddingTop: 140, paddingBottom: 80, overflow: "hidden" }}>
                    <div className="gradient-mesh" />
                    <div style={{ position: "relative", zIndex: 2, textAlign: "center", maxWidth: 720, margin: "0 auto", padding: "0 24px" }}>
                        <span className="section-label reveal" style={{ justifyContent: "center" }}>Results</span>
                        <h1 className="section-title reveal reveal-delay-1 text-glow" style={{ fontSize: "clamp(2.2rem, 5vw, 3.5rem)", textAlign: "center" }}>
                            Measurable <span className="text-gradient">Business Impact</span>
                        </h1>
                        <p className="section-subtitle reveal reveal-delay-2" style={{ margin: "0 auto", textAlign: "center" }}>
                            We don&apos;t measure success in pixels—we measure it in revenue, bookings, and time saved. Here&apos;s the proof.
                        </p>
                    </div>
                </section>

                {/* Impact Metrics */}
                <section style={{ background: "var(--bg-secondary)", padding: "60px 24px" }}>
                    <div style={{ maxWidth: 900, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 24 }}>
                        {impactMetrics.map((m, i) => (
                            <div key={i} className={`glass-card reveal reveal-delay-${i + 1}`} style={{ padding: "36px 24px", textAlign: "center" }}>
                                <div className="counter-value" style={{ fontSize: "2.4rem" }}>{m.value}</div>
                                <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.85rem", marginTop: 6 }}>{m.label}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Before → After Transformations */}
                <section style={{ background: "var(--bg-primary)" }}>
                    <div className="section" style={{ maxWidth: 900, margin: "0 auto" }}>
                        <span className="section-label reveal">Transformations</span>
                        <h2 className="section-title reveal reveal-delay-1" style={{ marginBottom: 48 }}>Before vs. After CloseLoop</h2>
                        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                            {transformations.map((t, i) => (
                                <div key={i} className={`reveal reveal-delay-${Math.min(i + 1, 3)}`} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 1, borderRadius: "var(--radius-md)", overflow: "hidden" }}>
                                    <div style={{ padding: "20px 24px", background: "rgba(239,68,68,0.04)", borderLeft: "3px solid rgba(239,68,68,0.3)" }}>
                                        <span style={{ fontSize: "0.7rem", fontWeight: 700, color: "rgba(239,68,68,0.6)", letterSpacing: "0.1em", textTransform: "uppercase" }}>Before</span>
                                        <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.92rem", margin: "6px 0 0" }}>{t.before}</p>
                                    </div>
                                    <div style={{ padding: "20px 24px", background: "rgba(6,182,212,0.04)", borderLeft: "3px solid rgba(6,182,212,0.3)" }}>
                                        <span style={{ fontSize: "0.7rem", fontWeight: 700, color: "#06B6D4", letterSpacing: "0.1em", textTransform: "uppercase" }}>After</span>
                                        <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "0.92rem", margin: "6px 0 0", fontWeight: 500 }}>{t.after}</p>
                                    </div>
                                    <div style={{ padding: "20px 24px", background: "rgba(6,182,212,0.06)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                        <span style={{ fontSize: "1rem", fontWeight: 700, color: "#06B6D4" }}>{t.metric}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Bottom CTA */}
                <section style={{ position: "relative", overflow: "hidden" }}>
                    <div className="gradient-mesh" />
                    <div className="section reveal" style={{ position: "relative", zIndex: 2, textAlign: "center", padding: "100px 24px" }}>
                        <h2 className="section-title text-glow" style={{ textAlign: "center", marginBottom: 16 }}>
                            Ready for Your <span className="text-gradient">Transformation?</span>
                        </h2>
                        <p className="section-subtitle" style={{ margin: "0 auto 40px", textAlign: "center" }}>Join 50+ businesses already growing with CloseLoop.</p>
                        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
                            <Link href="/demo" className="btn-primary btn-pulse" style={{ padding: "18px 44px", fontSize: "1.05rem" }}>
                                Book a Strategy Call
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                            </Link>
                            <Link href="/case-studies" className="btn-secondary" style={{ padding: "18px 44px", fontSize: "1.05rem" }}>See Case Studies</Link>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
