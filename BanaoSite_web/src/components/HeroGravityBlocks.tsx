"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

const LABELS = [
  "WhatsApp",
  "UPI QR",
  "Google Map",
  "Timings",
  "Menu",
  "One-Tap Call",
  "Hindi Ready",
];

export function HeroGravityBlocks() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [desktopPhysics, setDesktopPhysics] = useState(false);

  useEffect(() => {
    if (reduce) return;
    if (typeof window === "undefined") return;
    if (window.innerWidth < 1024) return; // Switched off on small phones/tablets per plan
    setDesktopPhysics(true);
  }, [reduce]);

  useEffect(() => {
    if (!desktopPhysics || !canvasRef.current) return;

    let cleanup: (() => void) | undefined;

    (async () => {
      const Matter = await import("matter-js");
      const container = canvasRef.current;
      if (!container) return;

      const width = container.clientWidth || 520;
      const height = 148;

      const engine = Matter.Engine.create();
      const render = Matter.Render.create({
        element: container,
        engine,
        options: {
          width,
          height,
          wireframes: false,
          background: "transparent",
        },
      });

      const ground = Matter.Bodies.rectangle(width / 2, height + 20, width, 40, {
        isStatic: true,
        render: { visible: false },
      });
      const leftWall = Matter.Bodies.rectangle(-20, height / 2, 40, height, {
        isStatic: true,
        render: { visible: false },
      });
      const rightWall = Matter.Bodies.rectangle(width + 20, height / 2, 40, height, {
        isStatic: true,
        render: { visible: false },
      });

      const styles = [
        { fill: "#F0E4CC", text: "#1A4433" },
        { fill: "#F23D2A", text: "#FFFFFF" },
        { fill: "#FBF7EE", text: "#1A4433" },
        { fill: "#C42B1B", text: "#FFFFFF" },
      ];

      const blocks = LABELS.map((label, idx) => {
        const palette = styles[idx % styles.length];
        const blockW = Math.max(76, label.length * 8.5 + 22);
        return Matter.Bodies.rectangle(
          55 + idx * ((width - 110) / LABELS.length),
          -20 - idx * 24,
          blockW,
          32,
          {
            restitution: 0.48,
            chamfer: { radius: 10 },
            label,
            render: { fillStyle: palette.fill },
          },
        );
      });

      const mouse = Matter.Mouse.create(render.canvas);
      const mouseConstraint = Matter.MouseConstraint.create(engine, {
        mouse,
        constraint: { stiffness: 0.2, render: { visible: false } },
      });

      Matter.Composite.add(engine.world, [
        ground,
        leftWall,
        rightWall,
        ...blocks,
        mouseConstraint,
      ]);

      Matter.Events.on(render, "afterRender", () => {
        const ctx = render.context;
        ctx.font = "700 12px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        blocks.forEach((body, idx) => {
          const palette = styles[idx % styles.length];
          ctx.fillStyle = palette.text;
          ctx.save();
          ctx.translate(body.position.x, body.position.y);
          ctx.rotate(body.angle);
          ctx.fillText(body.label, 0, 0);
          ctx.restore();
        });
      });

      const runner = Matter.Runner.create();
      Matter.Runner.run(runner, engine);
      Matter.Render.run(render);

      cleanup = () => {
        Matter.Render.stop(render);
        Matter.Runner.stop(runner);
        Matter.World.clear(engine.world, false);
        Matter.Engine.clear(engine);
        render.canvas.remove();
      };
    })();

    return () => cleanup?.();
  }, [desktopPhysics]);

  return (
    <div className="mt-6">
      <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
        <span>Included blocks — drag &amp; toss on desktop</span>
        <span className="text-[var(--accent-strong)]">12 Puck Blocks</span>
      </div>

      {desktopPhysics ? (
        <div
          ref={canvasRef}
          className="mt-2 hidden h-[148px] w-full cursor-grab overflow-hidden rounded-2xl border border-[#1A4433]/20 bg-[#1A4433] shadow-inner active:cursor-grabbing lg:block"
        />
      ) : (
        <div className="mt-2 flex flex-wrap gap-2 rounded-2xl border border-[#1A4433]/20 bg-[#1A4433] p-3.5 lg:hidden">
          {LABELS.map((label, idx) => (
            <span
              key={label}
              className={`rounded-lg px-3 py-1 text-xs font-bold ${
                idx % 2 === 0
                  ? "bg-[#F0E4CC] text-[#1A4433]"
                  : "bg-[#F23D2A] text-white"
              }`}
            >
              {label}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
