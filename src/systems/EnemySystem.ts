// ============================================
// ENEMY SYSTEM — spawning & behavior
// ============================================

import Phaser from "phaser";
import { GAME_WIDTH, COLORS, ENEMY } from "../config";

export class EnemySystem {
  private scene: Phaser.Scene;
  private enemies: Phaser.Physics.Arcade.Group;

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
    this.enemies = scene.physics.add.group();
  }

  spawn(textureKey?: string): Phaser.Physics.Arcade.Sprite {
    const x = Phaser.Math.Between(50, GAME_WIDTH - 100);
    const y = Phaser.Math.Between(50, 400);

    const enemy = this.scene.physics.add.sprite(x, y, textureKey ?? "");

    if (!textureKey) {
      enemy.setDisplaySize(ENEMY.size, ENEMY.size);
      enemy.setTint(COLORS.enemy);
    }

    enemy.setAlpha(ENEMY.ghostAlpha);
    enemy.setData("ghost", true);
    enemy.setData("danger", false);
    enemy.setData("hp", ENEMY.startHp);
    enemy.setDepth(10);

    this.enemies.add(enemy);
    return enemy;
  }

  update(player: Phaser.Physics.Arcade.Sprite): void {
    this.enemies.getChildren().forEach((e) => {
      if (!e.active) return;

      const enemy = e as Phaser.Physics.Arcade.Sprite;
      const angle = Phaser.Math.Angle.Between(
        enemy.x,
        enemy.y,
        player.x,
        player.y,
      );

      const body = enemy.body as Phaser.Physics.Arcade.Body;
      body.setVelocity(
        Math.cos(angle) * ENEMY.speed,
        Math.sin(angle) * ENEMY.speed,
      );
    });
  }

  pulseOnBeat(): void {
    this.enemies.getChildren().forEach((e) => {
      const enemy = e as Phaser.Physics.Arcade.Sprite;
      if (enemy.getData("ghost")) {
        enemy.setData("ghost", false);
        enemy.setData("danger", true);
        enemy.setTint(COLORS.beatFlash);
        enemy.setAlpha(1);
      }
    });
  }

  getGroup(): Phaser.Physics.Arcade.Group {
    return this.enemies;
  }

  destroyAll(): void {
    this.enemies.getChildren().forEach((e) => e.destroy());
  }

  destroy(): void {
    this.destroyAll();
  }
}
