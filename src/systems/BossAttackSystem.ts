// ============================================
// BOSS ATTACK SYSTEM — pattern generation
// ============================================

import Phaser from "phaser";
import { GAME_WIDTH, COLORS } from "../config";

export class BossAttackSystem {
  private scene: Phaser.Scene;
  private bossBullets: Phaser.Physics.Arcade.Group;

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
    this.bossBullets = scene.physics.add.group();
  }

  attackSpread(bossX: number, bossY: number, phase: number): void {
    const count = 8 + phase * 3;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      this.spawnBullet(bossX, bossY, angle, 120);
    }
  }

  attackRain(_bossX: number, _bossY: number, phase: number): void {
    const count = 6 + phase * 2;
    for (let i = 0; i < count; i++) {
      const x = Phaser.Math.Between(150, GAME_WIDTH - 150);
      this.scene.time.delayedCall(i * 100, () => {
        const bullet = this.scene.physics.add.sprite(x, -10, "");
        bullet.setDisplaySize(8, 8);
        bullet.setTint(COLORS.boss);
        bullet.setAlpha(0.8);
        bullet.setDepth(10);
        const body = bullet.body as Phaser.Physics.Arcade.Body;
        body.setVelocity(Phaser.Math.Between(-20, 20), 120);
        this.bossBullets.add(bullet);

        this.scene.time.delayedCall(3000, () => {
          if (bullet.active) bullet.destroy();
        });
      });
    }
  }

  attackSpiral(bossX: number, bossY: number): void {
    let angle = 0;
    for (let i = 0; i < 20; i++) {
      this.scene.time.delayedCall(i * 80, () => {
        this.spawnBullet(bossX, bossY, angle, 100);
        angle += 0.4;
      });
    }
  }

  private spawnBullet(
    x: number,
    y: number,
    angle: number,
    speed: number,
  ): void {
    const bullet = this.scene.physics.add.sprite(x, y, "");
    bullet.setDisplaySize(8, 8);
    bullet.setTint(COLORS.boss);
    bullet.setAlpha(0.8);
    bullet.setDepth(10);
    const body = bullet.body as Phaser.Physics.Arcade.Body;
    body.setVelocity(Math.cos(angle) * speed, Math.sin(angle) * speed);
    this.bossBullets.add(bullet);

    this.scene.time.delayedCall(3000, () => {
      if (bullet.active) bullet.destroy();
    });
  }

  cleanup(): void {
    this.bossBullets.getChildren().forEach((b) => {
      const bullet = b as Phaser.Physics.Arcade.Sprite;
      if (
        bullet.active &&
        (bullet.x < -30 || bullet.x > 830 || bullet.y < -30 || bullet.y > 630)
      ) {
        bullet.destroy();
      }
    });
  }

  getGroup(): Phaser.Physics.Arcade.Group {
    return this.bossBullets;
  }

  destroyAll(): void {
    this.bossBullets.getChildren().forEach((b) => b.destroy());
  }

  destroy(): void {
    this.destroyAll();
  }
}
