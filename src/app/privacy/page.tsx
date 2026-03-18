"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PrivacyPage() {
    return (
        <>
            <Navbar />
            <main style={{ background: "var(--bg-primary)", paddingTop: 120 }}>
                <div style={{ maxWidth: 760, margin: "0 auto", padding: "40px 24px 120px" }}>
                    <span style={{ display: "inline-flex", padding: "6px 16px", borderRadius: 9999, background: "rgba(6,182,212,0.08)", border: "1px solid rgba(6,182,212,0.2)", fontSize: "0.75rem", fontWeight: 600, color: "#06B6D4", marginBottom: 24, letterSpacing: "0.05em" }}>Legal</span>
                    <h1 style={{ fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 800, marginBottom: 8, letterSpacing: "-0.02em" }}>Privacy Policy</h1>
                    <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.85rem", marginBottom: 48 }}>Last updated: February 2026</p>

                    {[
                        { heading: "1. Information We Collect", content: "We collect information you provide directly to us, such as your name, email address, phone number, company name, and any messages you send through our contact forms. We also automatically collect certain information when you visit our website, including your IP address, browser type, operating system, referring URLs, and pages viewed." },
                        { heading: "2. How We Use Your Information", content: "We use the information we collect to: provide, maintain, and improve our services; communicate with you about our services, updates, and promotions; respond to your inquiries and support requests; analyze usage patterns to improve our website and offerings; comply with legal obligations." },
                        { heading: "3. AI & Automation Disclosure", content: "CloseLoop uses AI-powered systems including voice agents and automated follow-up sequences. When you interact with our AI voice agents, your call may be recorded and analyzed to improve service quality. All AI-generated interactions are clearly disclosed. Call recordings are stored securely and retained for a maximum of 90 days unless otherwise required for service delivery." },
                        { heading: "4. Data Sharing", content: "We do not sell your personal information. We may share your information with: service providers who assist in our operations (hosting, analytics, CRM); business partners when you explicitly opt in; legal authorities when required by law or to protect our rights." },
                        { heading: "5. Data Security", content: "We implement industry-standard security measures to protect your information, including encryption in transit (TLS/SSL), secure data storage, access controls, and regular security assessments. However, no method of transmission over the Internet is 100% secure." },
                        { heading: "6. Your Rights", content: "You have the right to: access, update, or delete your personal information; opt out of marketing communications; request a copy of your data; withdraw consent for data processing. To exercise these rights, contact us at privacy@closeloop.io." },
                        { heading: "7. Cookies", content: "We use cookies and similar technologies to enhance your browsing experience, analyze site traffic, and personalize content. You can control cookie settings through your browser preferences." },
                        { heading: "8. Changes to This Policy", content: "We may update this Privacy Policy from time to time. We will notify you of significant changes by posting the updated policy on our website with a revised date." },
                        { heading: "9. Contact Us", content: "If you have questions about this Privacy Policy or our data practices, please contact us at: privacy@closeloop.io" },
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
