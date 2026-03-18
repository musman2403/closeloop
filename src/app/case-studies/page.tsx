"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const caseStudies = [
    {
        client: "Prestige Dental Clinic",
        industry: "Healthcare",
        challenge: "High ad spend with only 12% of website visitors booking consultations. 40% of calls went unanswered during peak hours.",
        solution: "Built a conversion-optimized website with AI voice agent handling all inbound calls, plus automated SMS follow-up for missed leads.",
        results: [
            { value: "340%", label: "Increase in bookings" },
            { value: "0", label: "Missed calls" },
            { value: "$52K", label: "Additional monthly revenue" },
        ],
        services: ["Conversion Website", "AI Voice Agent", "Automation"],
        testimonial: "CloseLoop didn't just build us a website—they built a patient acquisition machine. We went from struggling to fill chairs to having a 3-week waitlist.",
        author: "Dr. Sarah Mitchell, Founder",
    },
    {
        client: "Summit Real Estate Group",
        industry: "Real Estate",
        challenge: "Agents were spending 60% of their time on manual follow-up instead of closing deals. Lead response time averaged 4+ hours.",
        solution: "Deployed AI call agent for instant lead qualification, CRM automation for nurturing sequences, and a conversion-focused listing site.",
        results: [
            { value: "5.2x", label: "ROI in first quarter" },
            { value: "<30s", label: "Lead response time" },
            { value: "67%", label: "Less manual admin work" },
        ],
        services: ["AI Voice Agent", "CRM Integration", "Conversion Website"],
        testimonial: "Our agents are finally doing what they do best—closing deals. The AI handles everything else. It's like hiring 5 assistants for the price of one.",
        author: "James Rivera, Managing Broker",
    },
    {
        client: "ProFlow Plumbing & HVAC",
        industry: "Home Services",
        challenge: "Seasonal call spikes overwhelmed their 2-person office staff. After-hours calls were completely lost. No-show rate was 28%.",
        solution: "24/7 AI voice agent with real-time calendar booking, automated appointment reminders, and missed-call recovery sequences.",
        results: [
            { value: "24/7", label: "Call coverage" },
            { value: "8%", label: "No-show rate (from 28%)" },
            { value: "$38K", label: "Recovered revenue/month" },
        ],
        services: ["AI Voice Agent", "Automation", "CRO"],
        testimonial: "We used to lose half our after-hours calls. Now we book jobs at 2 AM without anyone on staff. Game changer.",
        author: "Mike Torres, Owner",
    },
    {
        client: "Clarity Consulting Partners",
        industry: "Professional Services",
        challenge: "Generic website generating unqualified leads. High cost-per-acquisition with no systematic follow-up process.",
        solution: "Complete conversion system rebuild: new website with lead scoring, AI qualification calls, and intelligent nurturing sequences.",
        results: [
            { value: "4.1x", label: "Return on investment" },
            { value: "73%", label: "Qualified lead rate (from 22%)" },
            { value: "45%", label: "Reduction in CPA" },
        ],
        services: ["Conversion Website", "Automation", "CRO"],
        testimonial: "The quality of leads we get now is incomparable. We went from wasting time on tire-kickers to talking only with ready-to-buy prospects.",
        author: "Angela Park, Managing Partner",
    },
];

export default function CaseStudiesPage() {
    useScrollReveal();

    return (
        <>
            <Navbar />
            <main style={{ background: "var(--bg-primary)" }}>
                {/* Hero */}
                <section style={{ position: "relative", paddingTop: 140, paddingBottom: 80, overflow: "hidden" }}>
                    <div className="gradient-mesh" />
                    <div style={{ position: "relative", zIndex: 2, textAlign: "center", maxWidth: 720, margin: "0 auto", padding: "0 24px" }}>
                        <span className="section-label reveal" style={{ justifyContent: "center" }}>Case Studies</span>
                        <h1 className="section-title reveal reveal-delay-1 text-glow" style={{ fontSize: "clamp(2.2rem, 5vw, 3.5rem)", textAlign: "center" }}>
                            Real Businesses.{" "}<span className="text-gradient">Real Results.</span>
                        </h1>
                        <p className="section-subtitle reveal reveal-delay-2" style={{ margin: "0 auto", textAlign: "center" }}>
                            See how service businesses are using CloseLoop to capture more leads, book more appointments, and grow revenue on autopilot.
                        </p>
                    </div>
                    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 80, background: "linear-gradient(to top, var(--bg-secondary), transparent)", zIndex: 2 }} />
                </section>

                {/* Case Study Cards */}
                {caseStudies.map((cs, i) => (
                    <section key={i} style={{ background: i % 2 === 0 ? "var(--bg-secondary)" : "var(--bg-primary)" }}>
                        <div className="section" style={{ maxWidth: 1000, margin: "0 auto" }}>
                            {/* Header */}
                            <div className="reveal" style={{ marginBottom: 32 }}>
                                <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "#06B6D4", letterSpacing: "0.1em", textTransform: "uppercase" }}>{cs.industry}</span>
                                <h2 style={{ fontSize: "clamp(1.5rem, 3.5vw, 2rem)", fontWeight: 700, marginTop: 4, marginBottom: 8 }}>{cs.client}</h2>
                                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                                    {cs.services.map((s, j) => (
                                        <span key={j} style={{ padding: "4px 12px", borderRadius: 9999, background: "rgba(6,182,212,0.08)", border: "1px solid rgba(6,182,212,0.15)", fontSize: "0.75rem", color: "#06B6D4", fontWeight: 600 }}>{s}</span>
                                    ))}
                                </div>
                            </div>

                            {/* Challenge → Solution → Results */}
                            <div className="reveal reveal-delay-1" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24, marginBottom: 32 }}>
                                <div className="glass-card" style={{ padding: "28px 24px" }}>
                                    <h3 style={{ fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.35)", marginBottom: 14 }}>The Challenge</h3>
                                    <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.92rem", lineHeight: 1.7, margin: 0 }}>{cs.challenge}</p>
                                </div>
                                <div className="glass-card" style={{ padding: "28px 24px" }}>
                                    <h3 style={{ fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.35)", marginBottom: 14 }}>What We Built</h3>
                                    <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.92rem", lineHeight: 1.7, margin: 0 }}>{cs.solution}</p>
                                </div>
                            </div>

                            {/* Results */}
                            <div className="reveal reveal-delay-2" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 20, marginBottom: 36 }}>
                                {cs.results.map((r, j) => (
                                    <div key={j} style={{ textAlign: "center", padding: "24px 16px", background: "rgba(6,182,212,0.04)", border: "1px solid rgba(6,182,212,0.1)", borderRadius: "var(--radius-md)" }}>
                                        <div className="counter-value" style={{ fontSize: "2rem" }}>{r.value}</div>
                                        <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.8rem", marginTop: 4 }}>{r.label}</p>
                                    </div>
                                ))}
                            </div>

                            {/* Testimonial */}
                            <div className="reveal reveal-delay-3" style={{ padding: "28px 32px", borderLeft: "3px solid #06B6D4", background: "rgba(6,182,212,0.03)", borderRadius: "0 var(--radius-md) var(--radius-md) 0" }}>
                                <p style={{ fontSize: "1.05rem", color: "rgba(255,255,255,0.7)", lineHeight: 1.7, fontStyle: "italic", margin: "0 0 12px" }}>&ldquo;{cs.testimonial}&rdquo;</p>
                                <span style={{ fontSize: "0.85rem", color: "#06B6D4", fontWeight: 600 }}>— {cs.author}</span>
                            </div>
                        </div>
                    </section>
                ))}

                {/* Bottom CTA */}
                <section style={{ position: "relative", overflow: "hidden" }}>
                    <div className="gradient-mesh" />
                    <div className="section reveal" style={{ position: "relative", zIndex: 2, textAlign: "center", padding: "100px 24px" }}>
                        <h2 className="section-title text-glow" style={{ textAlign: "center", marginBottom: 16 }}>
                            Your Business Could Be <span className="text-gradient">Next</span>
                        </h2>
                        <p className="section-subtitle" style={{ margin: "0 auto 40px", textAlign: "center" }}>Let&apos;s discuss how we can deliver similar results for your business.</p>
                        <Link href="/contact" className="btn-primary btn-pulse" style={{ padding: "18px 44px", fontSize: "1.05rem" }}>
                            Book a Strategy Call
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                        </Link>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
