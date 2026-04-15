// ============================================
// DASH SYSTEM — rhythmic impulse movement
// ============================================

import Phaser from "phaser";
import { BEAT_MS, COLORS } from "../config";
import { DashRating } from "../types";

export class DashSystem {
  private scene: Phaser.Scene;

  isDashing = false;
  dashTimer = 0;
  dashCooldown = 0;
  dashRating: DashRating | null = null;
  dashRated = false;

  private dashDuration: number;
  private slashDepth: number;

  constructor(scene: Phaser.Scene, dashDuration: number, slashDepth = 20) {
    this.scene = scene;
    this.dashDuration = dashDuration;
    this.slashDepth = slashDepth;
  }

  tryDash(
    time: number,
    lastBeat: number,
    player: Phaser.Physics.Arcade.Sprite,
  ): boolean {
    if (this.dashCooldown > 0 || this.isDashing) return false;

    this.isDashing = true;
    this.dashTimer = this.dashDuration;
    this.dashCooldown = BEAT_MS * 0.8;
    player.setAlpha(0.6);

    // Rate dash timing
    const diff = Math.min(time - lastBeat, BEAT_MS - (time - lastBeat));
    this.dashRating =
      diff < 50
        ? DashRating.PERFECT
        : diff < 100
          ? DashRating.GOOD
          : DashRating.MISS;
    this.dashRated = true;

    // Slash visual
    this.createSlash(player);

    return true;
  }

  private createSlash(player: Phaser.Physics.Arcade.Sprite): void {
    const body = player.body as Phaser.Physics.Arcade.Body;
    const slash = this.scene.add
      .line(player.x, player.y, 0, 0, 60, 0, COLORS.player, 0.6)
      .setOrigin(0.5)
      .setRotation(Math.atan2(body.velocity.y, body.velocity.x))
      .setDepth(this.slashDepth);

    this.scene.tweens.add({
      targets: slash,
      alpha: 0,
      scaleX: 1.5,
      duration: 180,
      onComplete: () => slash.destroy(),
    });
  }

  update(delta: number, player: Phaser.Physics.Arcade.Sprite): void {
    if (this.isDashing) {
      this.dashTimer -= delta;
      if (this.dashTimer <= 0) {
        this.isDashing = false;
        player.setAlpha(1);
        this.dashRated = false;
        this.dashRating = null;
      }
    }

    if (this.dashCooldown > 0) {
      this.dashCooldown -= delta;
    }
  }

  getDashMultiplier(): number {
    return this.isDashing ? 3 : 1;
  }

  isInvincible(): boolean {
    return this.isDashing && this.dashRating === DashRating.PERFECT;
  }

  reset(): void {
    this.isDashing = false;
    this.dashTimer = 0;
    this.dashCooldown = 0;
    this.dashRating = null;
    this.dashRated = false;
  }
}
