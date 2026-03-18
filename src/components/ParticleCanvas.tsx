"use client";

import { useEffect, useRef } from "react";

interface Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    opacity: number;
}

export default function ParticleCanvas() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const mouseRef = useRef({ x: -1000, y: -1000 });
    const particlesRef = useRef<Particle[]>([]);
    const animFrameRef = useRef<number>(0);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const PARTICLE_COUNT = 120;
        const ATTRACT_RADIUS = 250;
        const ATTRACT_FORCE = 0.15;
        const LINE_DISTANCE = 110;
        const FRICTION = 0.98;
        const WANDER_STRENGTH = 0.2;
        const MAX_SPEED = 2.5;

        const resize = () => {
            canvas.width = canvas.offsetWidth * window.devicePixelRatio;
            canvas.height = canvas.offsetHeight * window.devicePixelRatio;
            ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
            initParticles();
        };

        function initParticles() {
            const w = canvas!.offsetWidth;
            const h = canvas!.offsetHeight;
            particlesRef.current = [];
            for (let i = 0; i < PARTICLE_COUNT; i++) {
                const angle = Math.random() * Math.PI * 2;
                const speed = Math.random() * 1.2 + 0.6;
                particlesRef.current.push({
                    x: Math.random() * w,
                    y: Math.random() * h,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed,
                    size: Math.random() * 2 + 1,
                    opacity: Math.random() * 0.4 + 0.2,
                });
            }
        }

        function animate() {
            const w = canvas!.offsetWidth;
            const h = canvas!.offsetHeight;
            ctx!.clearRect(0, 0, w, h);

            const mx = mouseRef.current.x;
            const my = mouseRef.current.y;
            const mouseActive = mx > 0 && my > 0;

            particlesRef.current.forEach((p) => {
                // --- Cursor attraction only ---
                if (mouseActive) {
                    const dx = mx - p.x;
                    const dy = my - p.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < ATTRACT_RADIUS && dist > 1) {
                        const force = ((ATTRACT_RADIUS - dist) / ATTRACT_RADIUS) * ATTRACT_FORCE;
                        p.vx += (dx / dist) * force;
                        p.vy += (dy / dist) * force;
                    }
                }

                // --- Random wandering (always active) ---
                p.vx += (Math.random() - 0.5) * WANDER_STRENGTH;
                p.vy += (Math.random() - 0.5) * WANDER_STRENGTH;

                // --- Friction ---
                p.vx *= FRICTION;
                p.vy *= FRICTION;

                // --- Speed cap ---
                const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
                if (speed > MAX_SPEED) {
                    p.vx = (p.vx / speed) * MAX_SPEED;
                    p.vy = (p.vy / speed) * MAX_SPEED;
                }

                // --- Move ---
                p.x += p.vx;
                p.y += p.vy;

                // --- Wrap around edges ---
                if (p.x < -20) p.x = w + 20;
                if (p.x > w + 20) p.x = -20;
                if (p.y < -20) p.y = h + 20;
                if (p.y > h + 20) p.y = -20;

                // --- Draw particle ---
                ctx!.beginPath();
                ctx!.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx!.fillStyle = `rgba(6, 182, 212, ${p.opacity})`;
                ctx!.fill();

                // --- Glow ---
                ctx!.beginPath();
                ctx!.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2);
                ctx!.fillStyle = `rgba(6, 182, 212, ${p.opacity * 0.1})`;
                ctx!.fill();
            });

            // --- Draw lines between nearby particles ---
            for (let i = 0; i < particlesRef.current.length; i++) {
                const a = particlesRef.current[i];
                for (let j = i + 1; j < particlesRef.current.length; j++) {
                    const b = particlesRef.current[j];
                    const dx = a.x - b.x;
                    const dy = a.y - b.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < LINE_DISTANCE) {
                        const alpha = (1 - dist / LINE_DISTANCE) * 0.15;
                        ctx!.beginPath();
                        ctx!.moveTo(a.x, a.y);
                        ctx!.lineTo(b.x, b.y);
                        ctx!.strokeStyle = `rgba(6, 182, 212, ${alpha})`;
                        ctx!.lineWidth = 0.5;
                        ctx!.stroke();
                    }
                }
            }

            // --- Lines from particles to cursor ---
            if (mouseActive) {
                particlesRef.current.forEach((p) => {
                    const dx = mx - p.x;
                    const dy = my - p.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < ATTRACT_RADIUS) {
                        const alpha = (1 - dist / ATTRACT_RADIUS) * 0.3;
                        ctx!.beginPath();
                        ctx!.moveTo(p.x, p.y);
                        ctx!.lineTo(mx, my);
                        ctx!.strokeStyle = `rgba(37, 99, 235, ${alpha})`;
                        ctx!.lineWidth = 0.8;
                        ctx!.stroke();
                    }
                });
            }

            animFrameRef.current = requestAnimationFrame(animate);
        }

        const handleMouseMove = (e: MouseEvent) => {
            const rect = canvas.getBoundingClientRect();
            mouseRef.current.x = e.clientX - rect.left;
            mouseRef.current.y = e.clientY - rect.top;
        };

        const handleMouseLeave = () => {
            mouseRef.current.x = -1000;
            mouseRef.current.y = -1000;
        };

        resize();
        animate();

        window.addEventListener("resize", resize);
        canvas.addEventListener("mousemove", handleMouseMove);
        canvas.addEventListener("mouseleave", handleMouseLeave);

        return () => {
            window.removeEventListener("resize", resize);
            canvas.removeEventListener("mousemove", handleMouseMove);
            canvas.removeEventListener("mouseleave", handleMouseLeave);
            cancelAnimationFrame(animFrameRef.current);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                zIndex: 1,
                pointerEvents: "auto",
            }}
        />
    );
}
