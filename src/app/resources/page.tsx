"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const resources = [
    {
        category: "Conversion Strategy",
        items: [
            { title: "The 5-Second Rule: Why Lead Response Time Makes or Breaks Revenue", description: "Research shows the first responder wins 78% of deals. Learn how to engineer sub-5-second response times into your business.", tag: "Guide", readTime: "8 min" },
            { title: "Anatomy of a High-Converting Service Business Website", description: "A deep dive into the 7 elements every conversion-optimized website must have—and why most agencies get them wrong.", tag: "Breakdown", readTime: "12 min" },
            { title: "Why Your Website Traffic Isn't Converting (And How to Fix It)", description: "Common conversion killers we see in 90% of service business websites, plus the exact changes that drive 3x more bookings.", tag: "Analysis", readTime: "6 min" },
        ],
    },
    {
        category: "AI Automation",
        items: [
            { title: "AI Voice Agents vs. Answering Services: The ROI Comparison", description: "A cost-benefit analysis showing why AI voice agents deliver 10x the ROI of traditional answering services.", tag: "Comparison", readTime: "7 min" },
            { title: "How to Qualify Leads 24/7 Without Hiring Another Person", description: "The step-by-step framework we use to build AI qualification systems that book appointments while you sleep.", tag: "Framework", readTime: "10 min" },
            { title: "The Future of Customer Communication for Service Businesses", description: "Trends in AI, automation, and communication that will define the next 5 years of service business growth.", tag: "Insights", readTime: "9 min" },
        ],
    },
    {
        category: "Growth Systems",
        items: [
            { title: "The CloseLoop Framework: Building an End-to-End Growth Machine", description: "Our complete methodology for turning traffic into booked appointments, from first click to confirmed calendar slot.", tag: "Framework", readTime: "15 min" },
            { title: "Reducing No-Shows by 70%: The Automation Playbook", description: "The exact reminder sequences, confirmation flows, and re-engagement tactics that cut no-show rates dramatically.", tag: "Playbook", readTime: "8 min" },
            { title: "Scaling Without Scaling Your Team: The Automation-First Approach", description: "How to grow your revenue by 3-5x without proportionally growing headcount, using intelligent systems.", tag: "Strategy", readTime: "11 min" },
        ],
    },
];

export default function ResourcesPage() {
    useScrollReveal();

    return (
        <>
            <Navbar />
            <main style={{ background: "var(--bg-primary)" }}>
                {/* Hero */}
                <section style={{ position: "relative", paddingTop: 140, paddingBottom: 80, overflow: "hidden" }}>
                    <div className="gradient-mesh" />
                    <div style={{ position: "relative", zIndex: 2, textAlign: "center", maxWidth: 720, margin: "0 auto", padding: "0 24px" }}>
                        <span className="section-label reveal" style={{ justifyContent: "center" }}>Resources</span>
                        <h1 className="section-title reveal reveal-delay-1 text-glow" style={{ fontSize: "clamp(2.2rem, 5vw, 3.5rem)", textAlign: "center" }}>
                            Insights & <span className="text-gradient">Growth Frameworks</span>
                        </h1>
                        <p className="section-subtitle reveal reveal-delay-2" style={{ margin: "0 auto", textAlign: "center" }}>
                            Actionable strategies, AI automation breakdowns, and conversion frameworks from the CloseLoop team.
                        </p>
                    </div>
                </section>

                {/* Resource Sections */}
                {resources.map((section, i) => (
                    <section key={i} style={{ background: i % 2 === 0 ? "var(--bg-secondary)" : "var(--bg-primary)" }}>
                        <div className="section" style={{ maxWidth: 1000, margin: "0 auto" }}>
                            <span className="section-label reveal">{section.category}</span>
                            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20, marginTop: 28 }}>
                                {section.items.map((item, j) => (
                                    <div key={j} className={`glass-card reveal reveal-delay-${j + 1}`} style={{ padding: "32px 28px", display: "flex", flexDirection: "column", cursor: "pointer", transition: "transform 0.3s, border-color 0.3s" }}>
                                        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                                            <span style={{ padding: "3px 10px", borderRadius: 9999, background: "rgba(6,182,212,0.08)", border: "1px solid rgba(6,182,212,0.15)", fontSize: "0.7rem", fontWeight: 700, color: "#06B6D4" }}>{item.tag}</span>
                                            <span style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.3)" }}>{item.readTime}</span>
                                        </div>
                                        <h3 style={{ fontSize: "1.05rem", fontWeight: 700, marginBottom: 10, lineHeight: 1.3 }}>{item.title}</h3>
                                        <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.88rem", lineHeight: 1.6, margin: 0, flex: 1 }}>{item.description}</p>
                                        <div style={{ marginTop: 20, display: "flex", alignItems: "center", gap: 6, fontSize: "0.85rem", color: "#06B6D4", fontWeight: 600 }}>
                                            Read More
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                ))}

                {/* Newsletter CTA */}
                <section style={{ position: "relative", overflow: "hidden" }}>
                    <div className="gradient-mesh" />
                    <div className="section reveal" style={{ position: "relative", zIndex: 2, textAlign: "center", padding: "100px 24px" }}>
                        <h2 className="section-title text-glow" style={{ textAlign: "center", marginBottom: 16 }}>
                            Get Growth <span className="text-gradient">Insights Weekly</span>
                        </h2>
                        <p className="section-subtitle" style={{ margin: "0 auto 40px", textAlign: "center" }}>
                            Join 2,000+ business owners getting actionable growth strategies delivered to their inbox.
                        </p>
                        <form onSubmit={(e) => e.preventDefault()} style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", maxWidth: 500, margin: "0 auto" }}>
                            <input type="email" placeholder="your@email.com" style={{ flex: 1, minWidth: 200, padding: "14px 18px", fontSize: "0.95rem", color: "#fff", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, outline: "none", fontFamily: "inherit" }} />
                            <button type="submit" className="btn-primary" style={{ border: "none", padding: "14px 28px", fontSize: "0.95rem" }}>Subscribe</button>
                        </form>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
