"use client";

import Link from "next/link";

const footerLinks = {
    services: [
        { label: "All Services", href: "/services" },
        { label: "Conversion Websites", href: "/services/conversion-website-development" },
        { label: "AI Voice Agents", href: "/services/ai-voice-call-agents" },
        { label: "Automation & CRM", href: "/services/automation-crm-integration" },
        { label: "Conversion Optimization", href: "/services/conversion-optimization" },
    ],
    company: [
        { label: "About Us", href: "/about" },
        { label: "Our Process", href: "/process" },
        { label: "Case Studies", href: "/case-studies" },
        { label: "Results", href: "/results" },
        { label: "Resources", href: "/resources" },
    ],
    connect: [
        { label: "Book a Demo", href: "/demo" },
        { label: "Contact Us", href: "/contact" },
        { label: "Pricing", href: "/pricing" },
        { label: "Industries", href: "/industries" },
    ],
};

export default function Footer() {
    return (
        <footer style={{ borderTop: "1px solid var(--border-subtle)", background: "var(--bg-secondary)" }}>
            <div style={{ maxWidth: 1280, margin: "0 auto", padding: "64px 24px 40px" }}>
                {/* Main Grid */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 40, marginBottom: 48 }}>
                    {/* Logo + Description */}
                    <div style={{ gridColumn: "span 1" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                            <span style={{ width: 32, height: 32, borderRadius: 8, background: "linear-gradient(135deg, #2563EB, #06B6D4)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.8rem", fontWeight: 800, color: "#fff" }}>CL</span>
                            <span style={{ fontWeight: 700, color: "#fff", fontSize: "1.1rem" }}>Close<span style={{ color: "#06B6D4" }}>Loop</span></span>
                        </div>
                        <p style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.85rem", lineHeight: 1.7, margin: 0 }}>
                            Conversion websites and AI systems that turn your traffic into booked appointments.
                        </p>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 style={{ fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: 16 }}>Services</h4>
                        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                            {footerLinks.services.map((link, i) => (
                                <Link key={i} href={link.href} style={{ color: "rgba(255,255,255,0.5)", textDecoration: "none", fontSize: "0.88rem", transition: "color 0.3s" }}
                                    onMouseEnter={(e) => (e.currentTarget.style.color = "#06B6D4")}
                                    onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.5)")}
                                >{link.label}</Link>
                            ))}
                        </div>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 style={{ fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: 16 }}>Company</h4>
                        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                            {footerLinks.company.map((link, i) => (
                                <Link key={i} href={link.href} style={{ color: "rgba(255,255,255,0.5)", textDecoration: "none", fontSize: "0.88rem", transition: "color 0.3s" }}
                                    onMouseEnter={(e) => (e.currentTarget.style.color = "#06B6D4")}
                                    onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.5)")}
                                >{link.label}</Link>
                            ))}
                        </div>
                    </div>

                    {/* Connect */}
                    <div>
                        <h4 style={{ fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: 16 }}>Connect</h4>
                        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                            {footerLinks.connect.map((link, i) => (
                                <Link key={i} href={link.href} style={{ color: "rgba(255,255,255,0.5)", textDecoration: "none", fontSize: "0.88rem", transition: "color 0.3s" }}
                                    onMouseEnter={(e) => (e.currentTarget.style.color = "#06B6D4")}
                                    onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.5)")}
                                >{link.label}</Link>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div style={{ borderTop: "1px solid var(--border-subtle)", paddingTop: 24, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
                    <p style={{ color: "rgba(255,255,255,0.2)", fontSize: "0.8rem", margin: 0 }}>
                        © {new Date().getFullYear()} CloseLoop Growth Systems. All rights reserved.
                    </p>
                    <div style={{ display: "flex", gap: 20 }}>
                        <Link href="/privacy" style={{ color: "rgba(255,255,255,0.3)", textDecoration: "none", fontSize: "0.8rem", transition: "color 0.3s" }}
                            onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.6)")}
                            onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.3)")}
                        >Privacy Policy</Link>
                        <Link href="/terms" style={{ color: "rgba(255,255,255,0.3)", textDecoration: "none", fontSize: "0.8rem", transition: "color 0.3s" }}
                            onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.6)")}
                            onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.3)")}
                        >Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
