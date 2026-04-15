// ============================================
// UI SYSTEM — HUD rendering
// ============================================

import Phaser from "phaser";
import { COLORS, WEAPONS } from "../config";

export class UISystem {
  private scene: Phaser.Scene;
  private hpBar: Phaser.GameObjects.Rectangle;
  private scoreText: Phaser.GameObjects.Text;
  private comboText: Phaser.GameObjects.Text;
  private bpmText: Phaser.GameObjects.Text;
  private weaponText: Phaser.GameObjects.Text;

  constructor(scene: Phaser.Scene, bpm: number) {
    this.scene = scene;

    // HP bar bg
    this.scene.add.rectangle(100, 15, 200, 12, COLORS.uiBg).setDepth(100);
    this.hpBar = this.scene.add
      .rectangle(0, 15, 200, 12, COLORS.beatFlash)
      .setOrigin(0, 0.5)
      .setDepth(101);

    this.scoreText = this.scene.add
      .text(10, 30, "SCORE: 0", {
        fontFamily: "Courier New",
        fontSize: "14px",
        color: "#fff",
      })
      .setDepth(100);

    this.comboText = this.scene.add
      .text(700, 30, "", {
        fontFamily: "Courier New",
        fontSize: "18px",
        color: "#ffcc00",
        fontStyle: "bold",
      })
      .setDepth(100);

    this.bpmText = this.scene.add
      .text(10, 575, `♥ ${bpm} BPM`, {
        fontFamily: "Courier New",
        fontSize: "12px",
        color: "#00ffcc",
      })
      .setDepth(100);

    this.weaponText = this.scene.add
      .text(700, 575, "WPN: KICK", {
        fontFamily: "Courier New",
        fontSize: "12px",
        color: "#ff0066",
      })
      .setDepth(100);
  }

  update(score: number, combo: number, hp: number, weapon: number): void {
    this.scoreText.setText(`SCORE: ${Math.floor(score)}`);

    if (combo > 0) {
      const color =
        combo >= 50
          ? "#ff0066"
          : combo >= 25
            ? "#ff6644"
            : combo >= 10
              ? "#00ffcc"
              : "#ffcc00";
      this.comboText.setText(`x${combo}`);
      this.comboText.setColor(color);
    } else {
      this.comboText.setText("");
    }

    const hpPct = Math.max(0, Math.min(1, hp / 100));
    this.hpBar.setSize(200 * hpPct, 12);
    this.hpBar.setX(0);

    this.weaponText.setText(`WPN: ${WEAPONS[weapon] ?? "KICK"}`);
  }

  destroy(): void {
    this.hpBar.destroy();
    this.scoreText.destroy();
    this.comboText.destroy();
    this.bpmText.destroy();
    this.weaponText.destroy();
  }
}
