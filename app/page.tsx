"use client";

import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import { useRef, useState, useEffect } from "react";

function Reveal({
  children,
  delay = 0,
  y = 32,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

export default function Page() {
  const heroRef = useRef<HTMLElement | null>(null);
  const workflowRef = useRef<HTMLDivElement | null>(null);
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setLightbox(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const features = [
    {
      title: "STEP Import & Export",
      description:
        "Load STEP models, visualize the part, and export the modified result back into the production workflow.",
    },
    {
      title: "Intuitive Trimming",
      description:
        "Multiple ways to trim a part, with an emphasis on simple controls and engineering-oriented logic.",
    },
    {
      title: "Measurement Check",
      description:
        "Instant length measurement before and after modification as a quick validation of the result.",
    },
    {
      title: "PythonOCC + PySide6",
      description:
        "A desktop prototype built on a robust CAD foundation with a modern user interface.",
    },
  ];

  const workflow = [
    {
      step: "01",
      title: "Load STEP",
      text: "The user opens a CAD model in STEP format and immediately views it in the 3D viewer.",
    },
    {
      step: "02",
      title: "Select Trim Mode",
      text: "Choose the appropriate trimming or shortening method based on the part type, axis, or target length.",
    },
    {
      step: "03",
      title: "Execute & Measure",
      text: "Apply the modification and immediately measure the resulting length as a correctness check.",
    },
    {
      step: "04",
      title: "Export STEP",
      text: "Export the finished model for further use in the technical workflow.",
    },
  ];

  const screenshots = [
    {
      title: "Trim workspace",
      description:
        "The main workspace with the 3D viewer and right-side tool panel.",
    },
    {
      title: "Cut by plane",
      description:
        "Quick axis and cut position selection for straightforward trimming.",
    },
    {
      title: "Measurement check",
      description: "Verification of the resulting length after model modification.",
    },
  ];

  const stack = [
    "PythonOCC",
    "PySide6",
  ];

  const { scrollY } = useScroll();
  const headerOpacityRaw = useTransform(scrollY, [0, 120], [0.72, 0.98]);
  const headerOpacity = useSpring(headerOpacityRaw, {
    stiffness: 120,
    damping: 20,
    mass: 0.2,
  });

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroImageYRaw = useTransform(heroProgress, [0, 1], [0, -120]);
  const heroImageScaleRaw = useTransform(heroProgress, [0, 1], [1, 1.05]);
  const heroTextYRaw = useTransform(heroProgress, [0, 1], [0, -40]);
  const heroGlowRaw = useTransform(heroProgress, [0, 1], [0.28, 0.12]);

  const heroImageY = useSpring(heroImageYRaw, {
    stiffness: 80,
    damping: 20,
    mass: 0.3,
  });
  const heroImageScale = useSpring(heroImageScaleRaw, {
    stiffness: 80,
    damping: 20,
    mass: 0.3,
  });
  const heroTextY = useSpring(heroTextYRaw, {
    stiffness: 80,
    damping: 20,
    mass: 0.3,
  });
  const heroGlow = useSpring(heroGlowRaw, {
    stiffness: 80,
    damping: 20,
    mass: 0.3,
  });

  const { scrollYProgress: workflowProgress } = useScroll({
    target: workflowRef,
    offset: ["start 75%", "end 25%"],
  });

  const workflowLineHeightRaw = useTransform(
    workflowProgress,
    [0, 1],
    ["0%", "100%"]
  );
  const workflowLineHeight = useSpring(workflowLineHeightRaw, {
    stiffness: 90,
    damping: 20,
    mass: 0.25,
  });

  return (
    <main className="min-h-screen bg-neutral-950 text-white">
      <motion.header
        style={{ opacity: headerOpacity }}
        className="sticky top-0 z-50 border-b border-white/10 bg-neutral-950/80 backdrop-blur-xl"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <div className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="CAD Trim"
              width={110}
              height={45}
              className="h-10 w-auto"
              priority
            />
          </div>

          <nav className="hidden items-center gap-8 text-sm text-white/70 md:flex">
            <a href="#features" className="transition hover:text-white">
              Features
            </a>
            <a href="#workflow" className="transition hover:text-white">
              Workflow
            </a>
            <a href="#screenshots" className="transition hover:text-white">
              Screenshots
            </a>
            <a href="#tech" className="transition hover:text-white">
              Tech
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#screenshots"
              className="hidden rounded-2xl border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/85 transition hover:bg-white/10 sm:inline-flex"
            >
              Preview UI
            </a>
            <a
              href="#contact"
              className="rounded-2xl bg-white px-4 py-2 text-sm font-medium text-neutral-950 transition hover:scale-[1.02]"
            >
              View Project
            </a>
          </div>
        </div>
      </motion.header>

      <section
        ref={heroRef}
        className="relative overflow-hidden border-b border-white/10"
      >
        <motion.div
          style={{ opacity: heroGlow }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(249,115,22,0.18),transparent_25%),radial-gradient(circle_at_left,rgba(59,130,246,0.14),transparent_30%)]"
        />

        <div className="relative mx-auto flex max-w-7xl flex-col gap-14 px-6 pt-20 lg:px-8">
          <motion.div style={{ y: heroTextY }} className="max-w-3xl">
            <Reveal y={16}>
              <div className="mb-6 inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70 backdrop-blur">
                PythonOCC • PySide6 • STEP Workflow
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                <Image
                  src="/logo.png"
                  alt="CAD Trim"
                  width={400}
                  height={100}
                  className="mb-4 w-auto"
                  priority
                />
                <span className="block bg-gradient-to-r from-blue-400 to-orange-400 bg-clip-text text-transparent">
                  Trim CAD models simply and precisely
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
                A desktop application for loading STEP files, trimming parts,
                and measuring the result. The design is rooted in a practical
                engineering workflow, with a focus on clarity, simplicity, and
                fast model manipulation.
              </p>
            </Reveal>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <a
                href="#features"
                className="inline-flex items-center justify-center rounded-2xl bg-white px-6 py-3 text-sm font-medium text-neutral-950 transition hover:scale-[1.02]"
              >
                Explore Features
              </a>
              <a
                href="#workflow"
                className="inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/10"
              >
                View Workflow
              </a>
            </motion.div>

            <div className="mt-10 grid max-w-xl grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                ["STEP", "Import / Export"],
                ["3D", "Viewer"],
                ["Trim", "Multiple modes"],
                ["Measure", "Length check"],
              ].map(([value, label], index) => (
                <motion.div
                  key={value}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.1 + index * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur"
                >
                  <div className="text-lg font-semibold text-white">
                    {value}
                  </div>
                  <div className="mt-1 text-sm text-white/60">{label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            style={{ y: heroImageY, scale: heroImageScale }}
            className="rounded-[28px] border border-white/10 bg-white/5 p-3 shadow-2xl shadow-black/40 backdrop-blur"
          >
            <div className="overflow-hidden rounded-[22px] border border-white/10 bg-neutral-900">
              <Image
                src="/cad-trim-hero.png.png"
                alt="CAD Trim desktop application screenshot"
                width={1400}
                height={988}
                priority
                className="h-auto w-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pt-6 pb-20 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {[
            {
              title: "Dark desktop UI",
              text: "The interface uses a dark technical aesthetic that feels professional and works well when manipulating 3D models.",
            },
            {
              title: "Right-side tool panel",
              text: "Trimming tools are consolidated in a single side panel, keeping the workflow clean and fast.",
            },
            {
              title: "3D focus first",
              text: "The main area belongs to the model. Controls are designed so the user always has the part and the result in view.",
            },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 28, scale: 0.985 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ y: -6 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.55,
                delay: index * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-lg shadow-black/20"
            >
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-white/65">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.2em] text-orange-300">
              Features
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Functionality designed for real-world part work
            </h2>
            <p className="mt-4 text-lg text-white/65">
              Based on the current look of the application, the design adds a
              visual language rooted in the real interface: dark shell, dominant
              viewer, right-side tool panel, and a technical control character.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ y: -6 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.55,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-lg shadow-black/20"
            >
              <div className="mb-4 h-11 w-11 rounded-2xl bg-gradient-to-br from-blue-400/20 to-orange-400/20" />
              <h3 className="text-xl font-semibold">{feature.title}</h3>
              <p className="mt-3 text-sm leading-7 text-white/65">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <section
        id="workflow"
        className="border-y border-white/10 bg-white/[0.03]"
      >
        <div ref={workflowRef} className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <Reveal>
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-blue-300">
                  Workflow
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                  Trim CAD models simply and precisely
                </h2>
                <p className="mt-4 text-lg text-white/65">
                  A desktop application for loading STEP/STP files, trimming parts,
                  and measuring the result. The design is rooted in a practical
                  engineering workflow, with a focus on clarity, simplicity, and
                  fast model manipulation.
                </p>
              </div>
            </Reveal>

            <div className="relative grid gap-4 pl-6">
              <div className="absolute left-[11px] top-0 h-full w-px bg-white/10" />
              <motion.div
                style={{ height: workflowLineHeight }}
                className="absolute left-[11px] top-0 w-px bg-gradient-to-b from-blue-400 to-orange-400"
              />

              {workflow.map((item, index) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative rounded-3xl border border-white/10 bg-neutral-900/70 p-6"
                >
                  <div className="absolute -left-[22px] top-8 h-3 w-3 rounded-full border border-white/15 bg-neutral-950 shadow-[0_0_0_4px_rgba(10,10,10,1)]" />
                  <div className="flex items-start gap-4">
                    <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-orange-300">
                      {item.step}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">{item.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-white/65">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="screenshots"
        className="mx-auto max-w-7xl px-6 py-20 lg:px-8"
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-sm uppercase tracking-[0.2em] text-orange-300">
                Screenshots
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                A place for real interface previews
              </h2>
              <p className="mt-4 text-lg text-white/65">
                This section can be filled directly with exported screenshots
                from the application. The structure is already set up to look
                great both for submission and in a portfolio.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} y={18}>
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white/70">
              Modern, dark UI
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {screenshots.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ y: -8 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-[28px] border border-white/10 bg-white/[0.04] p-4 shadow-lg shadow-black/20 cursor-pointer group"
              onClick={() => setLightbox({ src: `/screenshot-${index + 1}.png`, title: item.title })}
            >
              <div className="relative rounded-[22px] border border-white/10 bg-neutral-900 p-3 overflow-hidden">
                <Image
                  src={`/screenshot-${index + 1}.png`}
                  alt={item.title}
                  width={400}
                  height={500}
                  className="h-auto w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300 bg-black/30 rounded-[22px]">
                  <div className="rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur">
                    Click to expand
                  </div>
                </div>
              </div>
              <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-white/65">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

      </section>

      <section id="tech" className="border-y border-white/10 bg-white/[0.03]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-blue-500/10 to-white/[0.03] p-8">
                <p className="text-sm uppercase tracking-[0.2em] text-blue-300">
                  Tech Stack
                </p>
                <h3 className="mt-3 text-2xl font-semibold">
                  Desktop foundation
                </h3>
                <p className="mt-4 text-white/65">
                  PythonOCC for CAD operations, PySide6 for the user interface,
                  and a modular architecture split into core logic and GUI layers.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {stack.map((tag, index) => (
                    <motion.span
                      key={tag}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{
                        duration: 0.4,
                        delay: index * 0.04,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/75"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-orange-500/10 to-white/[0.03] p-8">
                <p className="text-sm uppercase tracking-[0.2em] text-orange-300">
                  Architecture
                </p>
                <h3 className="mt-3 text-2xl font-semibold">
                  Core + GUI separation
                </h3>
                <div className="mt-6 grid gap-3 text-sm text-white/75 sm:grid-cols-2">
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.45, delay: 0.08 }}
                    className="rounded-2xl border border-white/10 bg-white/5 p-4"
                  >
                    <div className="font-medium text-white">Core layer</div>
                    <div className="mt-2 text-white/65">
                      trimming logic, measurement, controller, geometry operations
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.45, delay: 0.15 }}
                    className="rounded-2xl border border-white/10 bg-white/5 p-4"
                  >
                    <div className="font-medium text-white">GUI layer</div>
                    <div className="mt-2 text-white/65">
                      viewer, dock panels, toolbar, action widgets, user workflow
                    </div>
                  </motion.div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-[28px] border border-white/10 bg-white/[0.04] p-8 lg:flex-row lg:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-white/50">
                CAD Trim
              </p>
              <h2 className="mt-2 text-2xl font-semibold">
                Desktop prototype for efficient CAD part trimming
              </h2>
              <p className="mt-3 max-w-2xl text-white/65">
                Explore the full source code on GitHub or watch the demo video to see CAD Trim in action.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {[
                { label: "Source Code", href: "https://github.com/jankokapurik/projectForJob" },
                { label: "Demo Video", href: "https://youtu.be/hEy6m8lpxBo" },
              ].map(({ label, href }, index) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.18 }}
                  className={
                    index === 0
                      ? "rounded-2xl bg-white px-6 py-3 text-sm font-medium text-neutral-950"
                      : "rounded-2xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/10"
                  }
                >
                  {label}
                </motion.a>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-white/50 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>CAD Trim — landing page for DMC assignment</div>
          <div className="flex gap-6">
            <a href="#features" className="transition hover:text-white">
              Features
            </a>
            <a href="#screenshots" className="transition hover:text-white">
              Screenshots
            </a>
            <a href="#tech" className="transition hover:text-white">
              Tech
            </a>
            <a href="https://github.com/jankokapurik/projectForJob" target="_blank" rel="noopener noreferrer" className="transition hover:text-white">
              GitHub
            </a>
            <a href="https://youtu.be/hEy6m8lpxBo" target="_blank" rel="noopener noreferrer" className="transition hover:text-white">
              YouTube
            </a>
          </div>
        </div>
      </footer>
      {/* Lightbox */}
      {lightbox && (
        <div
          style={{ position: "fixed", inset: 0, zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem", backgroundColor: "rgba(0,0,0,0.85)", backdropFilter: "blur(12px)" }}
          onClick={() => setLightbox(null)}
        >
          <motion.div
            initial={{ scale: 0.88, opacity: 0, y: 24 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{ position: "relative", maxWidth: "64rem", width: "100%" }}
            className="rounded-[28px] border border-white/10 bg-neutral-900 p-3 shadow-2xl shadow-black/60"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={lightbox.src}
              alt={lightbox.title}
              width={1200}
              height={900}
              className="h-auto w-full rounded-[22px] object-cover"
            />
            <p className="mt-3 px-2 pb-1 text-sm font-medium text-white/60">{lightbox.title}</p>
          </motion.div>
        </div>
      )}
    </main>
  );
} 