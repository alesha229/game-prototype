# 📚 TYPES & API — Справочник типов и интерфейсов

## Оглавление

1. [Основные типы](#основные-типы)
2. [Entity типы](#entity-типы)
3. [System типы](#system-типы)
4. [Input типы](#input-типы)
5. [Config типы](#config-типы)

---

## 📋 Основные типы

### IEntity

```typescript
export interface IEntity {
  id: string; // Уникальный ID (UUID или "player", "enemy_1")
  health: number; // Текущее HP
  maxHealth: number; // Максимальное HP
  attackPower: number; // Базовый урон атаки
  position: {
    x: number; // X позиция в px
    y: number; // Y позиция в px
  };
}
```

**Примеры**:

```typescript
// Игрок
const player: IEntity = {
  id: "player",
  health: 80,
  maxHealth: 100,
  attackPower: 25,
  position: { x: 400, y: 300 },
};

// Враг
const enemy: IEntity = {
  id: "enemy_1",
  health: 20,
  maxHealth: 30,
  attackPower: 10,
  position: { x: 100, y: 200 },
};
```

---

### IGameConfig

```typescript
export interface IGameConfig {
  tileSize: number; // Размер тайла в px (для будущего)
  gravity: number; // Гравитация на сцене
  levelName: string; // Название уровня ("GameScene", "BossScene")
}
```

**Пример**:

```typescript
const gameConfig: IGameConfig = {
  tileSize: 32,
  gravity: 0, // Нет гравитации в 2D сверху
  levelName: "GameScene",
};
```

---

## 🎯 Entity типы

### BulletConfig

```typescript
export interface BulletConfig {
  radius: number; // Размер пули в px
  color: number; // Цвет в hex: 0xRRGGBB
  speed: number; // Скорость в px/s
  damage: number; // Урон при попадании
}
```

**Примеры**:

```typescript
// Мощный выстрел (KICK)
const kickBullet: BulletConfig = {
  radius: 4,
  color: 0xff0066, // Pink
  speed: 300,
  damage: 15,
};

// Быстрый выстрел (HI-HAT)
const hihatBullet: BulletConfig = {
  radius: 2,
  color: 0xffcc00, // Gold
  speed: 400,
  damage: 8,
};

// Мелодичный выстрел (SYNTH)
const synthBullet: BulletConfig = {
  radius: 5,
  color: 0xaa44ff, // Purple
  speed: 250,
  damage: 12,
};
```

---

### PlayerStats

```typescript
export interface PlayerStats {
  maxHealth: number;
  currentHealth: number;
  score: number;
  combo: number;
  weaponLevel: number; // 0, 1, 2, 3
  isPerfectDashing: boolean;
  isInvulnerable: boolean;
}
```

---

### EnemySpawnConfig

```typescript
export interface EnemySpawnConfig {
  type: "spirit" | "phantom" | "shade"; // Тип врага
  count: number; // Количество
  waveNumber: number; // Номер волны
  difficulty: number; // 0.5 - 3.0x множитель
}
```

---

### BossPhaseConfig

```typescript
export interface BossPhaseConfig {
  phaseNumber: number; // 0, 1, 2
  healthThreshold: number; // % от maxHealth
  attackPattern: "spread" | "rain" | "spiral";
  spawnInterval: number; // ms между атаками
  enemyAssistCount: number; // Враги помощники
}
```

---

## 🎮 System типы

### InputState

```typescript
export interface InputState {
  vx: number; // Velocity X (-200 до 200 px/s)
  vy: number; // Velocity Y (-200 до 200 px/s)
  dash: boolean; // Space нажат в этом фрейме?
}
```

**Что возвращает InputHandler**:

```typescript
// WASD не нажаты
{ vx: 0, vy: 0, dash: false }

// Движение вправо
{ vx: 200, vy: 0, dash: false }

// Движение вверх-вправо (нормализовано за 0.707)
{ vx: 141, vy: -141, dash: false }

// Рывок!
{ vx: 0, vy: 0, dash: true }
```

---

### DashEvent

```typescript
export interface DashEvent {
  player: Phaser.Physics.Arcade.Sprite;
  isPerfect: boolean; // true если в такт (±50ms)
  duration: number; // 180ms (perfect) или 120ms (miss)
  startX: number;
  startY: number;
  endX: number;
  endY: number;
}
```

---

### CollisionResult

```typescript
export interface CollisionResult {
  type: "player-enemy" | "bullet-enemy" | "player-pickup";
  damage: number;
  attacker: IEntity;
  defender: IEntity;
  position: { x: number; y: number };
  timestamp: number;
}
```

---

## ⌨️ Input типы

### KeyboardState

```typescript
type KeyboardState = {
  [key in "W" | "A" | "S" | "D" | "SPACE"]: Phaser.Input.Keyboard.Key;
};
```

**Использование**:

```typescript
const keys = scene.input.keyboard?.addKeys("W,A,S,D,SPACE");

// Проверить нажата ли
if (keys["W"].isDown) {
  console.log("W нажата");
}

// Проверить только что нажата (один фрейм)
if (Phaser.Input.Keyboard.JustDown(keys["SPACE"])) {
  console.log("Space только что нажата!");
}
```

---

### MouseInput

```typescript
export interface MouseInput {
  x: number; // Позиция мышки X
  y: number; // Позиция мышки Y
  isPressed: boolean; // Зажата ли кнопка
}
```

---

## ⚙️ Config типы

### AudioConfig

```typescript
export interface AudioConfig {
  beatFreq: number; // Герцы (150)
  beatVol: number; // Громкость 0-1 (0.1)
  beatDur: number; // Длительность в сек (0.15)
  dashFreq: number; // 800
  fireFreq: number; // 440
}
```

---

### BoundingBox

```typescript
export interface BoundingBox {
  left: number;
  right: number;
  top: number;
  bottom: number;
}
```

**Пример**:

```typescript
const screenBounds: BoundingBox = {
  left: 0,
  right: 800,
  top: 0,
  bottom: 600,
};

// Проверить если спрайт за границей
if (sprite.x < screenBounds.left) {
  sprite.destroy();
}
```

---

### ParticleEmitterConfig

```typescript
export interface ParticleEmitterConfig {
  x: number; // Позиция X
  y: number; // Позиция Y
  speed: number; // Скорость частиц
  lifespan: number; // Время жизни в ms
  quantity: number; // Количество частиц
  emitZone?: Phaser.Geom.Rectangle; // Зона эмиссии
}
```

---

## 🔄 GameState типы

### GameStateType

```typescript
export type GameState =
  | "LOADING" // Загрузка ассетов
  | "INITIALIZING" // Инициализация сцены
  | "PLAYING" // Основной геймплей
  | "PAUSED" // Пауза
  | "GAME_OVER"; // Конец игры

// Использование
const currentState: GameState = "PLAYING";
if (currentState === "PLAYING") {
  update();
}
```

---

### LevelPhase

```typescript
export type LevelPhase =
  | "astral_stream" // Фаза 1: Выживание с врагами
  | "killbox"; // Фаза 2: Босс-файт

interface PhaseConfig {
  phase: LevelPhase;
  enemyWavesGenerated: number;
  timeElapsed: number;
  bossHealth: number;
}
```

---

## 📊 Структуры данных

### Wave (Волна врагов)

```typescript
export interface Wave {
  waveNumber: number;
  enemies: Array<{
    type: "spirit" | "phantom" | "shade";
    count: number;
    hp: number;
    speed: number;
  }>;
  difficulty: number; // 1.0x базовая сложность
  reward: number; // очки за волну
}
```

---

### AttackPattern

```typescript
export interface AttackPattern {
  name: string; // "spread", "rain", "spiral"
  bulletCount: number; // Количество пуль
  angleSpread: number; // Сколько разбросаны (в радиан)
  fireRate: number; // Выстрелов в сек
  damage: number;
}

// Примеры
const spread: AttackPattern = {
  name: "spread",
  bulletCount: 8,
  angleSpread: Math.PI * 2, // 360°
  fireRate: 1, // 1 атака в сек
  damage: 10,
};
```

---

## 🎯 Пример использования

```typescript
import type { IEntity, BulletConfig, InputState, GameState } from "./types";

// Перемещение игрока
function movePlayer(entity: IEntity, input: InputState): void {
  entity.position.x += input.vx * 0.016; // 0.016s = 1 фрейм @ 60fps
  entity.position.y += input.vy * 0.016;
}

// Создание пули
function createBullet(config: BulletConfig): void {
  console.log(`Пуля ${config.damage} урона, цвет ${config.color.toString(16)}`);
}

// Проверка состояния
function updateGame(state: GameState): void {
  switch (state) {
    case "PLAYING":
      console.log("Играем!");
      break;
    case "GAME_OVER":
      console.log("Конец игры!");
      break;
  }
}

// Использование
const player: IEntity = {
  /* ... */
};
const input: InputState = {
  /* ... */
};

movePlayer(player, input);
createBullet({
  radius: 4,
  color: 0xff0066,
  speed: 300,
  damage: 15,
});

updateGame("PLAYING");
```

---

## 📖 Constants & Enums

### OscillatorType

```typescript
type OscillatorType = "sine" | "square" | "sawtooth" | "triangle";

// Использование
audioSystem.playTone(440, 0.1, 0.2, "sine"); // Гладкий тон
audioSystem.playTone(440, 0.1, 0.2, "square"); // Пищащий тон
audioSystem.playTone(440, 0.1, 0.2, "sawtooth"); // Грязный тон
```

---

### WeaponLevel

```typescript
type WeaponLevel = 0 | 1 | 2 | 3;

interface WeaponUpgrade {
  level: WeaponLevel;
  name: string;
  damage: number;
  fireRate: number;
}

const upgrades: Record<WeaponLevel, WeaponUpgrade> = {
  0: { level: 0, name: "None", damage: 0, fireRate: 0 },
  1: { level: 1, name: "KICK", damage: 15, fireRate: 1 },
  2: { level: 2, name: "KICK+HIHAT", damage: 23, fireRate: 1.5 },
  3: { level: 3, name: "FULL SYNTH", damage: 35, fireRate: 1 },
};
```

---

### EnemyType

```typescript
type EnemyType = "spirit" | "phantom" | "shade";

interface EnemyTemplate {
  type: EnemyType;
  hp: number;
  speed: number;
  damage: number;
  size: number;
}

const enemies: Record<EnemyType, EnemyTemplate> = {
  spirit: { type: "spirit", hp: 30, speed: 25, damage: 10, size: 16 },
  phantom: { type: "phantom", hp: 20, speed: 40, damage: 8, size: 12 },
  shade: { type: "shade", hp: 60, speed: 15, damage: 15, size: 20 },
};
```

---

## 🔗 Type Guards

```typescript
// Проверить если это враг
function isEnemy(entity: IEntity): entity is IEntity & { type: EnemyType } {
  return entity.id.startsWith("enemy_");
}

// Использование
if (isEnemy(entity)) {
  console.log("Это враг!");
  console.log(entity.type);
}
```

---

## 📝 Полезные функции для типов

### Генерация ID

```typescript
function generateId(prefix: string): string {
  return `${prefix}_${Math.random().toString(36).substr(2, 9)}`;
}

// Использование
const enemyId = generateId("enemy"); // "enemy_a1b2c3d4e"
```

### Type утверждение (Type Assertion)

```typescript
// ❌ Плохо - может крешнуть
const body = sprite.body as any;
body.setVelocity(10, 20);

// ✅ Хорошо - безопасно
const body = sprite.body as Phaser.Physics.Arcade.Body;
body.setVelocity(10, 20);
```

---

## 🎓 Дальнейшее

- [ARCHITECTURE.md](ARCHITECTURE.md) — Как типы используются в системах
- [SYSTEMS.md](SYSTEMS.md) — API каждой системы
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/types.html)
