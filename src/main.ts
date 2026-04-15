// ============================================
// MAIN ENTRY — Phaser game bootstrap
// ============================================

import Phaser from "phaser";
import { GAME_WIDTH, GAME_HEIGHT, COLORS, PHYSICS } from "./config";
import { MenuScene } from "./scenes/MenuScene";
import { GameScene } from "./scenes/GameScene";
import { BossScene } from "./scenes/BossScene";

// ============================================
// ASSET CONFIGURATION
// ============================================

const ASSET_PATHS = {
  player: "textures/player.png",
  enemy: "textures/enemy.png",
  boss: "textures/boss.png",
  bullet: "textures/bullet.png",
  pickup: "textures/pickup.png",
} as const;

// ============================================
// PRELOAD SCENE — loads all game assets
// ============================================

class PreloadScene extends Phaser.Scene {
  constructor() {
    super({ key: "Preload" });
  }

  preload(): void {
    // Show loading text
    const loadingText = this.add
      .text(GAME_WIDTH / 2, GAME_HEIGHT / 2, "Loading...", {
        fontFamily: "Courier New",
        fontSize: "24px",
        color: "#00ffcc",
      })
      .setOrigin(0.5);

    // Try to load each texture, but don't fail if missing
    Object.entries(ASSET_PATHS).forEach(([key, path]) => {
      this.load.image(key, path);
    });

    // Handle load complete
    this.load.on("complete", () => {
      loadingText.destroy();
      this.scene.start("Menu");
    });

    // Handle load errors — start anyway with procedural graphics
    this.load.on("loaderror", () => {
      // Continue loading — missing textures will use procedural graphics
    });
  }
}

// ============================================
// GAME CONFIG
// ============================================

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
  parent: "game",
  backgroundColor: `#${COLORS.background.toString(16).padStart(6, "0")}`,
  physics: {
    default: "arcade",
    arcade: {
      debug: PHYSICS.debug,
    },
  },
  scene: [PreloadScene, MenuScene, GameScene, BossScene],
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
};

// ============================================
// LAUNCH
// ============================================

const game = new Phaser.Game(config);

// Cleanup on page unload
window.addEventListener("beforeunload", () => {
  game.destroy(true);
});
