"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const steps = [
    { step: "01", title: "Discovery", description: "We start by understanding your business, audience, and growth goals. Through a deep-dive audit, we identify conversion gaps, missed lead opportunities, and automation potential.", deliverables: ["Business & competitor analysis", "Current funnel audit", "Opportunity assessment report"] },
    { step: "02", title: "Strategy", description: "We define your conversion architecture—the exact system structure, messaging, and automation flows needed to capture, qualify, and book leads at scale.", deliverables: ["Conversion strategy document", "Funnel flow mapping", "Technology stack recommendation"] },
    { step: "03", title: "Build", description: "Our team builds your entire growth system—conversion website, AI voice agent, CRM pipelines, and automation sequences—as one integrated machine.", deliverables: ["Conversion-optimized website", "AI voice agent deployment", "CRM & automation setup"] },
    { step: "04", title: "Deploy", description: "We launch your system with monitoring in place. Everything goes live together—website, AI agent, follow-up sequences—so leads start flowing immediately.", deliverables: ["Full system launch", "Tracking & analytics activation", "Team training & handoff"] },
    { step: "05", title: "Optimize", description: "Launch is just the start. We continuously monitor conversion data, call recordings, and funnel metrics to refine and improve results month after month.", deliverables: ["Monthly performance reports", "A/B testing program", "Ongoing script & funnel refinement"] },
];

export default function ProcessPage() {
    useScrollReveal();

    return (
        <>
            <Navbar />
            <main style={{ background: "var(--bg-primary)" }}>
                {/* Hero */}
                <section style={{ position: "relative", paddingTop: 140, paddingBottom: 80, overflow: "hidden" }}>
                    <div className="gradient-mesh" />
                    <div style={{ position: "relative", zIndex: 2, textAlign: "center", maxWidth: 720, margin: "0 auto", padding: "0 24px" }}>
                        <span className="section-label reveal" style={{ justifyContent: "center" }}>Our Process</span>
                        <h1 className="section-title reveal reveal-delay-1 text-glow" style={{ fontSize: "clamp(2.2rem, 5vw, 3.5rem)", textAlign: "center" }}>
                            A Proven Path From Idea to{" "}<span className="text-gradient">Automated Revenue</span>
                        </h1>
                        <p className="section-subtitle reveal reveal-delay-2" style={{ margin: "0 auto", textAlign: "center" }}>
                            Every engagement follows our 5-step methodology—designed to minimize risk, maximize speed, and deliver measurable results.
                        </p>
                    </div>
                    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 80, background: "linear-gradient(to top, var(--bg-secondary), transparent)", zIndex: 2 }} />
                </section>

                {/* Timeline Steps */}
                {steps.map((s, i) => (
                    <section key={i} style={{ background: i % 2 === 0 ? "var(--bg-secondary)" : "var(--bg-primary)" }}>
                        <div className="section" style={{ maxWidth: 900, margin: "0 auto" }}>
                            <div className="reveal" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 40, alignItems: "center" }}>
                                <div>
                                    <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
                                        <div style={{ width: 56, height: 56, borderRadius: 14, background: "var(--accent-gradient)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem", fontWeight: 800, color: "#fff", flexShrink: 0 }}>{s.step}</div>
                                        <h2 style={{ fontSize: "clamp(1.4rem, 3vw, 1.8rem)", fontWeight: 700 }}>{s.title}</h2>
                                    </div>
                                    <p style={{ fontSize: "1rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.8 }}>{s.description}</p>
                                </div>
                                <div className="glass-card" style={{ padding: "28px 24px" }}>
                                    <h3 style={{ fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.35)", marginBottom: 16 }}>Key Deliverables</h3>
                                    {s.deliverables.map((d, j) => (
                                        <div key={j} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12, fontSize: "0.92rem", color: "rgba(255,255,255,0.7)" }}>
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
                                            {d}
                                        </div>
                                    ))}
                                </div>
                            </div>
                            {i < steps.length - 1 && (
                                <div className="reveal" style={{ display: "flex", justifyContent: "center", padding: "40px 0 0" }}>
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgba(6,182,212,0.3)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12l7 7 7-7" /></svg>
                                </div>
                            )}
                        </div>
                    </section>
                ))}

                {/* Bottom CTA */}
                <section style={{ position: "relative", overflow: "hidden" }}>
                    <div className="gradient-mesh" />
                    <div className="section reveal" style={{ position: "relative", zIndex: 2, textAlign: "center", padding: "100px 24px" }}>
                        <h2 className="section-title text-glow" style={{ textAlign: "center", marginBottom: 16 }}>
                            Ready to Start <span className="text-gradient">Your Growth Journey?</span>
                        </h2>
                        <p className="section-subtitle" style={{ margin: "0 auto 40px", textAlign: "center" }}>Step 1 begins with a conversation. Let&apos;s talk about your goals.</p>
                        <Link href="/contact" className="btn-primary btn-pulse" style={{ padding: "18px 44px", fontSize: "1.05rem" }}>
                            Book a Discovery Call
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                        </Link>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
