// ============================================
// FLOATING TEXT SYSTEM
// ============================================

import Phaser from 'phaser';

export class TextPopupSystem {
  private scene: Phaser.Scene;

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
  }

  show(
    text: string,
    color: number,
    x: number,
    y: number,
    fontSize = '24px',
    depth = 100,
  ): void {
    const txt = this.scene.add
      .text(x, y, text, {
        fontFamily: 'Courier New',
        fontSize,
        color: `#${color.toString(16).padStart(6, '0')}`,
        fontStyle: 'bold',
      })
      .setOrigin(0.5)
      .setDepth(depth);

    this.scene.tweens.add({
      targets: txt,
      y: y - 50,
      alpha: 0,
      duration: 2000,
      onComplete: () => txt.destroy(),
    });
  }
}
