// ============================================
// BULLET SYSTEM — projectile management
// ============================================

import Phaser from "phaser";
import { GAME_WIDTH, GAME_HEIGHT } from "../config";
import type { BulletConfig } from "../types";

export class BulletSystem {
  private scene: Phaser.Scene;
  private bullets: Phaser.Physics.Arcade.Group;

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
    this.bullets = scene.physics.add.group();
  }

  fire(
    x: number,
    y: number,
    angle: number,
    config: BulletConfig,
    textureKey?: string,
  ): void {
    const sprite = this.scene.physics.add.sprite(x, y, textureKey ?? "");

    if (!textureKey) {
      sprite.setDisplaySize(config.radius * 2, config.radius * 2);
      sprite.setTint(config.color);
    }

    sprite.setDepth(10);
    sprite.setData("dmg", config.damage);

    const body = sprite.body as Phaser.Physics.Arcade.Body;
    body.setVelocity(
      Math.cos(angle) * config.speed,
      Math.sin(angle) * config.speed,
    );

    this.bullets.add(sprite);
  }

  cleanup(
    bounds = {
      left: -20,
      right: GAME_WIDTH + 20,
      top: -20,
      bottom: GAME_HEIGHT + 20,
    },
  ): void {
    this.bullets.getChildren().forEach((b) => {
      const bullet = b as Phaser.Physics.Arcade.Sprite;
      if (
        bullet.active &&
        (bullet.x < bounds.left ||
          bullet.x > bounds.right ||
          bullet.y < bounds.top ||
          bullet.y > bounds.bottom)
      ) {
        bullet.destroy();
      }
    });
  }

  getGroup(): Phaser.Physics.Arcade.Group {
    return this.bullets;
  }

  destroyAll(): void {
    this.bullets.getChildren().forEach((b) => b.destroy());
  }

  destroy(): void {
    this.destroyAll();
  }
}
