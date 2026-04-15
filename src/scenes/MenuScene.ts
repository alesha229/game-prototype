// ============================================
// MENU SCENE
// ============================================

import Phaser from "phaser";
import { GAME_WIDTH, GAME_HEIGHT, BPM, COLORS } from "../config";

export class MenuScene extends Phaser.Scene {
  constructor() {
    super({ key: "Menu" });
  }

  create(): void {
    const mid = GAME_WIDTH / 2;

    this.createBackground();
    this.createTitle(mid);
    this.createStartButton(mid);
    this.createControlsInfo(mid);
  }

  private createBackground(): void {
    for (let i = 0; i < 40; i++) {
      this.add.circle(
        Phaser.Math.Between(0, GAME_WIDTH),
        Phaser.Math.Between(0, GAME_HEIGHT),
        Phaser.Math.Between(1, 3),
        Phaser.Utils.Array.GetRandom([
          COLORS.enemy,
          COLORS.player,
          COLORS.hihat,
        ]),
        Phaser.Math.FloatBetween(0.1, 0.5),
      );
    }
  }

  private createTitle(mid: number): void {
    this.add
      .text(mid, 150, "SPIRIT-BEAT", {
        fontFamily: "Courier New",
        fontSize: "52px",
        color: "#ff00aa",
        fontStyle: "bold",
      })
      .setOrigin(0.5)
      .setShadow(0, 0, "#ff00aa", 20);

    this.add
      .text(mid, 200, "OCCULT OVERDRIVE", {
        fontFamily: "Courier New",
        fontSize: "22px",
        color: "#00ffcc",
        fontStyle: "bold",
      })
      .setOrigin(0.5);
  }

  private createStartButton(mid: number): void {
    const btn = this.add
      .text(mid, 350, "▶ START", {
        fontFamily: "Courier New",
        fontSize: "26px",
        color: "#fff",
        backgroundColor: "#ff006688",
        padding: { x: 25, y: 12 },
      })
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true });

    btn.on("pointerover", () => btn.setScale(1.05));
    btn.on("pointerout", () => btn.setScale(1));
    btn.on("pointerdown", () => this.scene.start("Game"));
  }

  private createControlsInfo(mid: number): void {
    this.add
      .text(mid, 450, "WASD — Move  |  SPACE — Rhythmic Dash", {
        fontFamily: "Courier New",
        fontSize: "14px",
        color: "#666",
      })
      .setOrigin(0.5);

    this.add
      .text(mid, 480, `BPM: ${BPM}`, {
        fontFamily: "Courier New",
        fontSize: "14px",
        color: "#00ffcc",
      })
      .setOrigin(0.5);
  }
}
