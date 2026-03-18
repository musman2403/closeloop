"use client";

import { useState, useEffect } from "react";

const navLinks = [
    { label: "Services", href: "/services" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "Process", href: "/process" },
    { label: "Pricing", href: "/pricing" },
    { label: "About", href: "/about" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                zIndex: 100,
                padding: scrolled ? "12px 32px" : "18px 32px",
                background: scrolled ? "rgba(11, 15, 20, 0.9)" : "transparent",
                backdropFilter: scrolled ? "blur(20px)" : "none",
                WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
                borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "1px solid transparent",
                transition: "all 0.4s ease",
            }}
        >
            <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                {/* Logo */}
                <a href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", color: "#fff", fontWeight: 700, fontSize: "1.25rem" }}>
                    <span style={{ width: 34, height: 34, borderRadius: 9, background: "linear-gradient(135deg, #2563EB, #06B6D4)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.9rem", fontWeight: 800 }}>CL</span>
                    <span>Close<span style={{ color: "#06B6D4" }}>Loop</span></span>
                </a>

                {/* Desktop Links */}
                <div style={{ display: "flex", alignItems: "center", gap: 28 }} className="nav-desktop">
                    {navLinks.map((link, i) => (
                        <a
                            key={i}
                            href={link.href}
                            style={{ color: "rgba(255,255,255,0.65)", textDecoration: "none", fontSize: "0.88rem", fontWeight: 500, transition: "color 0.3s" }}
                            onMouseEnter={(e) => (e.currentTarget.style.color = "#06B6D4")}
                            onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.65)")}
                        >
                            {link.label}
                        </a>
                    ))}
                    <a href="/demo" className="btn-primary" style={{ padding: "10px 22px", fontSize: "0.84rem" }}>Book a Call</a>
                </div>

                {/* Mobile Toggle */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="nav-mobile-toggle"
                    style={{ display: "none", background: "none", border: "none", color: "#fff", cursor: "pointer", padding: 4 }}
                >
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        {menuOpen ? <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></> : <><line x1="3" y1="8" x2="21" y2="8" /><line x1="3" y1="16" x2="21" y2="16" /></>}
                    </svg>
                </button>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div
                    className="nav-mobile-menu"
                    style={{
                        position: "absolute",
                        top: "100%",
                        left: 0,
                        right: 0,
                        background: "rgba(11, 15, 20, 0.96)",
                        backdropFilter: "blur(20px)",
                        borderBottom: "1px solid rgba(255,255,255,0.06)",
                        padding: "20px 32px",
                        display: "flex",
                        flexDirection: "column",
                        gap: 4,
                    }}
                >
                    {navLinks.map((link, i) => (
                        <a
                            key={i}
                            href={link.href}
                            onClick={() => setMenuOpen(false)}
                            style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none", fontSize: "0.95rem", fontWeight: 500, padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,0.04)" }}
                        >
                            {link.label}
                        </a>
                    ))}
                    <a href="/demo" className="btn-primary" onClick={() => setMenuOpen(false)} style={{ marginTop: 12, textAlign: "center", padding: "12px 24px", fontSize: "0.9rem" }}>Book a Call</a>
                </div>
            )}

            <style jsx>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-toggle { display: block !important; }
        }
      `}</style>
        </nav>
    );
}
