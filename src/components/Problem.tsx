"use client";

import { useEffect, useRef, useState } from "react";

function AnimatedCounter({ end, suffix = "", duration = 2000 }: { end: number; suffix?: string; duration?: number }) {
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLSpanElement>(null);
    const started = useRef(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !started.current) {
                    started.current = true;
                    const startTime = performance.now();
                    const animate = (now: number) => {
                        const elapsed = now - startTime;
                        const progress = Math.min(elapsed / duration, 1);
                        const eased = 1 - Math.pow(1 - progress, 3);
                        setCount(Math.round(eased * end));
                        if (progress < 1) requestAnimationFrame(animate);
                    };
                    requestAnimationFrame(animate);
                }
            },
            { threshold: 0.5 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [end, duration]);

    return (
        <span ref={ref} className="counter-value">
            {count}
            {suffix}
        </span>
    );
}

export default function Problem() {
    const stats = [
        { value: 78, suffix: "%", label: "of leads lost to slow follow-up" },
        { value: 62, suffix: "%", label: "of calls go unanswered" },
        { value: 5, suffix: "x", label: "more bookings with instant response" },
    ];

    return (
        <section
            id="problem"
            style={{
                position: "relative",
                background: "var(--bg-secondary)",
            }}
        >
            <div className="section">
                <div style={{ textAlign: "center", maxWidth: 720, margin: "0 auto" }}>
                    <span className="section-label reveal" style={{ justifyContent: "center" }}>
                        The Problem
                    </span>
                    <h2
                        className="section-title reveal reveal-delay-1"
                        style={{ textAlign: "center" }}
                    >
                        Your Website Looks Good.{" "}
                        <span className="text-gradient">It Doesn&apos;t Sell.</span>
                    </h2>
                    <p
                        className="section-subtitle reveal reveal-delay-2"
                        style={{ margin: "0 auto 24px", textAlign: "center" }}
                    >
                        You&apos;re paying for traffic, but visitors don&apos;t convert. Calls go
                        unanswered. Leads forget you. Staff misses follow-ups.{" "}
                        <span style={{ color: "#fff", fontWeight: 600 }}>
                            Every delay costs real revenue.
                        </span>
                    </p>
                    <p
                        className="reveal reveal-delay-3"
                        style={{
                            fontSize: "1.1rem",
                            fontWeight: 600,
                            color: "#06B6D4",
                            marginBottom: 60,
                        }}
                    >
                        Most agencies deliver designs. We deliver booked customers.
                    </p>
                </div>

                {/* Stat Counters */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                        gap: 32,
                        maxWidth: 800,
                        margin: "0 auto",
                    }}
                >
                    {stats.map((stat, i) => (
                        <div
                            key={i}
                            className={`glass-card reveal reveal-delay-${i + 1}`}
                            style={{
                                padding: "40px 28px",
                                textAlign: "center",
                            }}
                        >
                            <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                            <p
                                style={{
                                    color: "rgba(255,255,255,0.55)",
                                    fontSize: "0.9rem",
                                    marginTop: 10,
                                    lineHeight: 1.5,
                                }}
                            >
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
