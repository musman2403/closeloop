"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function TermsPage() {
    return (
        <>
            <Navbar />
            <main style={{ background: "var(--bg-primary)", paddingTop: 120 }}>
                <div style={{ maxWidth: 760, margin: "0 auto", padding: "40px 24px 120px" }}>
                    <span style={{ display: "inline-flex", padding: "6px 16px", borderRadius: 9999, background: "rgba(6,182,212,0.08)", border: "1px solid rgba(6,182,212,0.2)", fontSize: "0.75rem", fontWeight: 600, color: "#06B6D4", marginBottom: 24, letterSpacing: "0.05em" }}>Legal</span>
                    <h1 style={{ fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 800, marginBottom: 8, letterSpacing: "-0.02em" }}>Terms of Service</h1>
                    <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.85rem", marginBottom: 48 }}>Last updated: February 2026</p>

                    {[
                        { heading: "1. Agreement to Terms", content: "By accessing or using CloseLoop Growth Systems services, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services." },
                        { heading: "2. Services Description", content: "CloseLoop provides conversion-optimized website development, AI voice call agents, CRM and automation integration, and conversion optimization services for businesses. Specific deliverables, timelines, and terms for each engagement are outlined in individual service agreements." },
                        { heading: "3. Client Responsibilities", content: "You agree to: provide accurate and complete information; grant timely access to necessary accounts and systems; provide feedback within agreed timeframes; ensure compliance with applicable laws for your business; maintain confidentiality of any login credentials provided." },
                        { heading: "4. Intellectual Property", content: "Upon full payment, you own all custom website code, designs, and content created specifically for your project. CloseLoop retains ownership of proprietary tools, frameworks, AI models, and pre-existing intellectual property used in service delivery. We reserve the right to showcase work in our portfolio unless otherwise agreed." },
                        { heading: "5. AI Services Terms", content: "AI voice agents operate under your business name and on your behalf. You are responsible for ensuring the AI agent's scripts and responses comply with your industry's regulations. CloseLoop is not liable for decisions made based on AI interactions. Call recordings are governed by applicable local and federal laws—it is your responsibility to ensure proper consent disclosures." },
                        { heading: "6. Payment Terms", content: "Payment terms are outlined in individual service agreements. We typically require a deposit before project commencement. Late payments may result in service suspension. All fees are non-refundable once work has commenced, unless otherwise specified in your agreement." },
                        { heading: "7. Limitation of Liability", content: "CloseLoop provides services on an 'as-is' basis. While we strive for the best results, we do not guarantee specific revenue outcomes or conversion metrics. Our total liability shall not exceed the total fees paid for the relevant service engagement. We are not liable for indirect, incidental, or consequential damages." },
                        { heading: "8. Termination", content: "Either party may terminate a service engagement with 30 days written notice. Upon termination: completed work will be delivered; outstanding payments become due immediately; ongoing services (AI agents, automation) will be deactivated after a 14-day transition period." },
                        { heading: "9. Confidentiality", content: "Both parties agree to maintain confidentiality of proprietary information shared during the engagement. This includes business strategies, customer data, pricing information, and technical specifications." },
                        { heading: "10. Governing Law", content: "These terms are governed by applicable law. Any disputes will be resolved through good-faith negotiation before pursuing formal legal proceedings." },
                        { heading: "11. Contact", content: "For questions about these Terms of Service, contact us at: legal@closeloop.io" },
                    ].map((section, i) => (
                        <div key={i} style={{ marginBottom: 36 }}>
                            <h2 style={{ fontSize: "1.15rem", fontWeight: 700, marginBottom: 10 }}>{section.heading}</h2>
                            <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.95rem", lineHeight: 1.8, margin: 0 }}>{section.content}</p>
                        </div>
                    ))}
                </div>
            </main>
            <Footer />
        </>
    );
}
