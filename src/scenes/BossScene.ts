// ============================================
// BOSS SCENE — final boss fight
// ============================================

import Phaser from "phaser";
import {
  BEAT_MS,
  GAME_WIDTH,
  GAME_HEIGHT,
  COLORS,
  PLAYER,
  BOSS,
  AUDIO,
} from "../config";
import { AudioSystem } from "../systems/AudioSystem";
import { ParticleSystem } from "../systems/ParticleSystem";
import { TextPopupSystem } from "../systems/TextPopupSystem";
import { DashSystem } from "../systems/DashSystem";
import { InputHandler } from "../systems/InputHandler";
import { BulletSystem } from "../systems/BulletSystem";
import { WeaponSystem } from "../systems/WeaponSystem";
import { BossAttackSystem } from "../systems/BossAttackSystem";
import type { BossSceneData } from "../types";

export class BossScene extends Phaser.Scene {
  private audioSys!: AudioSystem;
  private particlesSys!: ParticleSystem;
  private textPopupSys!: TextPopupSystem;
  private dashSys!: DashSystem;
  private inputCtrl!: InputHandler;
  private bulletSys!: BulletSystem;
  private weaponSys!: WeaponSystem;
  private bossAtkSys!: BossAttackSystem;

  private playerSprite!: Phaser.Physics.Arcade.Sprite;
  private playerGlow!: Phaser.GameObjects.Arc;
  private bossSprite!: Phaser.Physics.Arcade.Sprite;
  private bossBodyVis!: Phaser.GameObjects.Arc;
  private bossGlowVis!: Phaser.GameObjects.Arc;

  private score = 0;
  private combo = 0;
  private maxCombo = 0;
  private hp = 100;
  private weaponLevel = 1;
  private beatCount = 0;
  private lastBeat = 0;
  private bossHp = BOSS.startHp;
  private bossMaxHp = BOSS.startHp;
  private bossPhase = 0;
  private fireTimer = 0;

  // UI objects
  private bossHpBar!: Phaser.GameObjects.Rectangle;
  private playerHpBar!: Phaser.GameObjects.Rectangle;
  private scoreText!: Phaser.GameObjects.Text;
  private comboText!: Phaser.GameObjects.Text;
  private beatFlash!: Phaser.GameObjects.Rectangle;

  constructor() {
    super({ key: "Boss" });
  }

  init(data: BossSceneData): void {
    this.score = data.score || 0;
    this.combo = data.combo || 0;
    this.maxCombo = data.maxCombo || 0;
    this.hp = data.hp ?? PLAYER.startHp;
    this.weaponLevel = data.weapon || 1;
  }

  create(): void {
    this.resetState();
    this.initSystems();
    this.createArena();
    this.createBoss();
    this.createPlayer();
    this.setupCollisions();
    this.setupBeatTimer();
    this.setupBossAttacks();
    this.createUI();
    this.createBeatFlash();
    this.showTransitionText();

    this.cameras.main.fadeIn(400);
    this.cameras.main.shake(400, 0.008);

    this.inputCtrl.onKeyDown(() => this.audioSys.resume(), this);
    this.inputCtrl.onPointerDown(() => this.audioSys.resume(), this);
  }

  private resetState(): void {
    this.beatCount = 0;
    this.lastBeat = 0;
    this.bossHp = BOSS.startHp;
    this.bossMaxHp = BOSS.startHp;
    this.bossPhase = 0;
    this.fireTimer = 0;
  }

  private initSystems(): void {
    this.audioSys = new AudioSystem();
    this.particlesSys = new ParticleSystem(this);
    this.textPopupSys = new TextPopupSystem(this);
    this.dashSys = new DashSystem(this, PLAYER.bossDashDuration, 20);
    this.inputCtrl = new InputHandler(this);
    this.bulletSys = new BulletSystem(this);
    this.weaponSys = new WeaponSystem(
      this.bulletSys,
      this.weaponLevel,
      undefined,
      true,
    );
    this.bossAtkSys = new BossAttackSystem(this);
  }

  private createArena(): void {
    this.add
      .rectangle(
        GAME_WIDTH / 2,
        GAME_HEIGHT / 2,
        BOSS.arenaWidth,
        BOSS.arenaHeight,
        0x1a0a1e,
        0.5,
      )
      .setStrokeStyle(BOSS.arenaBorder, COLORS.boss)
      .setDepth(1);
  }

  private createBoss(): void {
    this.bossSprite = this.physics.add.sprite(GAME_WIDTH / 2, 100, "");
    this.bossBodyVis = this.add
      .circle(GAME_WIDTH / 2, 100, BOSS.size, COLORS.boss, 0.8)
      .setDepth(10);
    this.bossGlowVis = this.add
      .circle(GAME_WIDTH / 2, 100, BOSS.glowRadius, COLORS.boss, BOSS.glowAlpha)
      .setDepth(5);
  }

  private createPlayer(): void {
    this.playerSprite = this.physics.add.sprite(GAME_WIDTH / 2, 400, "");
    this.playerSprite.setDisplaySize(PLAYER.size, PLAYER.size);
    this.playerSprite.setTint(COLORS.player);
    this.playerSprite.setDepth(10);
    const body = this.playerSprite.body as Phaser.Physics.Arcade.Body;
    body.setCollideWorldBounds(true);

    this.playerGlow = this.add
      .circle(
        GAME_WIDTH / 2,
        400,
        PLAYER.glowRadius,
        COLORS.player,
        PLAYER.glowAlpha,
      )
      .setDepth(5);
  }

  private setupCollisions(): void {
    this.physics.add.overlap(
      this.bulletSys.getGroup(),
      this.bossBodyVis,
      this.onHitBoss as Phaser.Types.Physics.Arcade.ArcadePhysicsCallback,
      undefined,
      this,
    );

    this.physics.add.overlap(
      this.playerSprite,
      this.bossAtkSys.getGroup(),
      this.onPlayerHit as Phaser.Types.Physics.Arcade.ArcadePhysicsCallback,
      undefined,
      this,
    );
  }

  private setupBeatTimer(): void {
    this.time.addEvent({
      delay: BEAT_MS,
      callback: () => this.onBeat(),
      loop: true,
    });
  }

  private setupBossAttacks(): void {
    this.time.addEvent({
      delay: BEAT_MS * 4,
      callback: () => this.bossAttackPattern(),
      loop: true,
    });
  }

  private createUI(): void {
    // Boss HP bar
    this.add.rectangle(GAME_WIDTH / 2, 15, 400, 12, COLORS.uiBg).setDepth(100);
    this.bossHpBar = this.add
      .rectangle(GAME_WIDTH / 2 - 200, 15, 400, 12, COLORS.boss)
      .setOrigin(0, 0.5)
      .setDepth(101);

    // Player HP bar
    this.add.rectangle(GAME_WIDTH / 2, 585, 200, 10, COLORS.uiBg).setDepth(100);
    this.playerHpBar = this.add
      .rectangle(GAME_WIDTH / 2 - 100, 585, 200, 10, COLORS.player)
      .setOrigin(0, 0.5)
      .setDepth(101);

    this.scoreText = this.add
      .text(10, 30, `SCORE: ${Math.floor(this.score)}`, {
        fontFamily: "Courier New",
        fontSize: "14px",
        color: "#fff",
      })
      .setDepth(100);

    this.comboText = this.add
      .text(700, 30, this.combo > 0 ? `x${this.combo}` : "", {
        fontFamily: "Courier New",
        fontSize: "16px",
        color: "#ffcc00",
        fontStyle: "bold",
      })
      .setDepth(100);
  }

  private createBeatFlash(): void {
    this.beatFlash = this.add
      .rectangle(0, 0, GAME_WIDTH, GAME_HEIGHT, COLORS.boss, 0)
      .setOrigin(0)
      .setDepth(1);
  }

  private showTransitionText(): void {
    const t = this.add
      .text(GAME_WIDTH / 2, GAME_HEIGHT / 2, "💀 KILLBOX", {
        fontFamily: "Courier New",
        fontSize: "44px",
        color: "#ff0044",
        fontStyle: "bold",
      })
      .setOrigin(0.5)
      .setDepth(100);

    this.tweens.add({
      targets: t,
      alpha: 0,
      y: 200,
      duration: 2000,
      onComplete: () => t.destroy(),
    });
  }

  // === BEAT ===
  private onBeat(): void {
    this.lastBeat = this.time.now;
    this.beatCount++;

    this.beatFlash.setAlpha(0.06);
    this.tweens.add({ targets: this.beatFlash, alpha: 0, duration: 100 });

    // Boss pulse
    this.tweens.add({
      targets: this.bossGlowVis,
      radius: 35,
      alpha: 0.25,
      duration: 80,
      yoyo: true,
    });

    this.audioSys.playTone(
      AUDIO.bossBeatFreq,
      AUDIO.bossBeatVol,
      AUDIO.bossBeatDur,
      "sine",
    );
  }

  // === BOSS ATTACKS ===
  private bossAttackPattern(): void {
    const patterns = ["spread", "rain", "spiral"] as const;
    const pattern = patterns[this.beatCount % 3];

    const bx = this.bossSprite.x;
    const by = this.bossSprite.y;

    switch (pattern) {
      case "spread":
        this.bossAtkSys.attackSpread(bx, by, this.bossPhase);
        break;
      case "rain":
        this.bossAtkSys.attackRain(bx, by, this.bossPhase);
        break;
      case "spiral":
        this.bossAtkSys.attackSpiral(bx, by);
        break;
    }
  }

  // === UPDATE ===
  update(time: number, delta: number): void {
    const inputState = this.inputCtrl.getState(PLAYER.bossSpeed);

    // Dash
    if (inputState.dash) {
      const dashed = this.dashSys.tryDash(
        time,
        this.lastBeat,
        this.playerSprite,
      );
      if (dashed) {
        this.audioSys.playTone(
          AUDIO.dashFreq,
          AUDIO.dashVol,
          AUDIO.dashDur,
          "sawtooth",
        );
        this.inputCtrl.clearJustDown();
      }
    }

    this.dashSys.update(delta, this.playerSprite);

    const body = this.playerSprite.body as Phaser.Physics.Arcade.Body;
    const multiplier = this.dashSys.getDashMultiplier();
    body.setVelocity(inputState.vx * multiplier, inputState.vy * multiplier);

    this.playerGlow.setPosition(this.playerSprite.x, this.playerSprite.y);

    // Auto-fire
    this.fireTimer -= delta;
    if (this.fireTimer <= 0) {
      this.fire();
      this.fireTimer = BEAT_MS;
    }

    // Cleanup boss bullets
    this.bossAtkSys.cleanup();

    // Boss phase transitions
    const hpPct = this.bossHp / this.bossMaxHp;
    this.checkBossPhase(hpPct);

    // Update UI
    this.updateUI(hpPct);
  }

  private checkBossPhase(hpPct: number): void {
    if (hpPct < 0.66 && this.bossPhase === 0) {
      this.bossPhase = 1;
      this.textPopupSys.show(
        "PHASE 2 — SYNCOPATION",
        COLORS.boss,
        GAME_WIDTH / 2,
        300,
        "32px",
      );
      this.cameras.main.shake(300, 0.006);
    }
    if (hpPct < 0.33 && this.bossPhase === 1) {
      this.bossPhase = 2;
      this.textPopupSys.show(
        "PHASE 3 — CHAOS",
        COLORS.boss,
        GAME_WIDTH / 2,
        300,
        "32px",
      );
      this.cameras.main.shake(300, 0.006);
    }
  }

  private updateUI(hpPct: number): void {
    this.bossHpBar.setSize(400 * hpPct, 12);
    this.bossHpBar.setX(GAME_WIDTH / 2 - 200);
    this.playerHpBar.setSize(200 * (this.hp / PLAYER.startHp), 10);
    this.playerHpBar.setX(GAME_WIDTH / 2 - 100);
    this.scoreText.setText(`SCORE: ${Math.floor(this.score)}`);
    if (this.combo > 0) this.comboText.setText(`x${this.combo}`);
  }

  // === FIRE ===
  private fire(): void {
    this.weaponSys.fireAtTarget(
      this.playerSprite.x,
      this.playerSprite.y,
      this.bossSprite.x,
      this.bossSprite.y,
    );
  }

  // === COLLISIONS ===
  private onHitBoss(
    bullet: Phaser.Types.Physics.Arcade.GameObjectWithBody,
    _bossBody: Phaser.Types.Physics.Arcade.GameObjectWithBody,
  ): void {
    const bulletObj = bullet as Phaser.Physics.Arcade.Sprite;
    const dmg = bulletObj.getData("dmg") as number;
    this.bossHp -= dmg;
    this.score += dmg * 2;

    this.particlesSys.emit(bulletObj.x, bulletObj.y, COLORS.bullet, 4);
    bulletObj.destroy();

    if (this.bossHp <= 0) this.bossDefeated();
  }

  private onPlayerHit(
    _player: Phaser.Types.Physics.Arcade.GameObjectWithBody,
    bullet: Phaser.Types.Physics.Arcade.GameObjectWithBody,
  ): void {
    const bulletObj = bullet as Phaser.Physics.Arcade.Sprite;
    // Invincible at start of dash
    if (this.dashSys.isDashing && this.dashSys.dashTimer > 100) return;

    this.hp -= 10;
    this.combo = 0;
    this.cameras.main.shake(100, 0.004);
    bulletObj.destroy();

    if (this.hp <= 0) this.gameOver();
  }

  // === BOSS DEFEATED ===
  private bossDefeated(): void {
    this.physics.pause();
    this.bossBodyVis.destroy();
    this.bossGlowVis.destroy();

    // Explosion
    for (let i = 0; i < 25; i++) {
      const angle = Math.random() * Math.PI * 2;
      const distance = 40 + Math.random() * 100;
      const size = 5 + Math.random() * 8;
      const p = this.add.circle(
        this.bossSprite.x,
        this.bossSprite.y,
        size,
        COLORS.boss,
        1,
      );

      this.tweens.add({
        targets: p,
        x: this.bossSprite.x + Math.cos(angle) * distance,
        y: this.bossSprite.y + Math.sin(angle) * distance,
        alpha: 0,
        scale: 0,
        duration: 800 + Math.random() * 400,
        onComplete: () => p.destroy(),
      });
    }

    this.cameras.main.shake(800, 0.015);
    this.time.delayedCall(1000, () => this.showEnd(true));
  }

  private gameOver(): void {
    this.physics.pause();
    this.cameras.main.fadeOut(600, 0, 0, 0);
    this.time.delayedCall(600, () => this.showEnd(false));
  }

  private showEnd(won: boolean): void {
    this.add
      .rectangle(0, 0, GAME_WIDTH, GAME_HEIGHT, COLORS.background, 0.9)
      .setOrigin(0);

    this.add
      .text(
        GAME_WIDTH / 2,
        GAME_HEIGHT * 0.3,
        won ? "🎵 RHYTHM COMPLETE" : "FLATLINE",
        {
          fontFamily: "Courier New",
          fontSize: "42px",
          color: won ? "#00ffcc" : "#ff0066",
          fontStyle: "bold",
        },
      )
      .setOrigin(0.5);

    this.add
      .text(
        GAME_WIDTH / 2,
        GAME_HEIGHT * 0.42,
        `SCORE: ${Math.floor(this.score)}`,
        {
          fontFamily: "Courier New",
          fontSize: "22px",
          color: "#fff",
        },
      )
      .setOrigin(0.5);

    this.add
      .text(GAME_WIDTH / 2, GAME_HEIGHT * 0.5, `MAX COMBO: x${this.maxCombo}`, {
        fontFamily: "Courier New",
        fontSize: "18px",
        color: "#ffcc00",
      })
      .setOrigin(0.5);

    const btn = this.add
      .text(GAME_WIDTH / 2, GAME_HEIGHT * 0.62, "MENU", {
        fontFamily: "Courier New",
        fontSize: "22px",
        color: "#fff",
        backgroundColor: "#00ffcc88",
        padding: { x: 20, y: 10 },
      })
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true });

    btn.on("pointerdown", () => this.scene.start("Menu"));
  }

  shutdown(): void {
    this.audioSys.destroy();
    this.particlesSys.destroy();
    this.dashSys.reset();
    this.bulletSys.destroy();
    this.bossAtkSys.destroy();
  }
}
