// ============================================
// PARTICLE SYSTEM — pooled effects
// ============================================

import Phaser from 'phaser';

interface Particle {
  circle: Phaser.GameObjects.Arc;
  targetX: number;
  targetY: number;
}

export class ParticleSystem {
  private scene: Phaser.Scene;
  private pool: Particle[] = [];

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
  }

  emit(
    x: number,
    y: number,
    color: number,
    count: number,
    depth = 50,
  ): void {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const distance = 20 + Math.random() * 80;
      const size = 2 + Math.random() * 3;

      const circle = this.scene.add.circle(
        x,
        y,
        size,
        color,
        1,
      ).setDepth(depth);

      const particle: Particle = {
        circle,
        targetX: x + Math.cos(angle) * distance,
        targetY: y + Math.sin(angle) * distance,
      };

      this.pool.push(particle);

      this.scene.tweens.add({
        targets: circle,
        x: particle.targetX,
        y: particle.targetY,
        alpha: 0,
        scale: 0,
        duration: 250 + Math.random() * 200,
        onComplete: () => {
          circle.destroy();
          const idx = this.pool.indexOf(particle);
          if (idx !== -1) this.pool.splice(idx, 1);
        },
      });
    }
  }

  get activeCount(): number {
    return this.pool.length;
  }

  destroy(): void {
    this.pool.forEach((p) => p.circle.destroy());
    this.pool = [];
  }
}
