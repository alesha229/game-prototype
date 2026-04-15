// ============================================
// GAME SCENE — main gameplay
// ============================================

import Phaser from "phaser";
import {
  BPM,
  BEAT_MS,
  GAME_WIDTH,
  GAME_HEIGHT,
  COLORS,
  PLAYER,
  AUDIO,
} from "../config";
import { AudioSystem } from "../systems/AudioSystem";
import { ParticleSystem } from "../systems/ParticleSystem";
import { TextPopupSystem } from "../systems/TextPopupSystem";
import { UISystem } from "../systems/UISystem";
import { DashSystem } from "../systems/DashSystem";
import { InputHandler } from "../systems/InputHandler";
import { BulletSystem } from "../systems/BulletSystem";
import { EnemySystem } from "../systems/EnemySystem";
import { PickupSystem } from "../systems/PickupSystem";
import { WeaponSystem } from "../systems/WeaponSystem";

export class GameScene extends Phaser.Scene {
  private audioSys!: AudioSystem;
  private particlesSys!: ParticleSystem;
  private textPopupSys!: TextPopupSystem;
  private uiSys!: UISystem;
  private dashSys!: DashSystem;
  private inputCtrl!: InputHandler;
  private bulletSys!: BulletSystem;
  private enemySys!: EnemySystem;
  private pickupSys!: PickupSystem;
  private weaponSys!: WeaponSystem;

  private playerSprite!: Phaser.Physics.Arcade.Sprite;
  private playerGlow!: Phaser.GameObjects.Arc;

  private score = 0;
  private combo = 0;
  private maxCombo = 0;
  private hp: number = PLAYER.startHp;
  private weaponLevel = 1;
  private beatCount = 0;
  private lastBeat = 0;
  private fireTimer = 0;

  private beatFlash!: Phaser.GameObjects.Rectangle;

  constructor() {
    super({ key: "Game" });
  }

  create(): void {
    this.resetState();
    this.initSystems();
    this.createPlayer();
    this.createBeatFlash();
    this.setupCollisions();
    this.setupSpawners();
    this.setupBeatTimer();

    this.inputCtrl.onKeyDown(() => this.audioSys.resume(), this);
    this.inputCtrl.onPointerDown(() => this.audioSys.resume(), this);
  }

  private resetState(): void {
    this.score = 0;
    this.combo = 0;
    this.maxCombo = 0;
    this.hp = PLAYER.startHp;
    this.weaponLevel = 1;
    this.beatCount = 0;
    this.lastBeat = 0;
    this.fireTimer = 0;
  }

  private initSystems(): void {
    this.audioSys = new AudioSystem();
    this.particlesSys = new ParticleSystem(this);
    this.textPopupSys = new TextPopupSystem(this);
    this.dashSys = new DashSystem(this, PLAYER.dashDuration, 20);
    this.inputCtrl = new InputHandler(this);
    this.bulletSys = new BulletSystem(this);
    this.enemySys = new EnemySystem(this);
    this.pickupSys = new PickupSystem(this);
    this.weaponSys = new WeaponSystem(
      this.bulletSys,
      this.weaponLevel,
      this.textures.exists("bullet") ? "bullet" : undefined,
    );

    this.uiSys = new UISystem(this, BPM);
  }

  private createPlayer(): void {
    const texKey = this.textures.exists("player") ? "player" : "";
    this.playerSprite = this.physics.add.sprite(GAME_WIDTH / 2, 500, texKey);

    if (!this.textures.exists("player")) {
      this.playerSprite.setDisplaySize(PLAYER.size, PLAYER.size);
      this.playerSprite.setTint(COLORS.player);
    }

    this.playerSprite.setDepth(10);
    const body = this.playerSprite.body as Phaser.Physics.Arcade.Body;
    body.setCollideWorldBounds(true);

    this.playerGlow = this.add
      .circle(
        GAME_WIDTH / 2,
        500,
        PLAYER.glowRadius,
        COLORS.player,
        PLAYER.glowAlpha,
      )
      .setDepth(5);
  }

  private createBeatFlash(): void {
    this.beatFlash = this.add
      .rectangle(0, 0, GAME_WIDTH, GAME_HEIGHT, COLORS.beatFlash, 0)
      .setOrigin(0)
      .setDepth(1);
  }

  private setupCollisions(): void {
    this.physics.add.overlap(
      this.bulletSys.getGroup(),
      this.enemySys.getGroup(),
      this
        .onBulletHitEnemy as Phaser.Types.Physics.Arcade.ArcadePhysicsCallback,
      undefined,
      this,
    );

    this.physics.add.overlap(
      this.playerSprite,
      this.enemySys.getGroup(),
      this
        .onPlayerHitEnemy as Phaser.Types.Physics.Arcade.ArcadePhysicsCallback,
      undefined,
      this,
    );

    this.physics.add.overlap(
      this.playerSprite,
      this.pickupSys.getGroup(),
      this.onPickup as Phaser.Types.Physics.Arcade.ArcadePhysicsCallback,
      undefined,
      this,
    );
  }

  private setupSpawners(): void {
    this.time.addEvent({
      delay: 2000,
      callback: () =>
        this.enemySys.spawn(
          this.textures.exists("enemy") ? "enemy" : undefined,
        ),
      loop: true,
    });

    this.time.addEvent({
      delay: 4000,
      callback: () =>
        this.pickupSys.spawnDropping(
          Phaser.Math.Between(50, GAME_WIDTH - 50),
          this.textures.exists("pickup") ? "pickup" : undefined,
        ),
      loop: true,
    });
  }

  private setupBeatTimer(): void {
    this.beatCount = 0;
    this.time.addEvent({
      delay: BEAT_MS,
      callback: () => this.onBeat(),
      loop: true,
    });

    // Boss transition after 30s
    this.time.delayedCall(30000, () => this.startBoss());
  }

  // === BEAT ===
  private onBeat(): void {
    this.lastBeat = this.time.now;
    this.beatCount++;

    // Flash
    this.beatFlash.setAlpha(0.08);
    this.tweens.add({ targets: this.beatFlash, alpha: 0, duration: 120 });

    // Pulse enemies
    this.enemySys.pulseOnBeat();

    // Sound
    this.audioSys.playTone(
      AUDIO.beatFreq,
      AUDIO.beatVol,
      AUDIO.beatDur,
      "sine",
    );
  }

  // === UPDATE ===
  update(time: number, delta: number): void {
    // Input
    const inputState = this.inputCtrl.getState(PLAYER.speed);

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

    // Apply velocity
    const body = this.playerSprite.body as Phaser.Physics.Arcade.Body;
    const multiplier = this.dashSys.getDashMultiplier();
    body.setVelocity(inputState.vx * multiplier, inputState.vy * multiplier);

    // Update glow
    this.playerGlow.setPosition(this.playerSprite.x, this.playerSprite.y);

    // Dash trail
    if (this.dashSys.isDashing && time % 40 < 20) {
      const t = this.add
        .circle(this.playerSprite.x, this.playerSprite.y, 4, COLORS.player, 0.4)
        .setDepth(5);
      this.tweens.add({
        targets: t,
        alpha: 0,
        scale: 0,
        duration: 300,
        onComplete: () => t.destroy(),
      });
    }

    // Auto-fire on beat
    this.fireTimer -= delta;
    if (this.fireTimer <= 0) {
      this.fire();
      this.fireTimer = BEAT_MS;
    }

    // Update enemies
    this.enemySys.update(this.playerSprite);

    // Update pickups
    this.pickupSys.update(delta);

    // Cleanup bullets
    this.bulletSys.cleanup();

    // UI
    this.uiSys.update(this.score, this.combo, this.hp, this.weaponLevel);
  }

  // === FIRE ===
  private fire(): void {
    const px = this.playerSprite.x;
    const py = this.playerSprite.y;

    // Aim at nearest enemy
    let targetX = px;
    let targetY = py - 100;
    let minDist = 400;

    this.enemySys
      .getGroup()
      .getChildren()
      .forEach((e) => {
        const enemy = e as Phaser.Physics.Arcade.Sprite;
        const dist = Phaser.Math.Distance.Between(px, py, enemy.x, enemy.y);
        if (dist < minDist) {
          minDist = dist;
          targetX = enemy.x;
          targetY = enemy.y;
        }
      });

    this.weaponSys.fireAtTarget(px, py, targetX, targetY);
    this.audioSys.playTone(
      AUDIO.fireFreq,
      AUDIO.fireVol,
      AUDIO.fireDur,
      "square",
    );
  }

  // === COLLISIONS ===
  private onBulletHitEnemy(
    _obj1: Phaser.Types.Physics.Arcade.GameObjectWithBody,
    enemy: Phaser.Types.Physics.Arcade.GameObjectWithBody,
  ): void {
    const bulletObj = _obj1 as Phaser.Physics.Arcade.Sprite;
    const enemyObj = enemy as Phaser.Physics.Arcade.Sprite;

    if (!enemyObj.active) return;

    let hp =
      (enemyObj.getData("hp") as number) - (bulletObj.getData("dmg") as number);
    enemyObj.setData("hp", hp);

    this.particlesSys.emit(bulletObj.x, bulletObj.y, COLORS.bullet, 4);
    bulletObj.destroy();

    if (hp <= 0) {
      this.onEnemyKilled(enemyObj);
    }
  }

  private onEnemyKilled(enemy: Phaser.Physics.Arcade.Sprite): void {
    this.score += 100 * (1 + this.combo * 0.1);
    this.combo++;
    this.maxCombo = Math.max(this.maxCombo, this.combo);

    this.particlesSys.emit(enemy.x, enemy.y, COLORS.boss, 12);
    this.cameras.main.shake(80, 0.003);

    // Drop pickup
    this.pickupSys.spawn(
      enemy.x,
      enemy.y,
      this.textures.exists("pickup") ? "pickup" : undefined,
    );

    // Weapon upgrade every 20 combo
    if (this.combo % 20 === 0 && this.weaponLevel < 3) {
      this.weaponLevel++;
      this.weaponSys = new WeaponSystem(
        this.bulletSys,
        this.weaponLevel,
        this.textures.exists("bullet") ? "bullet" : undefined,
      );
      this.textPopupSys.show(
        "🎵 WEAPON UPGRADE!",
        COLORS.hihat,
        GAME_WIDTH / 2,
        250,
      );
    }

    enemy.destroy();
  }

  private onPlayerHitEnemy(
    _player: Phaser.Types.Physics.Arcade.GameObjectWithBody,
    enemy: Phaser.Types.Physics.Arcade.GameObjectWithBody,
  ): void {
    const enemyObj = enemy as Phaser.Physics.Arcade.Sprite;
    if (this.dashSys.isInvincible()) return;
    if (enemyObj.getData("danger")) {
      this.takeDamage(12);
      this.combo = 0;
    }
  }

  private onPickup(
    _player: Phaser.Types.Physics.Arcade.GameObjectWithBody,
    pickup: Phaser.Types.Physics.Arcade.GameObjectWithBody,
  ): void {
    const pickupObj = pickup as Phaser.Physics.Arcade.Sprite;
    this.hp = Math.min(
      PLAYER.startHp,
      this.hp + this.pickupSys.getHealAmount(),
    );
    this.particlesSys.emit(pickupObj.x, pickupObj.y, COLORS.pickup, 6);
    pickupObj.destroy();
  }

  private takeDamage(amount: number): void {
    this.hp -= amount;
    this.cameras.main.shake(150, 0.006);
    this.cameras.main.flash(80, 255, 0, 0, false);
    this.audioSys.playTone(
      AUDIO.damageFreq,
      AUDIO.damageVol,
      AUDIO.damageDur,
      "sawtooth",
    );
    if (this.hp <= 0) this.gameOver();
  }

  // === BOSS TRANSITION ===
  private startBoss(): void {
    this.cameras.main.fadeOut(600, 0, 0, 0);
    this.time.delayedCall(600, () => {
      this.scene.start("Boss", {
        score: this.score,
        combo: this.combo,
        maxCombo: this.maxCombo,
        hp: this.hp,
        weapon: this.weaponLevel,
      });
    });
  }

  // === GAME OVER ===
  private gameOver(): void {
    this.physics.pause();
    this.cameras.main.fadeOut(800, 0, 0, 0);
    this.time.delayedCall(800, () => this.showEnd(false));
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
      .text(GAME_WIDTH / 2, GAME_HEIGHT * 0.62, won ? "MENU" : "RETRY", {
        fontFamily: "Courier New",
        fontSize: "22px",
        color: "#fff",
        backgroundColor: "#ff006688",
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
    this.enemySys.destroy();
    this.pickupSys.destroy();
  }
}
