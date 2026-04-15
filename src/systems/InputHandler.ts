// ============================================
// INPUT HANDLER — WASD + Space
// ============================================

import Phaser from "phaser";

export interface InputState {
  vx: number;
  vy: number;
  dash: boolean;
}

export class InputHandler {
  private keyW!: Phaser.Input.Keyboard.Key;
  private keyA!: Phaser.Input.Keyboard.Key;
  private keyS!: Phaser.Input.Keyboard.Key;
  private keyD!: Phaser.Input.Keyboard.Key;
  private keySpace!: Phaser.Input.Keyboard.Key;

  private normaliseFactor = 0.707;

  constructor(scene: Phaser.Scene) {
    const keys = scene.input.keyboard?.addKeys("W,A,S,D,SPACE") as Record<
      string,
      Phaser.Input.Keyboard.Key
    >;
    if (keys) {
      this.keyW = keys["W"];
      this.keyA = keys["A"];
      this.keyS = keys["S"];
      this.keyD = keys["D"];
      this.keySpace = keys["SPACE"];
    }
  }

  getState(speed: number): InputState {
    let vx = 0;
    let vy = 0;

    if (this.keyA?.isDown) vx -= speed;
    if (this.keyD?.isDown) vx += speed;
    if (this.keyW?.isDown) vy -= speed;
    if (this.keyS?.isDown) vy += speed;

    if (vx !== 0 && vy !== 0) {
      vx *= this.normaliseFactor;
      vy *= this.normaliseFactor;
    }

    return {
      vx,
      vy,
      dash: this.keySpace
        ? Phaser.Input.Keyboard.JustDown(this.keySpace)
        : false,
    };
  }

  clearJustDown(): void {
    this.keySpace?.reset();
  }

  onKeyDown(callback: () => void, context: unknown): void {
    const keyboard = (context as Phaser.Scene)?.input?.keyboard;
    keyboard?.on("keydown", callback, context);
  }

  onPointerDown(callback: () => void, context: Phaser.Scene): void {
    context.input.on("pointerdown", callback, context);
  }
}
