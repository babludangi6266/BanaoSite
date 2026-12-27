"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

const LABELS = [
  "WhatsApp",
  "UPI QR",
  "Map",
  "Timings",
  "Menu",
  "Call",
  "Hindi",
];

export function HeroGravityBlocks() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (reduce) return;
    if (typeof window === "undefined") return;
    if (window.innerWidth < 1024) return; // Switched off on small phones/tablets per plan
    setEnabled(true);
  }, [reduce]);

  useEffect(() => {
    if (!enabled || !canvasRef.current) return;

    let cleanup: (() => void) | undefined;

    (async () => {
      const Matter = await import("matter-js");
      const container = canvasRef.current;
      if (!container) return;

      const width = container.clientWidth || 440;
      const height = 160;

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

      const colors = ["#1A4433", "#F23D2A", "#C42B1B", "#265E47"];
      const blocks = LABELS.map((label, idx) =>
        Matter.Bodies.rectangle(
          55 + idx * ((width - 110) / LABELS.length),
          -20 - idx * 25,
          68,
          30,
          {
            restitution: 0.45,
            chamfer: { radius: 8 },
            label,
            render: {
              fillStyle: colors[idx % colors.length],
            },
          },
        ),
      );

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

      // Draw crisp labels inside each falling block
      Matter.Events.on(render, "afterRender", () => {
        const ctx = render.context;
        ctx.font = "600 12px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "#FBF7EE";
        for (const body of blocks) {
          ctx.save();
          ctx.translate(body.position.x, body.position.y);
          ctx.rotate(body.angle);
          ctx.fillText(body.label, 0, 0);
          ctx.restore();
        }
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
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="mt-4 hidden lg:block">
      <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
        Drag &amp; toss the building blocks
      </p>
      <div
        ref={canvasRef}
        className="h-[160px] w-full overflow-hidden rounded-[14px] border border-[var(--border)] bg-[var(--surface)]/70"
      />
    </div>
  );
}
