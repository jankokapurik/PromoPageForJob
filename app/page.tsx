"use client";

import Image from "next/image";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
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
  const [lightbox, setLightbox] = useState<{
    src: string;
    title: string;
  } | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const features = [
    {
      title: "STEP Import & Export",
      description:
        "Open a STEP file, work with it, send it back out. That's the whole loop.",
      icon: (
        <svg
          viewBox="0 0 105.47 122.88"
          className="h-full w-full"
          fill="white"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M32.72,0.72C33.2,0.29,33.88,0,34.55,0c0.14,0,0.29,0,0.43,0.05l47.31,0c1.64,0,3.19,0.68,4.3,1.79 c1.11,1.11,1.79,2.61,1.79,4.3v26.95h-5.41V6.14c0-0.19-0.05-0.34-0.19-0.43c-0.1-0.1-0.24-0.19-0.43-0.19H37.36h-0.05v23.83 c0,2.27-0.92,4.35-2.42,5.85c-1.5,1.5-3.58,2.42-5.85,2.42H5.65v79.19c0,0.15,0.05,0.34,0.19,0.43c0.1,0.1,0.24,0.19,0.43,0.19 c24.57,0,52.17,0,76.06,0c0.15,0,0.34-0.05,0.43-0.19c0.1-0.1,0.19-0.29,0.19-0.43V88.77h5.41l0,28.02c0,1.69-0.68,3.19-1.79,4.3 c-1.11,1.11-2.61,1.79-4.3,1.79c-31.03,0-45.23,0-76.11,0c-1.69,0-3.19-0.68-4.3-1.79c-1.11-1.11-1.79-2.61-1.79-4.3V35.52 C0.05,35.28,0,35.09,0,34.84c0-0.82,0.39-1.55,0.92-2.08L32.38,0.92c0.1-0.1,0.15-0.14,0.24-0.19H32.72L32.72,0.72z M95.98,63.98 H57.33v-6.04h38.61L83.83,44.07c-1.09-1.23-0.98-3.12,0.25-4.21c1.23-1.09,3.09-0.98,4.18,0.25l16.46,18.85 c1.02,1.16,0.98,2.88-0.04,4L88.26,81.77c-1.09,1.23-2.95,1.37-4.18,0.25c-1.23-1.09-1.33-2.98-0.25-4.21l12.11-13.87L95.98,63.98 L95.98,63.98z M31.85,29.34V9.38L9.38,32.14h19.67c0.77,0,1.45-0.34,1.98-0.82C31.51,30.83,31.85,30.11,31.85,29.34L31.85,29.34z" />
        </svg>
      ),
    },
    {
      title: "Intuitive Trimming",
      description:
        "Pick a mode, set the cut, done. Works the way you'd expect it to.",
      icon: (
        <svg
          viewBox="0 0 410 512.14"
          className="h-full w-full"
          fill="white"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="nonzero"
            d="M0 300.24v-98.11h410v107.6H0v-9.49zm224.27-123.99 74.6-64.76-31.32-38.96-37.56 34.74L230.03 0h-49.92l-.06 107.3-37.6-34.74-31.32 38.96 73.67 64.04c15.03 11.62 24.12 12.55 39.47.69zm0 159.64 74.6 64.76-31.32 38.96-37.56-34.74.04 107.27h-49.92l-.06-107.3-37.6 34.74-31.32-38.96 73.67-64.03c15.03-11.63 24.12-12.56 39.47-.7zm148.12-114.77 18.62 21.46v-21.46h-18.62zm18.62 50.36-43.66-50.36h-47.7l60.37 69.62h30.99v-19.26zm-56.03 19.26-60.37-69.62h-47.74l60.37 69.62h47.74zm-72.78 0-60.38-69.62h-47.69l60.38 69.62h47.69zm-72.74 0-60.38-69.62H81.37l60.37 69.62h47.72zm-72.77 0-60.37-69.62H18.99v11.96l50 57.66h47.7zm-72.75 0-24.95-28.77v28.77h24.95z"
          />
        </svg>
      ),
    },
    {
      title: "Measurement Check",
      description:
        "Measure before, measure after. Know the number is right before you export.",
      icon: (
        <svg
          viewBox="0 0 122.88 82.26"
          className="h-full w-full"
          fill="white"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M122.88,39.45V79.56a2.7,2.7,0,0,1-.76,1.87l-.08.08a2.67,2.67,0,0,1-1.86.75H2.7A2.74,2.74,0,0,1,.83,81.5l-.12-.13A2.72,2.72,0,0,1,0,79.56V39.45a2.74,2.74,0,0,1,.76-1.87l.13-.12a2.72,2.72,0,0,1,1.81-.71H120.18a2.68,2.68,0,0,1,1.87.76l.07.07a2.68,2.68,0,0,1,.76,1.87ZM107.07,77.2V58.13h5.06V77.2h5.69V41.81H5.06V77.2h5.69V66.69h5.06V77.2h5.64V58.13h5.06V77.2h5.65V66.69h5.05V77.2h5.65V58.13h5V77.2h5.65V66.69h5V77.2h5.65V58.13h5.06V77.2H75V66.69H80V77.2h5.64V58.13h5.06V77.2h5.65V66.69h5V77.2ZM122.31,24a3.2,3.2,0,1,1-6.4-.08l.32-20.74a3.21,3.21,0,0,1,6.41.07L122.31,24ZM6.65,24a3.21,3.21,0,1,1-6.41-.08L.56,3.17A3.21,3.21,0,1,1,7,3.24L6.65,24Zm94.12.27a3.21,3.21,0,0,1-4.2-4.85l3-2.61H23.28l3,2.61a3.21,3.21,0,0,1-4.2,4.85L12.57,16a3.2,3.2,0,0,1-.33-4.52l.3-.3,9.27-8.26a3.22,3.22,0,1,1,4.28,4.8l-3,2.64H99.77l-3-2.64a3.22,3.22,0,0,1,4.28-4.8l9.28,8.26.29.3a3.2,3.2,0,0,1-.33,4.52l-9.54,8.26Z" />
        </svg>
      ),
    },
    {
      title: "PythonOCC + PySide6",
      description:
        "Solid CAD kernel, native desktop UI. No web app compromises.",
      icon: (
        <svg
          viewBox="0 0 512 512"
          className="h-full w-full"
          fill="white"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M314,36.38c-18.59-3.06-45.8-4.47-64.27-4.38a311.09,311.09,0,0,0-51.66,4.38c-45.74,8-54.07,24.7-54.07,55.54V128H256v16H107.62C66.06,144,32.33,193.67,32,255.12c0,.29,0,.58,0,.88a162.91,162.91,0,0,0,3.13,32c9.29,46.28,38.23,80,72.49,80H128V314c0-31.3,20.84-59.95,55-66.1l9.87-1.23H314a56.05,56.05,0,0,0,15.06-2A52.48,52.48,0,0,0,368,193.68V91.92C368,63,343.32,41.19,314,36.38ZM194.93,105.5a20.37,20.37,0,1,1,20.3-20.3A20.29,20.29,0,0,1,194.93,105.5Z" />
          <path d="M475.28,217c-10.7-42.61-38.41-73-70.9-73H386.67v47.45c0,39.57-26,68.22-57.74,73.13a63.54,63.54,0,0,1-9.69.75H198.08a60,60,0,0,0-15.23,1.95C160.54,273.14,144,291.7,144,315.77V417.54c0,29,29.14,46,57.73,54.31,34.21,9.95,71.48,11.75,112.42,0,27.19-7.77,53.85-23.48,53.85-54.31V384H256V368H404.38c29.44,0,54.95-24.93,67.45-61.31A156.83,156.83,0,0,0,480,256,160.64,160.64,0,0,0,475.28,217ZM316.51,404a20.37,20.37,0,1,1-20.3,20.3A20.29,20.29,0,0,1,316.51,404Z" />
        </svg>
      ),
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
      text: "Choose the appropriate trimming method based on the part type, axis, or target length.",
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
      title: "Shorten by edge",
      description:
        "Quick specific edge selection for straightforward shortening.",
    },
    {
      title: "Measurement check",
      description:
        "Verification of the resulting length after model modification.",
    },
  ];

  const stack = ["PythonOCC", "PySide6"];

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
    ["0%", "100%"],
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
                "A desktop tool for trimming STEP parts. Open a file, pick a cut mode, check the result."
              </p>
            </Reveal>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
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
              Built around a simple idea — load a part, cut it, check the length, export. No unnecessary steps.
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
              <div className="mb-4 h-11 w-11">{feature.icon}</div>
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
                  Same four steps every time — simple by design, not by accident.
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
                A few views from the actual app. Dark theme, 3D viewer front and center, tools on the side.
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
              onClick={() =>
                setLightbox({
                  src: `/screenshot-${index + 1}.png`,
                  title: item.title,
                })
              }
            >
              <div className="relative rounded-[22px] border border-white/10 bg-neutral-900 p-3 overflow-hidden">
                <Image
                  src={`/screenshot-${index + 1}.png`}
                  alt={item.title}
                  width={5400}
                  height={5500}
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
                  and a modular architecture split into core logic and GUI
                  layers.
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
                      trimming logic, measurement, controller, geometry
                      operations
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
                      viewer, dock panels, toolbar, action widgets, user
                      workflow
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
                This section can be extended with a GitHub link, video demo, PDF
                documentation, or a dedicated block for a DSTV assignment as a
                continuation of the project.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {[
                {
                  label: "Source Code",
                  href: "https://github.com/jankokapurik/projectForJob",
                },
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
            <a
              href="https://github.com/jankokapurik/projectForJob"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              GitHub
            </a>
            <a
              href="https://youtu.be/hEy6m8lpxBo"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              YouTube
            </a>
          </div>
        </div>
      </footer>
      {/* Lightbox */}
      {lightbox && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "1rem",
            backgroundColor: "rgba(0,0,0,0.85)",
            backdropFilter: "blur(12px)",
          }}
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
            <p className="mt-3 px-2 pb-1 text-sm font-medium text-white/60">
              {lightbox.title}
            </p>
          </motion.div>
        </div>
      )}
    </main>
  );
}
