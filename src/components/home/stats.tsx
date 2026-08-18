"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, animate } from "motion/react";
import { Reveal } from "@/components/motion/reveal";

const stats = [
  { value: 2500, suffix: "+", label: "Clientes felices" },
  { value: 120, suffix: "+", label: "Productos destacados" },
  { value: 50, suffix: "+", label: "Marcas top" },
  { value: 100, suffix: "%", label: "Compra protegida" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref} className="text-4xl font-bold tracking-tight md:text-5xl">
      {display.toLocaleString("es-MX")}
      {suffix}
    </span>
  );
}

export function Stats() {
  return (
    <section className="border-b bg-muted/40">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.08} className="text-center">
              <Counter value={stat.value} suffix={stat.suffix} />
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
