# ⚙️ SYSTEMS — Документация систем Spirit-Beat

## Оглавление

1. [InputHandler](#inputhandler) — обработка ввода
2. [BulletSystem](#bulletsystem) — управление снарядами
3. [WeaponSystem](#weaponsystem) — паттерны стрельбы
4. [EnemySystem](#enemysystem) — враги и спавн
5. [BossAttackSystem](#bossattacksystem) — атаки босса
6. [DashSystem](#dashsystem) — ритмичные рывки
7. [ParticleSystem](#particlesystem) — эффекты
8. [UISystem](#uisystem) — интерфейс
9. [AudioSystem](#audiosystem) — синтез звука
10. [PickupSystem](#pickupsystem) — подбираемые
11. [TextPopupSystem](#textpopupsystem) — всплывающий текст
12. [AssetManager](#assetmanager) — кеш текстур

---

## InputHandler

**Файл**: `src/systems/InputHandler.ts`

### Назначение

Абстрактный слой для обработки клавиатурного ввода. Преобразует сырые нажатия клавиш в структурированный объект `InputState`.

### API

```typescript
class InputHandler {
  constructor(scene: Phaser.Scene);

  getState(speed: number): InputState;
  clearJustDown(): void;
}

interface InputState {
  vx: number; // Скорость по X (-200 до 200)
  vy: number; // Скорость по Y (-200 до 200)
  dash: boolean; // Нажат ли Space в этом фрейме
}
```

### Особенности

**Нормализация диагонали**

```typescript
if (vx !== 0 && vy !== 0) {
  vx *= 0.707; // 1/√2 для диагонального движения
  vy *= 0.707;
}
```

Без этого персонаж двигается быстрее по диагонали!

**JustDown (Single-frame press)**

```typescript
dash: Phaser.Input.Keyboard.JustDown(this.keySpace);
// Возвращает true ТОЛЬКО один фрейм после нажатия
```

### Использование

```typescript
const inputHandler = new InputHandler(scene);

// В update() цикле
const input = inputHandler.getState(PLAYER.speed);
player.vx = input.vx;
player.vy = input.vy;

if (input.dash) {
  dashSystem.executeDash(player);
}
```

---

## BulletSystem

**Файл**: `src/systems/BulletSystem.ts`

### Назначение

Управляет жизненным циклом всех снарядов: создание, движение, удаление. Использует **Phaser Physics Group** для оптимизации.

### API

```typescript
class BulletSystem {
  constructor(scene: Phaser.Scene);

  fire(
    x: number,
    y: number,
    angle: number,
    config: BulletConfig,
    textureKey?: string,
  ): void;

  cleanup(bounds?: BoundingBox): void;
  getGroup(): Phaser.Physics.Arcade.Group;
  destroyAll(): void;
  destroy(): void;
}

interface BulletConfig {
  radius: number; // Размер в пикселях
  color: number; // 0xRRGGBB
  speed: number; // px/sec
  damage: number; // Урон за попадание
}
```

### Создание пули

```typescript
bulletSystem.fire(300, 300, Math.PI * 0.25, {
  radius: 4,
  color: 0xff0066,
  speed: 300,
  damage: 15,
});
```

**Что происходит**:

1. Создается новый Sprite в (300, 300)
2. Физикс уходит на угле π/4 со скоростью 300
3. Спрайту назначается урон в `.data`

### Cleanup

```typescript
bulletSystem.cleanup({
  left: -20,
  right: 820,
  top: -20,
  bottom: 620,
});
// Удаляет пули за границами ±20px от экрана
```

### Пример интеграции

```typescript
// В GameScene
this.bulletSystem = new BulletSystem(this);

this.physics.overlap(
  this.bulletSystem.getGroup(),
  this.enemies,
  (bullet, enemy) => {
    const damage = bullet.getData("dmg");
    enemy.takeDamage(damage);
    bullet.destroy();
  },
);
```

---

## WeaponSystem

**Файл**: `src/systems/WeaponSystem.ts`

### Назначение

Реализует разные паттерны стрельбы в зависимости от уровня оружия. Использует `BulletSystem` как "артиллерию".

### API

```typescript
class WeaponSystem {
  constructor(
    bulletSystem: BulletSystem,
    weaponLevel: number,
    textureKey?: string,
    isBoss?: boolean,
  );

  fireAtTarget(x: number, y: number, targetX: number, targetY: number): void;
  fireInDirection(x: number, y: number, angle: number): void;
}
```

### Уровни оружия

| Уровень  | Паттерн                            | Урон       |
| -------- | ---------------------------------- | ---------- |
| 1        | Только KICK                        | 15         |
| 2        | KICK + HI-HAT (±0.3 рад)           | 15+8=23    |
| 3        | KICK + HI-HAT + SYNTH (±0.3 рад)   | 15+8+12=35 |
| **Boss** | Пониженные урон, но 1.5x выстрелов | 6+6+8=20   |

### Конфиги пуль

```typescript
const KICK_CONFIG: BulletConfig = {
  radius: 4,
  color: COLORS.bullet, // 0xff0066
  speed: 300,
  damage: 15,
};

const HIHAT_CONFIG: BulletConfig = {
  radius: 2,
  color: COLORS.hihat, // 0xffcc00
  speed: 400,
  damage: 8,
};

const SYNTH_CONFIG: BulletConfig = {
  radius: 5,
  color: COLORS.synth, // 0xaa44ff
  speed: 250,
  damage: 12,
};
```

### Использование

```typescript
const weaponSystem = new WeaponSystem(bulletSystem, 2);

// Стрелять в сторону мышки
weaponSystem.fireAtTarget(player.x, player.y, input.mouseX, input.mouseY);

// Стрелять в конкретном направлении
weaponSystem.fireInDirection(player.x, player.y, Math.PI * 0.5);
```

---

## EnemySystem

**Файл**: `src/systems/EnemySystem.ts`

### Назначение

Управляет спавном враги, их поведением и удалением. Враги преследуют игрока и наносят урон.

### API

```typescript
class EnemySystem {
  constructor(scene: Phaser.Scene, bulletSystem: BulletSystem);

  spawnWave(count: number, position?: Phaser.Math.Vector2): void;
  update(playerPos: Phaser.Math.Vector2): void;
  cleanup(): void;
  getGroup(): Phaser.Physics.Arcade.Group;
}
```

### Поведение врага

1. **Движение**: Враг преследует игрока со скоростью 25 px/s
2. **Ghost фаза**: На четные beats враг полупрозрачный (alpha=0.35) и не наносит урона
3. **Pulse фаза**: На нечетные beats враг твердый (alpha=1.0) и может ударить
4. **Спавн**: Враги появляются за краями экрана

### Пример спавна

```typescript
// Спавнить 5 врагов
enemySystem.spawnWave(5);

// Спавнить в конкретной позиции
enemySystem.spawnWave(3, new Phaser.Math.Vector2(400, 300));
```

### Ghost vs Pulse

```typescript
// В update()
const beatIndex = Math.floor(gameTime / BEAT_MS);
const isGhost = beatIndex % 2 === 0;

if (isGhost) {
  enemy.setAlpha(ENEMY.ghostAlpha); // 0.35 — безопасно
  enemy.setTint(ENEMY.color);
} else {
  enemy.setAlpha(1.0); // Твердый — опасно!
  enemy.setTint(COLORS.beatFlash);
}
```

### Урон игроку

```typescript
this.physics.overlap(
  this.player,
  this.enemySystem.getGroup(),
  (player, enemy) => {
    if (!isGhostPhase()) {
      player.takeDamage(10);
    }
  },
);
```

---

## BossAttackSystem

**Файл**: `src/systems/BossAttackSystem.ts`

### Назначение

Генерирует сложные паттерны атак босса. Использует разные стратегии в зависимости от фазы здоровья.

### API

```typescript
class BossAttackSystem {
  constructor(scene: Phaser.Scene);

  attackSpread(bossX: number, bossY: number, phase: number): void;
  attackRain(bossX: number, bossY: number, phase: number): void;
  attackSpiral(bossX: number, bossY: number): void;
  cleanup(): void;
  getGroup(): Phaser.Physics.Arcade.Group;
}
```

### Паттерны атак

**Spread (Веер)**

```
        ↗ ↑ ↖
        → ● ←
        ↙ ↓ ↘
```

- 8 пуль + 3 на каждой фазе (макс 17)
- Равномерно разбросаны по кругу

**Rain (Дождь)**

```
★ ★ ★ ★ ★ ★
  ↓ ↓ ↓ ↓
```

- Случайные позиции по X
- Падают вниз с малым разбросом
- Каждая пуля живет 3 сек

**Spiral (Спираль)**

```
      ↗
    ↗ ↑ ↖ ↖
  ↗           ↘
→ ●           ←
  ↘           ↗
    ↙ ↓ ↙ ↖
      ↘
```

- 20 пуль, выпускаемых с задержкой 80ms
- Угол увеличивается на 0.4 рада каждый выстрел

### Использование в BossScene

```typescript
this.bossAttackSystem = new BossAttackSystem(this);

// Выбираем паттерн в зависимости от фазы
const bossPhase = Math.floor((1 - boss.hp / boss.maxHp) * 3);

switch (bossPhase) {
  case 0:
    this.bossAttackSystem.attackSpread(boss.x, boss.y, 0);
    break;
  case 1:
    this.bossAttackSystem.attackRain(boss.x, boss.y, 1);
    break;
  case 2:
    this.bossAttackSystem.attackSpiral(boss.x, boss.y);
    break;
}
```

---

## DashSystem

**Файл**: `src/systems/DashSystem.ts`

### Назначение

Управляет ритмичными рывками (дашами). Проверяет синхронизацию с музыкальным битом для бонус эффектов.

### API

```typescript
class DashSystem {
  constructor(scene: Phaser.Scene, beatMs: number);

  executeDash(player: Player, vx: number, vy: number): void;
  evaluatePulse(): boolean;
  isInCooldown(): boolean;
}
```

### Perfect vs Miss

**Perfect Dash** (в такт, ±50ms)

- Длиннее (180ms)
- Неуязвимость (invulnerable frame)
- Визуальный "slash" эффект
- Попадание по врагам урона нет

**Miss Dash** (не в такт)

- Короче (120ms)
- Без неуязвимости
- Больше риска получить урон

### Логика синхронизации

```typescript
const beatMs = 428; // 140 BPM
const timeSinceBeat = gameTime % beatMs;
const perfectWindow = 50; // ±50ms

const isPerfect =
  timeSinceBeat < perfectWindow || timeSinceBeat > beatMs - perfectWindow;

if (isPerfect) {
  executeDashEffects(180); // Длинный даш
  player.setInvulnerable();
} else {
  executeDashEffects(120); // Короткий даш
}
```

### Визуальный эффект

```typescript
private createDashSlash(vx: number, vy: number): void {
  // Создаем "slash" линию в направлении даша
  const graphics = this.scene.add.graphics();
  graphics.lineStyle(2, 0x00ffcc, 1);
  graphics.lineBetween(
    player.x,
    player.y,
    player.x + vx * 0.1,
    player.y + vy * 0.1
  );

  // Убираем через 100ms
  this.scene.time.delayedCall(100, () => graphics.destroy());
}
```

---

## ParticleSystem

**Файл**: `src/systems/ParticleSystem.ts`

### Назначение

Создает визуальные эффекты частиц (взрывы, искры, попадания).

### API

```typescript
class ParticleSystem {
  constructor(scene: Phaser.Scene);

  createExplosion(x: number, y: number, count?: number): void;
  createHit(x: number, y: number, color: number): void;
  createDashTrail(
    startX: number,
    startY: number,
    endX: number,
    endY: number,
  ): void;
}
```

### Примеры

**Взрыв при убийстве врага**

```typescript
particleSystem.createExplosion(enemy.x, enemy.y, 10);
// Создает 10 частиц, разлетающихся во все стороны
```

**Эффект попадания**

```typescript
particleSystem.createHit(hitX, hitY, COLORS.enemy);
// Маленькие частицы в цвете врага
```

**Шлейф даша**

```typescript
particleSystem.createDashTrail(oldX, oldY, newX, newY);
// Линия частиц от старой позиции к новой
```

---

## UISystem

**Файл**: `src/systems/UISystem.ts`

### Назначение

Отрисовывает и обновляет интерфейс: HP бар, score, комбо, оружие.

### API

```typescript
class UISystem {
  constructor(scene: Phaser.Scene);

  update(playerHp: number, score: number, combo: number): void;
  setWeaponLevel(level: number): void;
  showComboBreak(): void;
}
```

### Элементы UI

```
┌─────────────────────────────────────┐
│ ❤️  HP: [████████░░] 80/100          │
│ 🎵 Combo: 15x                       │
│ 🎯 Score: 1250                      │
│ 🎸 Weapon: KICK+HIHAT               │
└─────────────────────────────────────┘
```

### Обновление в цикле

```typescript
// В GameScene.update()
this.uiSystem.update(this.player.health, this.score, this.combo);

// При изменении оружия
this.uiSystem.setWeaponLevel(newLevel);
```

---

## AudioSystem

**Файл**: `src/systems/AudioSystem.ts`

### Назначение

Синтезирует звук в реальном времени с помощью WebAudio API.

### API

```typescript
class AudioSystem {
  constructor();

  resume(): void;
  playTone(freq: number, vol: number, dur: number, type?: OscillatorType): void;
  destroy(): void;
}
```

### Типы колебаний

```typescript
type OscillatorType = "sine" | "square" | "sawtooth" | "triangle";
```

### Примеры

**Бит (Low Frequency)**

```typescript
audioSystem.playTone(
  150, // Hz (низкий звук)
  0.1, // Громкость 0-1
  0.15, // Длительность в секундах
);
```

**Звук дэша**

```typescript
audioSystem.playTone(800, 0.1, 0.12, "square"); // Пищащий звук
```

**Звук урона**

```typescript
audioSystem.playTone(100, 0.2, 0.3, "sine"); // Низкий гул
```

### Resume (важно!)

```typescript
// В первой сцене, после ввода пользователя
input.on("pointerdown", () => {
  audioSystem.resume();
});
```

**Почему?** Браузеры требуют пользовательского взаимодействия для воспроизведения звука.

---

## PickupSystem

**Файл**: `src/systems/PickupSystem.ts`

### Назначение

Управляет подбираемыми предметами (зелье здоровья, бонусы опыта).

### API

```typescript
class PickupSystem {
  constructor(scene: Phaser.Scene);

  spawnHealth(x: number, y: number, amount?: number): void;
  spawnExperience(x: number, y: number, amount?: number): void;
  getGroup(): Phaser.Physics.Arcade.Group;
  cleanup(): void;
}
```

### Типы предметов

| Тип        | Спрайт | Эффект  |
| ---------- | ------ | ------- |
| Health     | 🔷     | +50 HP  |
| Experience | ✨     | +100 XP |

### Использование

```typescript
// Спавнить здоровье при убийстве врага
enemyDamageService.onEnemyDeath((enemy) => {
  pickupSystem.spawnHealth(enemy.x, enemy.y);
});

// Подбор
this.physics.overlap(this.player, pickupSystem.getGroup(), (player, pickup) => {
  const type = pickup.getData("type");
  if (type === "health") {
    player.heal(50);
  }
});
```

---

## TextPopupSystem

**Файл**: `src/systems/TextPopupSystem.ts`

### Назначение

Показывает всплывающий текст (урон, лечение, системные сообщения).

### API

```typescript
class TextPopupSystem {
  constructor(scene: Phaser.Scene);

  showDamage(x: number, y: number, damage: number): void;
  showHealing(x: number, y: number, amount: number): void;
  showText(x: number, y: number, text: string, color?: number): void;
}
```

### Примеры

**Урон врагу**

```typescript
textPopupSystem.showDamage(enemy.x, enemy.y, 15);
// Показывает "-15" красным, движется вверх за 1 сек
```

**Исцеление**

```typescript
textPopupSystem.showHealing(player.x, player.y, 50);
// Показывает "+50" зеленым
```

**Системное сообщение**

```typescript
textPopupSystem.showText(400, 300, "PERFECT!", COLORS.beatFlash);
// Показывает любой текст
```

---

## AssetManager

**Файл**: `src/systems/AssetManager.ts`

### Назначение

Кеширует текстуры в localStorage для ускорения загрузки.싱глтон для глобального доступа.

### API

```typescript
export const globalAssetManager = new AssetManager();

class AssetManager {
  static getInstance(): AssetManager;

  setAsset(key: string, base64: string): void;
  getAsset(key: string): string | null;
  getAll(): { [key: string]: string };
  clearAll(): void;
}
```

### Использование

**Сохранение загруженной текстуры**

```typescript
const canvas = document.createElement("canvas");
// ... рисуем на canvas ...
const base64 = canvas.toDataURL("image/png");

globalAssetManager.setAsset("player", base64);
```

**Загрузка из кеша**

```typescript
// В BootScene
function registerStoredTextures(scene: Phaser.Scene): void {
  const assets = globalAssetManager.getAll();

  if (assets.player) {
    scene.textures.addBase64("player", assets.player);
  }
}
```

### localStorage Лимиты

- Обычно 5-10MB на оригин
- Блокирует мужской рендер (синхронно!)
- Не используйте для больших текстур

---

## 🔗 Интеграция в GameScene

Полный пример инициализации всех систем:

```typescript
export class GameScene extends Phaser.Scene {
  private inputHandler!: InputHandler;
  private bulletSystem!: BulletSystem;
  private weaponSystem!: WeaponSystem;
  private enemySystem!: EnemySystem;
  private dashSystem!: DashSystem;
  private particleSystem!: ParticleSystem;
  private uiSystem!: UISystem;
  private audioSystem!: AudioSystem;
  private pickupSystem!: PickupSystem;
  private textPopupSystem!: TextPopupSystem;

  create() {
    // Инициализация в правильном порядке!
    this.bulletSystem = new BulletSystem(this);
    this.weaponSystem = new WeaponSystem(this.bulletSystem, 1);
    this.inputHandler = new InputHandler(this);
    this.enemySystem = new EnemySystem(this, this.bulletSystem);
    this.dashSystem = new DashSystem(this, BEAT_MS);
    this.particleSystem = new ParticleSystem(this);
    this.uiSystem = new UISystem(this);
    this.audioSystem = new AudioSystem();
    this.pickupSystem = new PickupSystem(this);
    this.textPopupSystem = new TextPopupSystem(this);

    // Настройка столкновений
    this.setupCollisions();
  }

  update(time: number, delta: number) {
    // Каждый фрейм
    const input = this.inputHandler.getState(PLAYER.speed);
    this.player.update(input);

    this.weaponSystem.fireAtTarget(/* ... */);
    this.enemySystem.update(this.player.position);
    this.bulletSystem.cleanup();
    this.uiSystem.update(/* ... */);
  }

  shutdown() {
    this.audioSystem.destroy();
  }
}
```

---

## 📚 Дальнейшее чтение

- [ARCHITECTURE.md](ARCHITECTURE.md) — Общая архитектура
- [DESIGN_DOC.md](DESIGN_DOC.md) — Геймплей
