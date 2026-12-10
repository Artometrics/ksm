import type { ReactNode } from "react";
import type { MenuCardVariant } from "@/lib/menuCardVariants";

type Props = { variant: MenuCardVariant };

/** Original symmetrical ornamental card backs (SVG). */
export function HomeMenuCardPattern({ variant }: Props) {
  switch (variant) {
    case "cardinal":
      return <CardinalPattern />;
    case "pantheon":
      return <PantheonPattern />;
    case "gotha":
      return <GothaPattern />;
    case "artometrics":
      return <ArtometricsPattern />;
    case "ballpark":
      return <BallparkPattern />;
    case "tara":
      return <TaraPattern />;
    case "rainfall":
      return <RainfallPattern />;
    case "dwts":
      return <DwtsPattern />;
    case "blog":
      return <EngravedPattern id="blog" tone="ink" />;
    case "about":
      return <EngravedPattern id="about" tone="cream" />;
    case "launcher":
      return <EngravedPattern id="launcher" tone="crimson" />;
    default:
      return <EngravedPattern id="default" tone="ink" />;
  }
}

function PatternSvg({ children }: { children: ReactNode }) {
  return (
    <svg
      className="ksm-nfp-menu-card__svg"
      viewBox="0 0 200 280"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      {children}
    </svg>
  );
}

function CardinalPattern() {
  return (
    <PatternSvg>
      <rect width="200" height="280" fill="#6b0f18" />
      <rect x="8" y="10" width="184" height="260" fill="none" stroke="#f4e8d4" strokeWidth="1.2" opacity="0.85" />
      <rect x="14" y="16" width="172" height="248" fill="none" stroke="#c9a227" strokeWidth="0.6" opacity="0.7" />
      <path
        fill="none"
        stroke="#f4e8d4"
        strokeWidth="0.8"
        opacity="0.75"
        d="M20 40C35 28 50 22 100 22s65 6 80 18M20 240c15 12 30 18 80 18s65-6 80-18M40 20c-8 15-12 32-12 60s4 45 12 60M160 20c8 15 12 32 12 60s-4 45-12 60"
      />
      <path fill="#3a060c" d="M72 98h56v84H72z" transform="rotate(45 100 140)" />
      <path
        fill="none"
        stroke="#c9a227"
        strokeWidth="1.4"
        d="M100 118c-12 0-22 10-22 22s10 22 22 22 22-10 22-22-10-22-22-22z"
      />
      <path
        fill="none"
        stroke="#f4e8d4"
        strokeWidth="0.7"
        opacity="0.8"
        d="M100 128v24M88 140h24M94 134l12 12M106 134l-12 12"
      />
      <circle cx="100" cy="56" r="6" fill="#c9a227" opacity="0.9" />
      <circle cx="100" cy="224" r="6" fill="#c9a227" opacity="0.9" />
    </PatternSvg>
  );
}

function PantheonPattern() {
  return (
    <PatternSvg>
      <rect width="200" height="280" fill="#ece8e0" />
      <rect x="6" y="8" width="188" height="264" fill="none" stroke="#8a7a50" strokeWidth="1" />
      <g fill="none" stroke="#b8963a" strokeWidth="1.1" opacity="0.85">
        <path d="M12 24h176M12 256h176M12 24v232M188 24v232" />
        <path d="M20 32h8v8h-8zM172 32h8v8h-8zM20 240h8v8h-8zM172 240h8v8h-8z" fill="#b8963a" stroke="none" />
      </g>
      <path
        fill="none"
        stroke="#6e6248"
        strokeWidth="0.9"
        opacity="0.65"
        d="M30 70c20-18 40-26 70-26s50 8 70 26M30 210c20 18 40 26 70 26s50-8 70-26"
      />
      <ellipse cx="100" cy="140" rx="42" ry="52" fill="#f7f4ee" stroke="#b8963a" strokeWidth="1.2" />
      <path fill="none" stroke="#b8963a" strokeWidth="1" d="M58 140h84M100 88v104" opacity="0.5" />
      <text x="100" y="148" textAnchor="middle" fontSize="28" fill="#8a7a50" opacity="0.35" fontFamily="serif">
        Ω
      </text>
    </PatternSvg>
  );
}

function GothaPattern() {
  return (
    <PatternSvg>
      <rect width="200" height="280" fill="#0a0818" />
      <rect x="10" y="12" width="180" height="256" fill="none" stroke="#c9a227" strokeWidth="1" opacity="0.85" />
      <path fill="#c9a227" opacity="0.25" d="M100 24l12 20h24l-19 14 7 23-24-17-24 17 7-23-19-14h24z" />
      <path fill="none" stroke="#c9a227" strokeWidth="0.8" opacity="0.7" d="M40 80h120v100H40z" />
      <path fill="#120f28" d="M52 92h96v12H52zM60 104h80v8H60zM68 112h64v68H68z" opacity="0.9" />
      <circle cx="52" cy="48" r="2" fill="#e8d5a8" />
      <circle cx="148" cy="52" r="1.5" fill="#e8d5a8" />
      <circle cx="100" cy="38" r="2" fill="#e8d5a8" />
      <circle cx="72" cy="232" r="2" fill="#e8d5a8" />
      <circle cx="128" cy="236" r="1.5" fill="#e8d5a8" />
    </PatternSvg>
  );
}

function ArtometricsPattern() {
  return (
    <PatternSvg>
      <rect width="200" height="280" fill="#0a0408" />
      <rect x="8" y="10" width="184" height="260" fill="none" stroke="#ff3d8a" strokeWidth="1.2" />
      <path
        fill="none"
        stroke="#ff3d8a"
        strokeWidth="0.9"
        opacity="0.75"
        d="M24 50c30-20 60-20 90 0s60 20 90 0M24 230c30 20 60 20 90 0s60-20 90 0"
      />
      <path
        fill="none"
        stroke="#d4af37"
        strokeWidth="0.7"
        opacity="0.65"
        d="M40 70c0 40 20 70 60 100s60 60 60 100M160 70c0 40-20 70-60 100s-60 60-60 100"
      />
      <ellipse cx="100" cy="140" rx="36" ry="48" fill="#1a0610" stroke="#ff3d8a" strokeWidth="1" />
      <path fill="#ff3d8a" opacity="0.2" d="M100 108l8 16h18l-14 12 5 17-17-12-17 12 5-17-14-12h18z" />
    </PatternSvg>
  );
}

function BallparkPattern() {
  return (
    <PatternSvg>
      <rect width="200" height="280" fill="#f3e9d6" />
      <path
        stroke="#b21f2d"
        strokeWidth="2.5"
        fill="none"
        opacity="0.85"
        d="M20 30c40 20 40 200 0 220M180 30c-40 20-40 200 0 220"
      />
      <g fill="#b21f2d" opacity="0.12">
        {Array.from({ length: 6 }).map((_, row) =>
          Array.from({ length: 4 }).map((__, col) => (
            <circle key={`${row}-${col}`} cx={48 + col * 36} cy={52 + row * 36} r="3" />
          )),
        )}
      </g>
      <rect x="44" y="100" width="112" height="72" rx="4" fill="#fff8ee" stroke="#8a2030" strokeWidth="1.2" />
    </PatternSvg>
  );
}

function TaraPattern() {
  return (
    <PatternSvg>
      <rect width="200" height="280" fill="#e8f0e4" />
      <rect x="10" y="12" width="180" height="256" fill="none" stroke="#6a9a72" strokeWidth="1" opacity="0.7" />
      <path
        fill="none"
        stroke="#4a7a54"
        strokeWidth="1"
        opacity="0.55"
        d="M100 40c-30 40-45 80-45 110s15 70 45 90 45-60 45-90-15-70-45-110z"
      />
      <path fill="#5a8a62" opacity="0.35" d="M88 120c-8-20 8-36 12-12 4 24 20 8 12-8 8 28-8 44-24 20z" />
      <path fill="#7ab080" opacity="0.3" d="M112 160c10-18 26-6 14 8-12 14-26 6-14-8z" />
      <circle cx="100" cy="200" r="22" fill="none" stroke="#c9a0b8" strokeWidth="1" opacity="0.6" />
    </PatternSvg>
  );
}

function RainfallPattern() {
  return (
    <PatternSvg>
      <defs>
        <linearGradient id="rf-menu-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3d62c4" />
          <stop offset="55%" stopColor="#2f4ea2" />
          <stop offset="100%" stopColor="#243d82" />
        </linearGradient>
      </defs>
      <rect width="200" height="280" fill="url(#rf-menu-grad)" />
      <g fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="0.8">
        {Array.from({ length: 5 }).map((_, i) => (
          <path key={i} d={`M${30 + i * 35} 20v240`} />
        ))}
        {Array.from({ length: 7 }).map((_, i) => (
          <ellipse key={i} cx={40 + (i % 3) * 55} cy={50 + i * 32} rx="6" ry="9" />
        ))}
      </g>
      <rect x="16" y="18" width="168" height="244" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1" rx="8" />
    </PatternSvg>
  );
}

function DwtsPattern() {
  return (
    <PatternSvg>
      <rect width="200" height="280" fill="#0c1630" />
      <rect x="8" y="10" width="184" height="260" fill="none" stroke="#6ec6ff" strokeWidth="0.8" opacity="0.5" />
      <g fill="#f5e6a8" opacity="0.9">
        <circle cx="50" cy="60" r="1.8" />
        <circle cx="90" cy="45" r="1.2" />
        <circle cx="140" cy="70" r="1.6" />
        <circle cx="160" cy="120" r="1.3" />
        <circle cx="70" cy="130" r="1.5" />
        <circle cx="110" cy="100" r="2" />
        <circle cx="45" cy="200" r="1.4" />
        <circle cx="155" cy="210" r="1.7" />
        <circle cx="100" cy="180" r="1.3" />
      </g>
      <g stroke="#6ec6ff" strokeWidth="0.6" opacity="0.45" fill="none">
        <path d="M50 60l40-15 50 25M110 100l50 20M70 130l30 50M140 70l20 50" />
      </g>
      <path fill="none" stroke="#d4af37" strokeWidth="0.7" opacity="0.5" d="M100 220l8-20h16l-13 10 5 16z" />
    </PatternSvg>
  );
}

function EngravedPattern({ id, tone }: { id: string; tone: "ink" | "cream" | "crimson" }) {
  const bg = tone === "cream" ? "#f5f0e6" : tone === "crimson" ? "#1a0000" : "#111";
  const line = tone === "cream" ? "#2a2a2a" : tone === "crimson" ? "#e60000" : "#f0f0f0";
  return (
    <PatternSvg>
      <rect width="200" height="280" fill={bg} />
      <rect x="10" y="12" width="180" height="256" fill="none" stroke={line} strokeWidth="1" opacity="0.7" />
      <g fill="none" stroke={line} strokeWidth="0.7" opacity="0.55">
        <path d="M24 36h152M24 244h152" />
        <path d="M100 48c-18 14-18 46 0 60s18 46 0 60-18 46 0 60" />
        <circle cx="100" cy="140" r="28" />
      </g>
      <text x="100" y="148" textAnchor="middle" fontSize="14" fill={line} opacity="0.25" fontFamily="serif">
        {id === "launcher" ? "◆" : id === "about" ? "K" : "§"}
      </text>
    </PatternSvg>
  );
}