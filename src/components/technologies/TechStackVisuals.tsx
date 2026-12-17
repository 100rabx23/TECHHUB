"use client";

import { motion } from "framer-motion";

function TechEmblem({ name }: { name: string }) {
  const n = name.toLowerCase();

  if (n.includes("react")) {
    return (
      <svg viewBox="0 0 64 64" className="h-11 w-11" fill="none">
        <circle cx="32" cy="32" r="4.5" fill="#76b900" />
        <ellipse cx="32" cy="32" rx="22" ry="9" stroke="#e5e5e5" strokeWidth="1.75" />
        <ellipse
          cx="32"
          cy="32"
          rx="22"
          ry="9"
          stroke="#76b900"
          strokeWidth="1.75"
          transform="rotate(60 32 32)"
        />
        <ellipse
          cx="32"
          cy="32"
          rx="22"
          ry="9"
          stroke="#a1a1aa"
          strokeWidth="1.75"
          transform="rotate(120 32 32)"
        />
      </svg>
    );
  }

  if (n.includes("next")) {
    return (
      <svg viewBox="0 0 64 64" className="h-11 w-11" fill="none">
        <circle cx="32" cy="32" r="22" stroke="#ffffff" strokeWidth="1.75" fill="#111113" />
        <path d="M23 41V23L43 46" stroke="#76b900" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M40 23V35" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
    );
  }

  if (n.includes("typescript")) {
    return (
      <svg viewBox="0 0 64 64" className="h-11 w-11" fill="none">
        <rect x="12" y="12" width="40" height="40" rx="4" stroke="#76b900" strokeWidth="2" fill="#111113" />
        <path d="M19 26H31M25 26V42" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
        <path
          d="M44 28.5C42.5 27.2 40.5 26.8 38.5 27.3C36.4 27.8 35.3 29.5 35.8 31.3C36.3 33.1 38.5 33.6 40.8 34.2C43.2 34.8 45 35.8 45 38.4C45 41 42.6 42.5 39.6 42.3C37.4 42.2 35.8 41.3 34.7 40"
          stroke="#76b900"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (n.includes("node")) {
    return (
      <svg viewBox="0 0 64 64" className="h-11 w-11" fill="none">
        <path
          d="M32 10L51 21V43L32 54L13 43V21L32 10Z"
          stroke="#76b900"
          strokeWidth="2"
          fill="#111113"
        />
        <path d="M24 27L32 22.5L40 27V37L32 41.5L24 37V27Z" stroke="#ffffff" strokeWidth="1.8" />
        <circle cx="32" cy="32" r="3" fill="#76b900" />
      </svg>
    );
  }

  if (n.includes("python")) {
    return (
      <svg viewBox="0 0 64 64" className="h-11 w-11" fill="none">
        <path
          d="M31 12C22 12 22 17 22 22V27H33V29H18C13 29 12 34 12 39C12 44 15 47 20 47H24V41C24 36 27 33 32 33H41C44 33 46 30 46 27V18C46 14 40 12 31 12Z"
          stroke="#ffffff"
          strokeWidth="1.9"
          fill="#141416"
        />
        <path
          d="M33 52C42 52 42 47 42 42V37H31V35H46C51 35 52 30 52 25C52 20 49 17 44 17H40V23C40 28 37 31 32 31H23C20 31 18 34 18 37V46C18 50 24 52 33 52Z"
          stroke="#76b900"
          strokeWidth="1.9"
          fill="#141416"
        />
        <circle cx="27" cy="18.5" r="1.8" fill="#76b900" />
        <circle cx="37" cy="45.5" r="1.8" fill="#ffffff" />
      </svg>
    );
  }

  if (n.includes("java") || n.includes("php") || n.includes("laravel")) {
    return (
      <svg viewBox="0 0 64 64" className="h-11 w-11" fill="none">
        <rect x="12" y="16" width="40" height="32" rx="4" stroke="#ffffff" strokeWidth="1.8" fill="#111113" />
        <path d="M23 26L17 32L23 38" stroke="#76b900" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M41 26L47 32L41 38" stroke="#76b900" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M35 23L29 41" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  if (n.includes("flutter")) {
    return (
      <svg viewBox="0 0 64 64" className="h-11 w-11" fill="none">
        <path d="M36 12L16 32L22 38L48 12H36Z" stroke="#ffffff" strokeWidth="1.8" fill="#18181b" />
        <path d="M36 30L25 41L36 52H48L37 41L48 30H36Z" stroke="#76b900" strokeWidth="1.8" fill="#18181b" />
      </svg>
    );
  }

  if (n.includes("postgres") || n.includes("mysql") || n.includes("mongo")) {
    return (
      <svg viewBox="0 0 64 64" className="h-11 w-11" fill="none">
        <ellipse cx="32" cy="19" rx="17" ry="6.5" stroke="#76b900" strokeWidth="2" fill="#111113" />
        <path d="M15 19V32C15 35.6 22.6 38.5 32 38.5C41.4 38.5 49 35.6 49 32V19" stroke="#ffffff" strokeWidth="1.8" />
        <path d="M15 32V45C15 48.6 22.6 51.5 32 51.5C41.4 51.5 49 48.6 49 45V32" stroke="#76b900" strokeWidth="1.8" />
      </svg>
    );
  }

  if (n.includes("docker")) {
    return (
      <svg viewBox="0 0 64 64" className="h-11 w-11" fill="none">
        <rect x="16" y="26" width="8" height="7" stroke="#76b900" strokeWidth="1.6" />
        <rect x="26" y="26" width="8" height="7" stroke="#ffffff" strokeWidth="1.6" />
        <rect x="36" y="26" width="8" height="7" stroke="#76b900" strokeWidth="1.6" />
        <rect x="26" y="17" width="8" height="7" stroke="#76b900" strokeWidth="1.6" />
        <path
          d="M11 36H49C49 45 42 50 30 50C18 50 11 45 11 36Z"
          stroke="#ffffff"
          strokeWidth="1.9"
          fill="#111113"
        />
      </svg>
    );
  }

  if (n.includes("kubernetes")) {
    return (
      <svg viewBox="0 0 64 64" className="h-11 w-11" fill="none">
        <polygon points="32,10 51,21 51,43 32,54 13,43 13,21" stroke="#76b900" strokeWidth="2" fill="#111113" />
        <circle cx="32" cy="32" r="9" stroke="#ffffff" strokeWidth="1.8" />
        <path d="M32 14V23M32 41V50M16 23L24 28M40 36L48 41M48 23L40 28M24 36L16 41" stroke="#76b900" strokeWidth="1.6" />
      </svg>
    );
  }

  if (n.includes("aws") || n.includes("azure") || n.includes("google cloud")) {
    return (
      <svg viewBox="0 0 64 64" className="h-11 w-11" fill="none">
        <path
          d="M21 44H44C49 44 53 40.5 53 35.5C53 31 49.8 27.5 45.4 27C43.7 20.5 37.8 16 30.8 16C22.8 16 16.5 22 16.2 29.8C12.6 31 10 34.3 10 38.2C10 41.5 12.8 44 16.5 44H21Z"
          stroke="#ffffff"
          strokeWidth="2"
          fill="#111113"
        />
        <path d="M22 36L30 28L36 34L44 26" stroke="#76b900" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (n.includes("figma") || n.includes("tailwind")) {
    return (
      <svg viewBox="0 0 64 64" className="h-11 w-11" fill="none">
        <rect x="18" y="12" width="14" height="14" rx="7" stroke="#ffffff" strokeWidth="1.8" />
        <rect x="32" y="12" width="14" height="14" rx="7" stroke="#76b900" strokeWidth="1.8" />
        <rect x="18" y="26" width="14" height="14" rx="7" stroke="#76b900" strokeWidth="1.8" />
        <circle cx="39" cy="33" r="7" stroke="#ffffff" strokeWidth="1.8" />
        <path d="M18 47C18 43.1 21.1 40 25 40H32V47C32 50.9 28.9 54 25 54C21.1 54 18 50.9 18 47Z" stroke="#76b900" strokeWidth="1.8" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 64 64" className="h-11 w-11" fill="none">
      <rect x="14" y="14" width="36" height="36" rx="4" stroke="#76b900" strokeWidth="2" fill="#111113" />
      <circle cx="32" cy="32" r="8" stroke="#ffffff" strokeWidth="1.8" />
    </svg>
  );
}

export function TechCardStageVisual({
  name,
  category,
  index,
}: {
  name: string;
  category: string;
  index: number;
}) {
  const c = category.toLowerCase();
  const isCloud = c.includes("cloud");
  const isDatabase = c.includes("database");
  const isMobile = c.includes("mobile");

  return (
    <div className="relative flex h-40 w-full items-center justify-center overflow-hidden border-b border-[#e5e5e5] bg-[#0a0a0c]">
      {/* Subtle Animated Radial Glow */}
      <motion.div
        aria-hidden="true"
        animate={{
          opacity: [0.3, 0.6, 0.3],
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
          delay: (index % 5) * 0.45,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute h-36 w-36 rounded-full bg-[#76b900]/20 blur-2xl"
      />

      {/* Animated Rotating / Pulsing Orbit Ring */}
      <motion.div
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "linear",
        }}
        className="pointer-events-none absolute h-28 w-28 rounded-full border border-dashed border-white/15"
      />

      {/* Secondary Counter-Orbit / Data Signal Nodes */}
      <motion.div
        aria-hidden="true"
        animate={{ rotate: -360 }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "linear",
        }}
        className="pointer-events-none absolute h-24 w-24"
      >
        <span className="absolute -top-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#76b900]" />
        <span className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-white/40" />
      </motion.div>

      {/* Scanning Horizontal Pulse Line */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [-52, 52, -52] }}
        transition={{
          duration: 5.5,
          repeat: Infinity,
          delay: (index % 4) * 0.6,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-[#76b900]/45 to-transparent"
      />

      {/* Center Emblem */}
      <motion.div
        whileHover={{ scale: 1.08 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="relative z-10 flex h-20 w-20 items-center justify-center rounded-xl border border-white/15 bg-black/70 shadow-2xl backdrop-blur-md"
      >
        <TechEmblem name={name} />
      </motion.div>

      {/* Corner Live Mode Label */}
      <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-[#a1a1a6] uppercase">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#76b900]" />
        {isCloud ? "Orchestration" : isDatabase ? "Storage" : isMobile ? "Runtime" : "Core Stack"}
      </span>

      <span className="absolute right-3 bottom-3 font-mono text-[10px] text-[#767676]">
        {String(index + 1).padStart(2, "0")}
      </span>
    </div>
  );
}
