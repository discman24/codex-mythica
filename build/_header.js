// Codex Mythica — 60-stage Python codex, true beginner → quant-ready
// Inlined into the PWA. No module exports.

const COACHES = [
  { div: 1, name: "Acolyte Vey",          emoji: "🕯",  color: "#94a3b8", tagline: "Light a candle. Read the rune. Begin." },
  { div: 2, name: "Sentinel Maral",       emoji: "🛡",  color: "#cbd5e1", tagline: "Logic is a wall. Every brick a truth or a lie." },
  { div: 3, name: "Loop Magus Therion",   emoji: "🌀", color: "#fbbf24", tagline: "Once is luck. Ten thousand times is mastery." },
  { div: 4, name: "Architect Selene",     emoji: "📐", color: "#22d3ee", tagline: "Design once. Reuse forever. Crash never." },
  { div: 5, name: "Astral Sage Numa",     emoji: "🪐", color: "#38bdf8", tagline: "The stars compute their orbits. Now you compute yours." },
  { div: 6, name: "Mythic Oracle Eira",   emoji: "👁", color: "#a855f7", tagline: "I have seen what you become. Walk through, Acolyte." }
];

const DIVISIONS = [
  { id: 1, name: "Hollow Spire",     subtitle: "First Light",            color: "#94a3b8", crest: "🕯",  coachIdx: 0 },
  { id: 2, name: "Iron Citadel",     subtitle: "Walls of Logic",         color: "#cbd5e1", crest: "🛡",  coachIdx: 1 },
  { id: 3, name: "Gilded Vault",     subtitle: "The Repeating Glyph",    color: "#fbbf24", crest: "🌀", coachIdx: 2 },
  { id: 4, name: "Crystal Sanctum",  subtitle: "Architecture of Code",   color: "#22d3ee", crest: "📐", coachIdx: 3 },
  { id: 5, name: "Astral Bastion",   subtitle: "Numerical Mastery",      color: "#38bdf8", crest: "🪐", coachIdx: 4 },
  { id: 6, name: "Mythic Archive",   subtitle: "The Quant Awakening",    color: "#a855f7", crest: "👁", coachIdx: 5 }
];

const STAGES = [
