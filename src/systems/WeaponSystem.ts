// ============================================
// WEAPON SYSTEM — firing patterns
// ============================================

import { BulletSystem } from './BulletSystem';
import type { BulletConfig } from '../types';
import { COLORS } from '../config';

const KICK_CONFIG: BulletConfig = {
  radius: 4,
  color: COLORS.bullet,
  speed: 300,
  damage: 15,
};

const HIHAT_CONFIG: BulletConfig = {
  radius: 2,
  color: COLORS.hihat,
  speed: 400,
  damage: 8,
};

const HIHAT_BOSS_CONFIG: BulletConfig = {
  radius: 2,
  color: COLORS.hihat,
  speed: 400,
  damage: 6,
};

const SYNTH_CONFIG: BulletConfig = {
  radius: 5,
  color: COLORS.synth,
  speed: 250,
  damage: 12,
};

const SYNTH_BOSS_CONFIG: BulletConfig = {
  radius: 5,
  color: COLORS.synth,
  speed: 250,
  damage: 8,
};

export class WeaponSystem {
  private bulletSystem: BulletSystem;
  private weaponLevel: number;
  private textureKey?: string;
  private isBoss = false;

  constructor(
    bulletSystem: BulletSystem,
    weaponLevel: number,
    textureKey?: string,
    isBoss = false,
  ) {
    this.bulletSystem = bulletSystem;
    this.weaponLevel = weaponLevel;
    this.textureKey = textureKey;
    this.isBoss = isBoss;
  }

  fireAtTarget(
    x: number,
    y: number,
    targetX: number,
    targetY: number,
  ): void {
    const angle = Phaser.Math.Angle.Between(x, y, targetX, targetY);
    this.fire(x, y, angle);
  }

  fireInDirection(x: number, y: number, angle: number): void {
    this.fire(x, y, angle);
  }

  private fire(x: number, y: number, angle: number): void {
    // Kick — always fires
    this.bulletSystem.fire(x, y, angle, KICK_CONFIG, this.textureKey);

    // Hi-hat (level 2+)
    if (this.weaponLevel >= 2) {
      const config = this.isBoss ? HIHAT_BOSS_CONFIG : HIHAT_CONFIG;
      this.bulletSystem.fire(x, y, angle - 0.15, config, this.textureKey);
      this.bulletSystem.fire(x, y, angle + 0.15, config, this.textureKey);
    }

    // Synth (level 3)
    if (this.weaponLevel >= 3) {
      const config = this.isBoss ? SYNTH_BOSS_CONFIG : SYNTH_CONFIG;
      this.bulletSystem.fire(x, y, angle, config, this.textureKey);
    }
  }

  getWeaponLevel(): number {
    return this.weaponLevel;
  }

  upgrade(): void {
    if (this.weaponLevel < 3) {
      this.weaponLevel++;
    }
  }
}
