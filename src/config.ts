// ============================================
// GAME CONFIGURATION
// ============================================

export const BPM = 140;
export const BEAT_MS = 60000 / BPM;

export const GAME_WIDTH = 800;
export const GAME_HEIGHT = 600;

export const COLORS = {
  background: 0x0a0a0f,
  player: 0x00ffcc,
  enemy: 0xff00aa,
  boss: 0xff0044,
  bullet: 0xff0066,
  pickup: 0x00ff88,
  hihat: 0xffcc00,
  synth: 0xaa44ff,
  uiBg: 0x1a1a2e,
  beatFlash: 0xff0066,
  bossGlow: 0xff0044,
} as const;

export const PLAYER = {
  size: 12,
  speed: 200,
  bossSpeed: 250,
  dashDuration: 180,
  bossDashDuration: 160,
  dashCooldownMultiplier: 0.8,
  startHp: 100,
  glowRadius: 14,
  glowAlpha: 0.15,
} as const;

export const ENEMY = {
  size: 16,
  startHp: 30,
  speed: 25,
  ghostAlpha: 0.35,
  dangerTint: 0xff0066,
} as const;

export const BOSS = {
  size: 20,
  glowRadius: 30,
  glowAlpha: 0.15,
  startHp: 500,
  phaseThresholds: [0.66, 0.33],
  arenaWidth: 500,
  arenaHeight: 400,
  arenaBorder: 3,
} as const;

export const WEAPONS = ["", "KICK", "KICK+HIHAT", "FULL SYNTH"] as const;

export const AUDIO = {
  beatFreq: 150,
  beatVol: 0.1,
  beatDur: 0.15,
  dashFreq: 800,
  dashVol: 0.1,
  dashDur: 0.12,
  fireFreq: 440,
  fireVol: 0.03,
  fireDur: 0.04,
  damageFreq: 100,
  damageVol: 0.2,
  damageDur: 0.3,
  bossBeatFreq: 120,
  bossBeatVol: 0.08,
  bossBeatDur: 0.12,
} as const;

export const PHYSICS = {
  debug: false,
} as const;

export const PLAYER_START_HP = 100;
