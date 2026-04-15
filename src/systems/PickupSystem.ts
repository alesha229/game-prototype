// ============================================
// PICKUP SYSTEM — health drops
// ============================================

import Phaser from "phaser";
import { GAME_HEIGHT, COLORS } from "../config";

export class PickupSystem {
  private scene: Phaser.Scene;
  private pickups: Phaser.Physics.Arcade.Group;
  private healAmount = 8;

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
    this.pickups = scene.physics.add.group();
  }

  spawn(
    x: number,
    y: number,
    textureKey?: string,
  ): Phaser.Physics.Arcade.Sprite {
    const pickup = this.scene.physics.add.sprite(x, y, textureKey ?? "");

    if (!textureKey) {
      pickup.setDisplaySize(10, 10);
      pickup.setTint(COLORS.pickup);
    }

    pickup.setAlpha(0.7);
    pickup.setDepth(10);
    const body = pickup.body as Phaser.Physics.Arcade.Body;
    body.setVelocity(
      Phaser.Math.Between(-40, 40),
      Phaser.Math.Between(-40, 40),
    );

    this.pickups.add(pickup);
    return pickup;
  }

  spawnDropping(x: number, textureKey?: string): Phaser.Physics.Arcade.Sprite {
    const pickup = this.scene.physics.add.sprite(x, -10, textureKey ?? "");

    if (!textureKey) {
      pickup.setDisplaySize(10, 10);
      pickup.setTint(COLORS.pickup);
    }

    pickup.setAlpha(0.7);
    pickup.setDepth(10);
    const body = pickup.body as Phaser.Physics.Arcade.Body;
    body.setVelocity(0, 35);

    this.pickups.add(pickup);
    return pickup;
  }

  update(delta: number): void {
    this.pickups.getChildren().forEach((p) => {
      if (!p.active) return;
      const pickup = p as Phaser.Physics.Arcade.Sprite;
      pickup.y += 30 * (delta / 1000);
      if (pickup.y > GAME_HEIGHT + 20) pickup.destroy();
    });
  }

  getGroup(): Phaser.Physics.Arcade.Group {
    return this.pickups;
  }

  getHealAmount(): number {
    return this.healAmount;
  }

  destroyAll(): void {
    this.pickups.getChildren().forEach((p) => p.destroy());
  }

  destroy(): void {
    this.destroyAll();
  }
}
