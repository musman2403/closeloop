"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const serviceData: Record<string, {
    title: string; tagline: string; description: string;
    heroDescription: string;
    deliverables: string[]; outcomes: { value: string; label: string }[];
    process: { step: string; title: string; description: string }[];
    useCases: string[]; faq: { q: string; a: string }[];
}> = {
    "conversion-website-development": {
        title: "Conversion Website Development",
        tagline: "Websites engineered to book, not just impress.",
        heroDescription: "We don't build brochures. We build revenue systems disguised as websites. Every element—from headline to button placement—is strategically designed to convert visitors into booked appointments.",
        description: "Most agencies hand you a pretty design and call it done. We architect conversion funnels where every scroll, every click, and every micro-interaction is intentional. The result? Websites that consistently turn traffic into revenue.",
        deliverables: [
            "Conversion-optimized site architecture",
            "Persuasive copywriting for every page",
            "Mobile-first responsive design",
            "Speed optimization (sub-2s load times)",
            "Integrated booking & scheduling system",
            "SEO technical foundation",
            "Analytics & conversion tracking",
            "CRM integration",
        ],
        outcomes: [
            { value: "60%", label: "Average increase in conversion rate" },
            { value: "<2s", label: "Page load time" },
            { value: "3.5x", label: "More booked appointments" },
        ],
        process: [
            { step: "01", title: "Conversion Audit", description: "We analyze your current site, competitors, and audience to identify conversion opportunities." },
            { step: "02", title: "Strategy & Wireframing", description: "We map the optimal user journey and create wireframes focused on driving action." },
            { step: "03", title: "Design & Development", description: "High-fidelity design and clean code, built for speed and persuasion." },
            { step: "04", title: "Launch & Optimize", description: "Go live with tracking in place, then refine based on real user data." },
        ],
        useCases: ["Medical clinics needing more patient bookings", "Real estate agencies wanting more listing inquiries", "Home service companies filling their calendar", "Consultants building authority and generating leads"],
        faq: [
            { q: "How long does a website build take?", a: "Typical projects launch in 2-4 weeks, depending on complexity and content readiness." },
            { q: "Do you write the copy too?", a: "Yes. Conversion copywriting is included in every build—it's one of the biggest conversion levers." },
            { q: "Will my site be mobile-friendly?", a: "Absolutely. We design mobile-first, ensuring your site converts on every device." },
        ],
    },
    "ai-voice-call-agents": {
        title: "AI Voice Call Agents",
        tagline: "Never miss a call. Never lose a lead.",
        heroDescription: "Your AI receptionist answers every call instantly—24/7, 365 days a year. It qualifies leads, handles common questions, and books appointments directly into your calendar with natural, human-like conversation.",
        description: "62% of calls to service businesses go unanswered. Each missed call is lost revenue. Our AI voice agents eliminate this problem entirely by answering instantly, qualifying prospects with custom logic, and scheduling appointments in real time.",
        deliverables: [
            "Custom AI voice agent trained on your business",
            "Natural language conversation flows",
            "Lead qualification scripting & logic",
            "Real-time calendar booking integration",
            "CRM logging with conversation summaries",
            "Multilingual capability",
            "Call recording & analytics dashboard",
            "Ongoing script optimization",
        ],
        outcomes: [
            { value: "0", label: "Missed calls" },
            { value: "24/7", label: "Availability" },
            { value: "85%", label: "Caller satisfaction rate" },
        ],
        process: [
            { step: "01", title: "Discovery Call", description: "We learn your business, common caller questions, and qualification criteria." },
            { step: "02", title: "Script & Flow Design", description: "We build conversation flows that sound natural and qualify leads effectively." },
            { step: "03", title: "Deploy & Integrate", description: "Your AI agent goes live, connected to your calendar and CRM." },
            { step: "04", title: "Monitor & Refine", description: "We analyze call data and optimize scripts for higher conversion." },
        ],
        useCases: ["Medical practices with high call volumes", "After-hours lead capture for any business", "Multilingual customer bases", "Businesses with seasonal call spikes"],
        faq: [
            { q: "Does it sound robotic?", a: "No. Our AI agents use advanced natural language processing for human-like conversations that callers trust." },
            { q: "Can it handle complex questions?", a: "Yes. We train it on your specific FAQs, objections, and qualification criteria." },
            { q: "What happens if it can't handle a call?", a: "It seamlessly escalates to your team with full context, so nothing falls through the cracks." },
        ],
    },
    "automation-crm-integration": {
        title: "Automation & CRM Integration",
        tagline: "Follow-up sequences that run themselves.",
        heroDescription: "We build intelligent automation that nurtures leads, recovers missed opportunities, and keeps your calendar full—all without your team lifting a finger.",
        description: "Speed wins deals. The business that responds first wins 78% of the time. Our automation systems ensure every lead gets instant, personalized follow-up through SMS, email, and smart sequences that run 24/7.",
        deliverables: [
            "CRM setup & pipeline configuration",
            "SMS & email nurturing sequences",
            "Missed-call text-back automation",
            "Appointment reminder flows",
            "Re-engagement campaigns for cold leads",
            "Lead scoring & automated tagging",
            "Review request automation",
            "Monthly performance reporting",
        ],
        outcomes: [
            { value: "35%", label: "Increase in show-up rates" },
            { value: "78%", label: "Leads recovered from follow-up" },
            { value: "50%", label: "Less manual admin work" },
        ],
        process: [
            { step: "01", title: "Workflow Mapping", description: "We map every customer touchpoint and identify automation opportunities." },
            { step: "02", title: "System Setup", description: "CRM configuration, pipeline design, and sequence building." },
            { step: "03", title: "Content & Messaging", description: "We write every SMS, email, and reminder for maximum engagement." },
            { step: "04", title: "Activate & Optimize", description: "Launch automations and refine based on open rates, responses, and bookings." },
        ],
        useCases: ["Businesses losing leads to slow follow-up", "Teams overwhelmed with manual admin work", "Companies with high no-show rates", "Multi-location businesses needing consistent processes"],
        faq: [
            { q: "Which CRM do you use?", a: "We work with GoHighLevel, HubSpot, and custom solutions depending on your needs." },
            { q: "Will it feel spammy?", a: "Never. Our sequences are value-driven, well-timed, and personalized to feel human." },
            { q: "Can you automate review collection?", a: "Yes. We set up automatic review requests triggered after successful appointments." },
        ],
    },
    "conversion-optimization": {
        title: "Conversion Optimization (CRO)",
        tagline: "More revenue from the same traffic.",
        heroDescription: "We continuously analyze visitor behavior, call data, and conversion metrics to squeeze maximum revenue from every dollar you spend on traffic.",
        description: "Most businesses optimize once and forget. We treat CRO as an ongoing discipline—running A/B tests, refining call scripts, and analyzing funnel data to compound your conversion improvements month after month.",
        deliverables: [
            "Monthly conversion analysis reports",
            "A/B testing on pages, forms & CTAs",
            "Heatmap & session recording analysis",
            "Call script refinement",
            "Funnel optimization recommendations",
            "Landing page variant testing",
            "Conversion analytics dashboards",
            "Quarterly strategy reviews",
        ],
        outcomes: [
            { value: "25%", label: "Average conversion lift per quarter" },
            { value: "2-3x", label: "ROI improvement over 6 months" },
            { value: "∞", label: "Compounding returns" },
        ],
        process: [
            { step: "01", title: "Baseline Audit", description: "We measure your current conversion rates across every touchpoint." },
            { step: "02", title: "Hypothesis & Testing", description: "Data-driven hypotheses turned into systematic A/B tests." },
            { step: "03", title: "Implement Winners", description: "Winning variants are deployed, losers are scrapped." },
            { step: "04", title: "Report & Iterate", description: "Monthly reports with clear insights and next optimization priorities." },
        ],
        useCases: ["Businesses spending on ads but not converting", "Sites with high traffic but low bookings", "Companies wanting to maximize existing investments", "Post-launch optimization of new websites"],
        faq: [
            { q: "How soon will we see results?", a: "Most clients see measurable improvements within the first 30 days of testing." },
            { q: "Do you need access to our ad accounts?", a: "Not necessarily, but it helps us understand traffic quality and optimize end-to-end." },
            { q: "What tools do you use?", a: "Google Analytics, Hotjar, VWO, and custom dashboards tailored to your KPIs." },
        ],
    },
};

export default function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    useScrollReveal();
    const { slug } = require("react").use(params);
    const service = serviceData[slug];

    if (!service) {
        return (
            <>
                <Navbar />
                <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 20, padding: 40 }}>
                    <h1 style={{ fontSize: "2rem", fontWeight: 700 }}>Service Not Found</h1>
                    <Link href="/services" className="btn-primary">View All Services</Link>
                </div>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Navbar />
            <main style={{ background: "var(--bg-primary)" }}>
                {/* Hero */}
                <section style={{ position: "relative", paddingTop: 140, paddingBottom: 80, overflow: "hidden" }}>
                    <div className="gradient-mesh" />
                    <div className="gradient-mesh-orb" style={{ width: 450, height: 450, background: "radial-gradient(circle, rgba(37,99,235,0.2) 0%, transparent 70%)", top: "20%", right: "10%", animationDelay: "-4s" }} />
                    <div style={{ position: "relative", zIndex: 2, maxWidth: 760, margin: "0 auto", padding: "0 24px" }}>
                        <Link href="/services" style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "rgba(255,255,255,0.5)", textDecoration: "none", fontSize: "0.85rem", marginBottom: 24 }}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
                            All Services
                        </Link>
                        <span className="section-label reveal">Service Detail</span>
                        <h1 className="section-title reveal reveal-delay-1 text-glow" style={{ fontSize: "clamp(2rem, 5vw, 3rem)" }}>{service.title}</h1>
                        <p className="reveal reveal-delay-1" style={{ fontSize: "1.15rem", color: "#06B6D4", fontWeight: 600, marginBottom: 12 }}>{service.tagline}</p>
                        <p className="section-subtitle reveal reveal-delay-2">{service.heroDescription}</p>
                        <div className="reveal reveal-delay-3" style={{ display: "flex", gap: 16, marginTop: 36, flexWrap: "wrap" }}>
                            <Link href="/contact" className="btn-primary">Get Started<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg></Link>
                            <Link href="/demo" className="btn-secondary">Book a Demo</Link>
                        </div>
                    </div>
                    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 80, background: "linear-gradient(to top, var(--bg-secondary), transparent)", zIndex: 2 }} />
                </section>

                {/* Outcomes Strip */}
                <section style={{ background: "var(--bg-secondary)", padding: "60px 24px" }}>
                    <div style={{ maxWidth: 800, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 24 }}>
                        {service.outcomes.map((o, i) => (
                            <div key={i} className={`glass-card reveal reveal-delay-${i + 1}`} style={{ padding: "32px 24px", textAlign: "center" }}>
                                <div className="counter-value" style={{ fontSize: "2.2rem" }}>{o.value}</div>
                                <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.85rem", marginTop: 6 }}>{o.label}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Deep Description + Deliverables */}
                <section style={{ background: "var(--bg-primary)" }}>
                    <div className="section" style={{ maxWidth: 900, margin: "0 auto" }}>
                        <div className="reveal">
                            <span className="section-label">The Details</span>
                            <h2 className="section-title" style={{ marginBottom: 20 }}>What You Get</h2>
                            <p style={{ fontSize: "1.05rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.8, maxWidth: 700, marginBottom: 48 }}>{service.description}</p>
                        </div>
                        <div className="reveal reveal-delay-1" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
                            {service.deliverables.map((d, i) => (
                                <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "16px 20px", background: "var(--bg-card)", border: "1px solid var(--border-subtle)", borderRadius: "var(--radius-sm)" }}>
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
                                    <span style={{ fontSize: "0.92rem", color: "rgba(255,255,255,0.75)" }}>{d}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Process */}
                <section style={{ background: "var(--bg-secondary)" }}>
                    <div className="section" style={{ maxWidth: 700, margin: "0 auto" }}>
                        <span className="section-label reveal">Our Process</span>
                        <h2 className="section-title reveal reveal-delay-1">How We Deliver</h2>
                        <div style={{ position: "relative", marginTop: 48 }}>
                            <div className="timeline-line" />
                            {service.process.map((step, i) => (
                                <div key={i} className={`reveal reveal-delay-${Math.min(i + 1, 4)}`} style={{ display: "flex", gap: 28, marginBottom: i < service.process.length - 1 ? 48 : 0, position: "relative" }}>
                                    <div className="timeline-dot" />
                                    <div>
                                        <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "#06B6D4", letterSpacing: "0.1em" }}>STEP {step.step}</span>
                                        <h3 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: 6, marginTop: 4 }}>{step.title}</h3>
                                        <p style={{ color: "rgba(255,255,255,0.55)", lineHeight: 1.7, fontSize: "0.95rem" }}>{step.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Use Cases */}
                <section style={{ background: "var(--bg-primary)" }}>
                    <div className="section" style={{ maxWidth: 800, margin: "0 auto" }}>
                        <span className="section-label reveal">Use Cases</span>
                        <h2 className="section-title reveal reveal-delay-1">Perfect For</h2>
                        <div className="reveal reveal-delay-2" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16, marginTop: 32 }}>
                            {service.useCases.map((uc, i) => (
                                <div key={i} className="glass-card" style={{ padding: "24px", display: "flex", alignItems: "center", gap: 14 }}>
                                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: "var(--accent-gradient)", flexShrink: 0 }} />
                                    <span style={{ color: "rgba(255,255,255,0.75)", fontSize: "0.95rem" }}>{uc}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* FAQ */}
                <section style={{ background: "var(--bg-secondary)" }}>
                    <div className="section" style={{ maxWidth: 700, margin: "0 auto" }}>
                        <span className="section-label reveal">FAQ</span>
                        <h2 className="section-title reveal reveal-delay-1" style={{ marginBottom: 40 }}>Common Questions</h2>
                        {service.faq.map((f, i) => (
                            <div key={i} className={`reveal reveal-delay-${Math.min(i + 1, 3)}`} style={{ marginBottom: 28, paddingBottom: 28, borderBottom: i < service.faq.length - 1 ? "1px solid var(--border-subtle)" : "none" }}>
                                <h3 style={{ fontSize: "1.05rem", fontWeight: 600, marginBottom: 8 }}>{f.q}</h3>
                                <p style={{ color: "rgba(255,255,255,0.55)", lineHeight: 1.7, fontSize: "0.95rem", margin: 0 }}>{f.a}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Bottom CTA */}
                <section style={{ position: "relative", overflow: "hidden" }}>
                    <div className="gradient-mesh" />
                    <div className="section reveal" style={{ position: "relative", zIndex: 2, textAlign: "center", padding: "100px 24px" }}>
                        <h2 className="section-title text-glow" style={{ textAlign: "center", marginBottom: 16 }}>
                            Ready to Get Started?
                        </h2>
                        <p className="section-subtitle" style={{ margin: "0 auto 40px", textAlign: "center" }}>
                            Let&apos;s discuss how {service.title.toLowerCase()} can transform your business growth.
                        </p>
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
