import React, { useEffect, useRef } from "react";

const ORBIT_NODES = [
  { label: "AI / ML", angleOffset: 0.2, radiusScale: 1.0, accent: "#38BDF8" },
  { label: "Web & Cloud", angleOffset: 1.8, radiusScale: 1.12, accent: "#60A5FA" },
  { label: "Android / iOS", angleOffset: 3.35, radiusScale: 0.96, accent: "#34D399" },
  { label: "Data Science", angleOffset: 4.9, radiusScale: 1.08, accent: "#F5A623" },
];

export default function TechMotionBackground({ variant = "hero" }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isFooter = variant === "footer";
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let animId = null;
    let isVisible = true;
    let isTabActive = !document.hidden;
    let mouse = { x: -9999, y: -9999, active: false };

    let nodes = [];
    let pulses = [];
    let core = { x: 0, y: 0, radius: 110 };

    const initScene = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(rect.width, 320);
      height = Math.max(rect.height, 280);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const isMobile = width < 768;

      // Anchor the AI Core on the right half on desktop (matching reference balance)
      core = {
        x: isMobile ? width * 0.78 : isFooter ? width * 0.84 : width * 0.75,
        y: isMobile ? height * 0.25 : height * 0.47,
        radius: isMobile ? 64 : isFooter ? 85 : Math.min(width * 0.125, 138),
      };

      // Refined neural mesh nodes weighted subtly across canvas
      const nodeCount = isMobile ? 26 : isFooter ? 38 : 62;
      nodes = Array.from({ length: nodeCount }, (_, idx) => {
        // Concentrate ~65% of nodes toward center-right for clean left typography
        const rightBias = idx < nodeCount * 0.65;
        return {
          x: rightBias
            ? width * 0.36 + Math.random() * width * 0.64
            : Math.random() * width * 0.5,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.32,
          vy: (Math.random() - 0.5) * 0.32,
          r: Math.random() * 1.6 + 1.1,
          amber: Math.random() > 0.85,
        };
      });

      // Travelling data pulses heading toward and radiating from the AI core
      const pulseCount = isMobile ? 8 : 16;
      pulses = Array.from({ length: pulseCount }, () => ({
        angle: Math.random() * Math.PI * 2,
        dist: core.radius * (0.45 + Math.random() * 1.45),
        speed: (Math.random() > 0.5 ? 1 : -1) * (0.35 + Math.random() * 0.55),
        inward: Math.random() > 0.45,
        amber: Math.random() > 0.65,
      }));
    };

    const drawHexagon = (cx, cy, r, rotation = 0) => {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = rotation + (Math.PI / 3) * i;
        const px = cx + r * Math.cos(a);
        const py = cy + r * Math.sin(a);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
    };

    const render = (time) => {
      const t = time * 0.001;
      ctx.clearRect(0, 0, width, height);

      // 1. Subtle deep blue studio lighting behind the AI core
      const ambient = ctx.createRadialGradient(
        core.x,
        core.y,
        12,
        core.x,
        core.y,
        core.radius * 3.1
      );
      ambient.addColorStop(0, isFooter ? "rgba(29, 78, 216, 0.24)" : "rgba(29, 108, 255, 0.32)");
      ambient.addColorStop(0.5, "rgba(11, 42, 122, 0.14)");
      ambient.addColorStop(1, "rgba(6, 19, 38, 0)");
      ctx.fillStyle = ambient;
      ctx.fillRect(0, 0, width, height);

      // 2. Neural Mesh Connections (thin, precision lines)
      const maxDist = width < 768 ? 95 : 132;
      const maxDistSq = maxDist * maxDist;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!prefersReduced) {
          n.x += n.vx;
          n.y += n.vy;

          if (mouse.active) {
            const dx = mouse.x - n.x;
            const dy = mouse.y - n.y;
            const dSq = dx * dx + dy * dy;
            if (dSq < 25000 && dSq > 1) {
              n.x += dx * 0.01;
              n.y += dy * 0.01;
            }
          }

          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < maxDistSq) {
            const fade = 1 - Math.sqrt(distSq) / maxDist;
            const alpha = fade * (isFooter ? 0.16 : 0.24);
            ctx.strokeStyle =
              n.amber || m.amber
                ? `rgba(245, 166, 35, ${alpha})`
                : `rgba(56, 189, 248, ${alpha})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }
      }

      // Draw mesh nodes
      nodes.forEach((n) => {
        ctx.fillStyle = n.amber
          ? "rgba(245, 166, 35, 0.72)"
          : "rgba(56, 189, 248, 0.65)";
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // 3. Precision Concentric AI Core & Orbital Rings (Right Side Focal Visual)
      const coreAlpha = isFooter ? 0.55 : 0.95;
      ctx.save();
      ctx.globalAlpha = coreAlpha;

      // Outer dashed orbit ring
      ctx.save();
      ctx.translate(core.x, core.y);
      ctx.rotate(prefersReduced ? 0 : t * 0.12);
      ctx.setLineDash([4, 8]);
      ctx.strokeStyle = "rgba(56, 189, 248, 0.25)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(0, 0, core.radius * 1.48, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Middle smooth orbit ring
      ctx.strokeStyle = "rgba(56, 189, 248, 0.22)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(core.x, core.y, core.radius * 1.04, 0, Math.PI * 2);
      ctx.stroke();

      // Rotating outer hexagon
      drawHexagon(core.x, core.y, core.radius * 0.68, prefersReduced ? 0.2 : t * 0.2);
      ctx.strokeStyle = "rgba(56, 189, 248, 0.45)";
      ctx.fillStyle = "rgba(10, 26, 74, 0.45)";
      ctx.lineWidth = 1.4;
      ctx.fill();
      ctx.stroke();

      // Counter-rotating inner hexagon
      drawHexagon(core.x, core.y, core.radius * 0.4, prefersReduced ? -0.3 : -t * 0.34);
      ctx.strokeStyle = "rgba(245, 166, 35, 0.65)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Pulsing AI center node
      const pulseScale = prefersReduced ? 1 : 1 + Math.sin(t * 2.4) * 0.16;
      ctx.fillStyle = "rgba(56, 189, 248, 0.22)";
      ctx.beginPath();
      ctx.arc(core.x, core.y, 16 * pulseScale, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#38BDF8";
      ctx.beginPath();
      ctx.arc(core.x, core.y, 5.5, 0, Math.PI * 2);
      ctx.fill();

      // Center subtle label ("AI CORE")
      if (!isFooter && width >= 640) {
        ctx.font = "700 9.5px Inter, system-ui, sans-serif";
        ctx.fillStyle = "rgba(226, 232, 240, 0.85)";
        ctx.textAlign = "center";
        ctx.fillText("AI CORE", core.x, core.y + 24);
      }

      // 4. Orbiting Service Nodes (AI/ML, Web & Cloud, Android/iOS, Data Science)
      if (!isFooter) {
        ORBIT_NODES.forEach((sat) => {
          const angle = sat.angleOffset + (prefersReduced ? 0 : t * 0.16);
          const dist = core.radius * 1.48 * sat.radiusScale;
          const sx = core.x + Math.cos(angle) * dist;
          const sy = core.y + Math.sin(angle) * dist;

          // Connecting fiber line to AI Core
          ctx.strokeStyle = "rgba(56, 189, 248, 0.24)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(core.x, core.y);
          ctx.lineTo(sx, sy);
          ctx.stroke();

          // Travelling signal dot along fiber
          if (!prefersReduced) {
            const prog = (t * 0.45 + sat.angleOffset) % 1;
            const px = core.x + (sx - core.x) * prog;
            const py = core.y + (sy - core.y) * prog;
            ctx.fillStyle = sat.accent;
            ctx.beginPath();
            ctx.arc(px, py, 2.3, 0, Math.PI * 2);
            ctx.fill();
          }

          // Satellite halo + dot
          ctx.fillStyle = "rgba(6, 19, 38, 0.9)";
          ctx.strokeStyle = sat.accent;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(sx, sy, 6.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          // Crisp minimalist pill label beside node (desktop/tablet)
          if (width >= 768) {
            ctx.font = "600 10.5px Inter, system-ui, sans-serif";
            ctx.textAlign = "left";
            const textW = ctx.measureText(sat.label).width;
            const lx = sx + 12;
            const ly = sy - 10;

            ctx.fillStyle = "rgba(8, 22, 52, 0.78)";
            ctx.strokeStyle = "rgba(148, 163, 184, 0.22)";
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.roundRect(lx, ly, textW + 14, 20, 10);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = "rgba(241, 245, 249, 0.92)";
            ctx.fillText(sat.label, lx + 7, ly + 13.5);
          }
        });
      }

      // 5. Radial Data Stream Pulses
      pulses.forEach((p) => {
        if (!prefersReduced) {
          p.dist += p.inward ? -Math.abs(p.speed) : Math.abs(p.speed);
          if (p.dist < 18) p.dist = core.radius * 1.9;
          if (p.dist > core.radius * 2.0) p.dist = 22;
        }
        const px = core.x + Math.cos(p.angle) * p.dist;
        const py = core.y + Math.sin(p.angle) * p.dist;
        ctx.fillStyle = p.amber
          ? "rgba(245, 166, 35, 0.78)"
          : "rgba(56, 189, 248, 0.72)";
        ctx.beginPath();
        ctx.arc(px, py, 2, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.restore();
    };

    initScene();

    if (prefersReduced) {
      render(0);
    } else {
      const loop = (time) => {
        if (isVisible && isTabActive) {
          render(time);
        }
        animId = requestAnimationFrame(loop);
      };
      animId = requestAnimationFrame(loop);
    }

    const onResize = () => {
      initScene();
      if (prefersReduced) render(0);
    };
    const onVisibility = () => {
      isTabActive = !document.hidden;
    };
    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };
    const onPointerLeave = () => {
      mouse.active = false;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerleave", onPointerLeave);

    return () => {
      if (animId) cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [variant]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
      {/* Directional dark-navy editorial vignette: ultra-clean left text, glowing right AI system */}
      <div
        className={`absolute inset-0 ${
          variant === "footer"
            ? "bg-gradient-to-b from-[#061326]/78 via-[#071836]/72 to-[#050F24]/86"
            : "bg-gradient-to-r from-[#061326]/95 via-[#061326]/78 to-[#061326]/20"
        }`}
      />
    </div>
  );
}