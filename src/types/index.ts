// ============================================
// TYPE DEFINITIONS
// ============================================

export interface GameScore {
  score: number;
  combo: number;
  maxCombo: number;
}

export interface GameState extends GameScore {
  hp: number;
  weapon: number;
}

export interface BossSceneData extends GameState {}

export enum DashRating {
  PERFECT = "perfect",
  GOOD = "good",
  MISS = "miss",
}

export enum WeaponLevel {
  KICK = 1,
  KICK_HIHAT = 2,
  FULL_SYNTH = 3,
}

export interface BulletConfig {
  radius: number;
  color: number;
  speed: number;
  damage: number;
}

export interface EnemyData {
  hp: number;
  ghost: boolean;
  danger: boolean;
}

export interface BossPhase {
  level: number;
  name: string;
  color: number;
}

export interface ParticleConfig {
  x: number;
  y: number;
  color: number;
  count: number;
}
