"use client";

import { useEffect, useRef } from "react";

interface Node {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  radius: number;
}

interface Edge {
  i: number;
  j: number;
  broken: boolean;
}

export default function ChainBackground() {
  const svgRef = useRef<SVGSVGElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const nodesRef = useRef<Node[]>([]);
  const edgesRef = useRef<Edge[]>([]);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const w = window.innerWidth;
    const h = window.innerHeight;
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);

    // Grid-based placement with jitter for even coverage
    const spacing = 80;
    const cols = Math.ceil(w / spacing) + 1;
    const rows = Math.ceil(h / spacing) + 1;
    const nodes: Node[] = [];

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const x = col * spacing + (Math.random() - 0.5) * spacing * 0.7;
        const y = row * spacing + (Math.random() - 0.5) * spacing * 0.7;
        nodes.push({
          x,
          y,
          baseX: x,
          baseY: y,
          radius: 1.5 + Math.random() * 1.5,
        });
      }
    }

    // Connect nearby nodes
    const edges: Edge[] = [];
    const maxDist = spacing * 1.4;

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].baseX - nodes[j].baseX;
        const dy = nodes[i].baseY - nodes[j].baseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < maxDist) {
          edges.push({
            i,
            j,
            broken: Math.random() < 0.15,
          });
        }
      }
    }

    nodesRef.current = nodes;
    edgesRef.current = edges;

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", handleMouseMove);

    const animate = () => {
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      for (const node of nodesRef.current) {
        const dx = mx - node.baseX;
        const dy = my - node.baseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const influence = Math.max(0, 1 - dist / 300);
        node.x = node.baseX + dx * influence * 0.05;
        node.y = node.baseY + dy * influence * 0.05;
      }

      renderSVG();
      frameRef.current = requestAnimationFrame(animate);
    };

    frameRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(frameRef.current);
    };
  }, []);

  function renderSVG() {
    const svg = svgRef.current;
    if (!svg) return;

    const nodes = nodesRef.current;
    const edges = edgesRef.current;
    const mx = mouseRef.current.x;
    const my = mouseRef.current.y;
    const parts: string[] = [];

    for (const edge of edges) {
      const a = nodes[edge.i];
      const b = nodes[edge.j];

      if (edge.broken) {
        // Broken edge — two stubs with a gap in the middle
        const midX = (a.x + b.x) / 2;
        const midY = (a.y + b.y) / 2;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.sqrt(dx * dx + dy * dy) || 1;
        const nx = dx / len;
        const ny = dy / len;
        const gap = 10;

        parts.push(
          `<line x1="${a.x}" y1="${a.y}" x2="${midX - nx * gap}" y2="${midY - ny * gap}" stroke="rgba(255,255,255,0.07)" stroke-width="1" stroke-linecap="round"/>`
        );
        parts.push(
          `<line x1="${midX + nx * gap}" y1="${midY + ny * gap}" x2="${b.x}" y2="${b.y}" stroke="rgba(255,255,255,0.07)" stroke-width="1" stroke-linecap="round"/>`
        );
      } else {
        parts.push(
          `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="rgba(255,255,255,0.09)" stroke-width="1"/>`
        );
      }
    }

    for (const node of nodes) {
      const dx = mx - node.x;
      const dy = my - node.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const glow = Math.max(0, 1 - dist / 250);
      const opacity = 0.15 + glow * 0.55;
      const r = node.radius + glow * 2;

      parts.push(
        `<circle cx="${node.x}" cy="${node.y}" r="${r}" fill="rgba(255,255,255,${opacity})"/>`
      );
    }

    svg.innerHTML = parts.join("");
  }

  return (
    <svg
      ref={svgRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
      aria-hidden="true"
    />
  );
}
