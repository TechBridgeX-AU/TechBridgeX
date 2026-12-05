"use client";

import React, { useEffect, useRef } from "react";

interface NodePoint {
  x: number;
  y: number;
  originX: number;
  originY: number;
  vx: number;
  vy: number;
  radius: number;
  baseAlpha: number;
  isAnchor: boolean;
  pulsePhase: number;
}

interface Connection {
  from: number;
  to: number;
  pulseProgress: number;
  pulseSpeed: number;
  isBridgeLine: boolean;
}

export function CanvasBridgeHero() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number; isInside: boolean }>({
    x: -1000,
    y: -1000,
    isInside: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let isVisible = true;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let nodes: NodePoint[] = [];
    let connections: Connection[] = [];

    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNetwork();
    };

    const initNetwork = () => {
      nodes = [];
      connections = [];

      const centerX = width / 2;
      const centerY = height / 2;

      // 1. Create Bridge Geometry Nodes (Central Structural 'X' and Horizontal Axis)
      const bridgeCount = Math.min(Math.floor(width / 45), 24);
      const spanWidth = Math.min(width * 0.75, 900);
      const startX = centerX - spanWidth / 2;
      const stepX = spanWidth / (bridgeCount - 1);

      // Horizontal spine
      for (let i = 0; i < bridgeCount; i++) {
        const x = startX + i * stepX;
        const offset = Math.sin((i / (bridgeCount - 1)) * Math.PI) * -30;
        nodes.push({
          x,
          y: centerY + offset,
          originX: x,
          originY: centerY + offset,
          vx: 0,
          vy: 0,
          radius: i === 0 || i === bridgeCount - 1 || i === Math.floor(bridgeCount / 2) ? 3.5 : 2.2,
          baseAlpha: 0.85,
          isAnchor: true,
          pulsePhase: i * 0.2,
        });
      }

      // X-Cross diagonal arms
      const armLength = Math.min(width * 0.35, 260);
      const armNodes = 7;
      for (let i = 1; i <= armNodes; i++) {
        const ratio = i / armNodes;
        const dist = ratio * armLength;

        // Top-left to bottom-right
        nodes.push({
          x: centerX - dist,
          y: centerY - dist * 0.55,
          originX: centerX - dist,
          originY: centerY - dist * 0.55,
          vx: 0,
          vy: 0,
          radius: 2,
          baseAlpha: 0.65,
          isAnchor: false,
          pulsePhase: ratio * Math.PI,
        });
        nodes.push({
          x: centerX + dist,
          y: centerY + dist * 0.55,
          originX: centerX + dist,
          originY: centerY + dist * 0.55,
          vx: 0,
          vy: 0,
          radius: 2,
          baseAlpha: 0.65,
          isAnchor: false,
          pulsePhase: ratio * Math.PI + 1,
        });

        // Bottom-left to top-right
        nodes.push({
          x: centerX - dist,
          y: centerY + dist * 0.55,
          originX: centerX - dist,
          originY: centerY + dist * 0.55,
          vx: 0,
          vy: 0,
          radius: 2,
          baseAlpha: 0.65,
          isAnchor: false,
          pulsePhase: ratio * Math.PI + 2,
        });
        nodes.push({
          x: centerX + dist,
          y: centerY - dist * 0.55,
          originX: centerX + dist,
          originY: centerY - dist * 0.55,
          vx: 0,
          vy: 0,
          radius: 2,
          baseAlpha: 0.65,
          isAnchor: false,
          pulsePhase: ratio * Math.PI + 3,
        });
      }

      // 2. Ambient Field Nodes (Constellation)
      const ambientCount = Math.min(Math.floor((width * height) / 22000), 55);
      for (let i = 0; i < ambientCount; i++) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        nodes.push({
          x,
          y,
          originX: x,
          originY: y,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          radius: Math.random() * 1.8 + 1,
          baseAlpha: Math.random() * 0.4 + 0.15,
          isAnchor: false,
          pulsePhase: Math.random() * Math.PI * 2,
        });
      }

      // 3. Connect Nodes
      const maxDistance = Math.min(width * 0.14, 130);
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].originX - nodes[j].originX;
          const dy = nodes[i].originY - nodes[j].originY;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            connections.push({
              from: i,
              to: j,
              pulseProgress: Math.random(),
              pulseSpeed: Math.random() * 0.008 + 0.004,
              isBridgeLine: nodes[i].isAnchor && nodes[j].isAnchor,
            });
          }
        }
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        isInside: true,
      };
    };

    const handleMouseLeave = () => {
      mouseRef.current.isInside = false;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    // IntersectionObserver to pause loop when off-screen
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    let time = 0;

    const render = () => {
      if (!isVisible) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      time += 0.02;
      ctx.clearRect(0, 0, width, height);

      const mouse = mouseRef.current;
      const mouseInfluenceRadius = 140;

      // Update Node Positions with Physics
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];

        if (mouse.isInside) {
          const dx = node.x - mouse.x;
          const dy = node.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouseInfluenceRadius && dist > 0) {
            const force = (1 - dist / mouseInfluenceRadius) * 28;
            node.vx += (dx / dist) * force * 0.15;
            node.vy += (dy / dist) * force * 0.15;
          }
        }

        // Spring return to origin
        const springDx = node.originX - node.x;
        const springDy = node.originY - node.y;
        node.vx += springDx * 0.04;
        node.vy += springDy * 0.04;

        // Damping
        node.vx *= 0.86;
        node.vy *= 0.86;

        node.x += node.vx;
        node.y += node.vy;
      }

      // Draw Connections
      for (let k = 0; k < connections.length; k++) {
        const conn = connections[k];
        const n1 = nodes[conn.from];
        const n2 = nodes[conn.to];

        if (!n1 || !n2) continue;

        const dx = n1.x - n2.x;
        const dy = n1.y - n2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxDist = 140;

        if (dist < maxDist) {
          const proximityAlpha = 1 - dist / maxDist;
          const lineAlpha = (conn.isBridgeLine ? 0.35 : 0.15) * proximityAlpha;

          ctx.beginPath();
          ctx.moveTo(n1.x, n1.y);
          ctx.lineTo(n2.x, n2.y);
          ctx.strokeStyle = conn.isBridgeLine
            ? `rgba(255, 106, 0, ${lineAlpha})`
            : `rgba(255, 255, 255, ${lineAlpha})`;
          ctx.lineWidth = conn.isBridgeLine ? 1.2 : 0.7;
          ctx.stroke();

          // Render Electric Data Pulse
          conn.pulseProgress += conn.pulseSpeed;
          if (conn.pulseProgress > 1) conn.pulseProgress = 0;

          if (conn.isBridgeLine || lineAlpha > 0.15) {
            const pulseX = n1.x + (n2.x - n1.x) * conn.pulseProgress;
            const pulseY = n1.y + (n2.y - n1.y) * conn.pulseProgress;

            ctx.beginPath();
            ctx.arc(pulseX, pulseY, 1.4, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 106, 0, ${lineAlpha * 1.8})`;
            ctx.fill();
          }
        }
      }

      // Draw Nodes
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        const pulse = Math.sin(time + node.pulsePhase) * 0.2 + 0.8;
        const alpha = Math.min(node.baseAlpha * pulse, 1);

        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);

        if (node.isAnchor) {
          ctx.fillStyle = `rgba(255, 106, 0, ${alpha})`;
          ctx.shadowColor = "#FF6A00";
          ctx.shadowBlur = 8;
        } else {
          ctx.fillStyle = `rgba(244, 245, 247, ${alpha})`;
          ctx.shadowBlur = 0;
        }

        ctx.fill();
        ctx.shadowBlur = 0;
      }

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    if (prefersReducedMotion) {
      render();
      return () => {
        window.removeEventListener("resize", handleResize);
        observer.disconnect();
      };
    }

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      observer.disconnect();
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      <canvas
        ref={canvasRef}
        className="w-full h-full block opacity-75"
        style={{ pointerEvents: "auto" }}
      />
      {/* Subtle vignette radial mask to blend canvas seamlessly */}
      <div className="absolute inset-0 bg-radial-vignette pointer-events-none" />
    </div>
  );
}
