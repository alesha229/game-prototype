# 🏗️ ARCHITECTURE — Архитектура Spirit-Beat

## Оглавление

1. [Обзор](#обзор)
2. [Паттерны проектирования](#паттерны-проектирования)
3. [Слои приложения](#слои-приложения)
4. [Поток данных](#поток-данных)
5. [Инициализация](#инициализация)
6. [Цикл обновления](#цикл-обновления)

---

## 📋 Обзор

Spirit-Beat построен на **слоистой архитектуре** с четкой разделением ответственности:

```
┌─────────────────────────────────────────────┐
│          PHASER 3 FRAMEWORK                 │
├─────────────────────────────────────────────┤
│  Scenes (BootScene, MenuScene, GameScene)   │ <- Сцены
├─────────────────────────────────────────────┤
│  Systems (Input, Weapon, Enemy, UI, etc)    │ <- Системы
├─────────────────────────────────────────────┤
│  Services (Damage, Audio)                   │ <- Сервисы
├─────────────────────────────────────────────┤
│  Core (GameStateManager, Types)             │ <- Ядро
├─────────────────────────────────────────────┤
│  Config, Utils, Types                       │ <- Конфиги
└─────────────────────────────────────────────┘
```

---

## 🎨 Паттерны проектирования

### 1. **Singleton** — GameStateManager

```typescript
// Единственный экземпляр на всю игру
const stateManager = GameStateManager.getInstance();
stateManager.subscribe((state) => {
  console.log("State changed to:", state);
});
```

**Назначение**: Глобальное управление состоянием без конфликтов.

---

### 2. **Observer** — EventSystem

GameStateManager реализует паттерн Observer для реактивного обновления UI:

```typescript
// Подписка на изменения
const unsubscribe = stateManager.subscribe((newState) => {
  if (newState === "GAME_OVER") {
    showGameOverScreen();
  }
});

// Отписка
unsubscribe();
```

---

### 3. **Factory** — WeaponSystem

WeaponSystem создает разные паттерны стрельбы в зависимости от уровня оружия:

```typescript
private fire(x: number, y: number, angle: number): void {
  // Уровень 1: Только Kick
  this.bulletSystem.fire(x, y, angle, KICK_CONFIG);

  // Уровень 2+: Добавляем Hi-Hat
  if (this.weaponLevel >= 2) {
    this.bulletSystem.fire(x, y, angle + 0.3, HIHAT_CONFIG);
  }

  // Уровень 3+: Добавляем Synth
  if (this.weaponLevel >= 3) {
    this.bulletSystem.fire(x, y, angle - 0.3, SYNTH_CONFIG);
  }
}
```

---

### 4. **State Machine** — GameStateManager

Четко определенные состояния и переходы:

```
LOADING
   ↓
INITIALIZING
   ↓
PLAYING ↔ PAUSED
   ↓
GAME_OVER
```

---

## 📚 Слои приложения

### **Layer 1: Config (Конфигурация)**

Файл: `src/config.ts`

Содержит все численные константы:

- BPM, BEAT_MS
- Размеры: GAME_WIDTH, GAME_HEIGHT
- Цвета: COLORS
- Параметры сущностей: PLAYER, ENEMY, BOSS
- Аудио константы: AUDIO

**Принцип**: Одно место для всех "волшебных чисел"

---

### **Layer 2: Core (Ядро)**

**GameStateManager.ts**

- Глобальный синглтон
- Управление состояниями
- Subscribe/Unsubscribe механизм

**Types.ts**

- Интерфейсы: `IEntity`, `IGameConfig`, `BulletConfig`
- TypeScript типы для всего проекта

---

### **Layer 3: Services (Сервисы)**

**DamageService.ts**

```typescript
export class DamageService {
  static calculateDamage(attackPower: number, defender: IEntity): number {
    // Логика расчета урона
    return attackPower * (1 + defender.armorMultiplier);
  }
}
```

**AudioSystem.ts**

```typescript
// WebAudio синтезатор
audio.playTone(440, 0.1, 0.2); // freq, vol, duration
```

---

### **Layer 4: Systems (Системы)**

Системы — это "контроллеры" для конкретной функциональности:

| Система              | Назначение                                  |
| -------------------- | ------------------------------------------- |
| **InputHandler**     | Читает клавиши, выдает InputState           |
| **BulletSystem**     | Управляет группой снарядов (create/destroy) |
| **WeaponSystem**     | Логика стрельбы (какие пули, как часто)     |
| **EnemySystem**      | Спавн врагов, их движение                   |
| **BossAttackSystem** | Паттерны атак босса                         |
| **DashSystem**       | Логика рывков (cooldown, velocity)          |
| **ParticleSystem**   | Эффекты частиц                              |
| **UISystem**         | Отрисовка HUD                               |
| **AudioSystem**      | WebAudio синтезатор                         |
| **PickupSystem**     | Подбираемые предметы                        |
| **TextPopupSystem**  | Всплывающие числа урона                     |
| **AssetManager**     | Кеш и управление текстурами                 |

---

### **Layer 5: Scenes (Сцены)**

Сцены — это состояния приложения:

**BootScene** → **MenuScene** → **GameScene** ↔ **BossScene**

Каждая сцена:

1. Инициализирует свои системы
2. Настраивает обработчики событий
3. Управляет своим жизненным циклом

---

## 🔄 Поток данных

### Типичный цикл обновления (Update Loop)

```
Frame Time: 1/60s

1. InputHandler.getState()
   → {vx, vy, dash: boolean}

2. Player.update(inputState)
   → Обновляем позицию, проверяем dash

3. DashSystem.evaluatePulse()
   → Проверяем синхронизацию с биттом

4. WeaponSystem.fire()
   → Создаем пули в зависимости от оружия

5. EnemySystem.update()
   → Движение врагов, атаки

6. BulletSystem.cleanup()
   → Удаляем улетевшие пули

7. Physics collisions
   → Phaser обрабатывает столкновения

8. UISystem.render()
   → Обновляем HUD

9. AudioSystem.playBeat()
   → Синтезируем звук в такт
```

---

## 🚀 Инициализация

### 1. Phaser Config (main.ts)

```typescript
const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
  physics: { default: "arcade", arcade: { gravity: { y: 0 } } },
  scene: [AssetLoaderScene, BootScene, MenuScene, GameScene, BossScene],
};

const game = new Phaser.Game(config);
```

### 2. Scene Chain

```
AssetLoaderScene
  ↓ (регистрирует текстуры)
BootScene
  ↓ (создает UI)
MenuScene
  ↓ (ждет ввода)
GameScene
  ↓ (основной геймплей)
BossScene (опционально)
```

### 3. System Initialization (в GameScene)

```typescript
create() {
  this.inputHandler = new InputHandler(this);
  this.bulletSystem = new BulletSystem(this);
  this.weaponSystem = new WeaponSystem(this.bulletSystem, 1);
  this.enemySystem = new EnemySystem(this);
  this.dashSystem = new DashSystem(this, BEAT_MS);
  // ... остальные системы
}
```

---

## 🎬 Цикл обновления

### GameScene.update()

```typescript
update(time: number, delta: number): void {
  // 1. Получаем ввод
  const input = this.inputHandler.getState(this.player.speed);

  // 2. Обновляем позицию
  this.player.x += input.vx * delta * 0.001;
  this.player.y += input.vy * delta * 0.001;

  // 3. Обрабатываем рывок (если нажат Space)
  if (input.dash) {
    this.dashSystem.executeDash(this.player, input.vx, input.vy);
  }

  // 4. Проверяем beat (428ms = 1 beat на 140 BPM)
  if (this.beatTick % (140 / 60) === 0) {
    this.audioSystem.playBeat();
  }

  // 5. Стреляем оружием каждый beat
  if (this.shouldFire) {
    this.weaponSystem.fireAtTarget(
      this.player.x,
      this.player.y,
      mouseX,
      mouseY
    );
    this.shouldFire = false;
  }

  // 6. Апдейтим враги
  this.enemySystem.update(this.player);

  // 7. Удаляем пули вне зоны
  this.bulletSystem.cleanup();

  // 8. Обновляем HUD
  this.uiSystem.update(this.player.health, this.score, this.combo);

  this.beatTick++;
}
```

---

## 🧵 Взаимодействие систем

```
InputHandler ──→ Player ──→ DashSystem
                    ↓
                    └──→ BulletSystem ──→ Enemies (collision)
                    ↓
            WeaponSystem ─→ AudioSystem (hit sound)
                    ↓
            EnemySystem ─→ Player (damage)
                    ↓
            UISystem (show health, combo)
```

---

## 📊 Физическая инженерия

### Phaser Physics

Используется **Arcade Physics** для простых 2D расчетов:

```typescript
const body = sprite.body as Phaser.Physics.Arcade.Body;
body.setVelocity(vx, vy);
body.setAcceleration(ax, ay);
body.setBounce(0.8, 0.8);
```

### Столкновения (Collisions)

```typescript
this.physics.overlap(
  this.player,
  this.bulletSystem.getGroup(),
  (player, bullet) => {
    this.handlePlayerDamage(player, bullet);
  },
);
```

---

## 🎯 Оптимизация

### Object Pooling

BulletSystem переиспользует снаряды вместо создания новых:

```typescript
// Вместо: new Bullet() каждый раз
// Используем: sprite из готовой группы

const sprite = this.scene.physics.add.sprite(x, y);
sprite.setActive(true);
this.bullets.add(sprite);
```

### Cleanup

```typescript
BulletSystem.cleanup(); // Удаляет вне зоны
EnemySystem.cleanup(); // Удаляет дохлых врагов
```

---

## 🔗 Зависимости

```
main.ts
  ├── GameScene
  │   ├── InputHandler
  │   ├── BulletSystem
  │   ├── WeaponSystem
  │   ├── EnemySystem
  │   ├── DashSystem
  │   ├── ParticleSystem
  │   ├── AudioSystem
  │   └── UISystem
  └── GameStateManager (Singleton)
```

---

## 📝 Соглашения кода

### Именование

- **Classes**: PascalCase (`InputHandler`, `BulletSystem`)
- **Functions**: camelCase (`executeDash`, `fireAtTarget`)
- **Constants**: UPPER_CASE (`BPM`, `GAME_WIDTH`)
- **Private fields**: `private fieldName`

### Структура файла

```typescript
// 1. Импорты
import Phaser from "phaser";

// 2. Интерфейсы
export interface IExample {
  value: number;
}

// 3. Константы
const DEFAULT_VALUE = 10;

// 4. Класс
export class ExampleSystem {
  private field: number;

  constructor(scene: Phaser.Scene) {}

  public methodA(): void {}

  private methodB(): void {}
}
```

---

## 🧪 Тестирование

Каждая система может быть тестирована отдельно:

```typescript
// Unit test example
describe("WeaponSystem", () => {
  it("should fire kick bullet at level 1", () => {
    const weaponSystem = new WeaponSystem(bulletSystem, 1);
    weaponSystem.fire(0, 0, 0);
    expect(bulletSystem.count).toBe(1);
  });
});
```

---

## 🚨 Возможные улучшения

1. **Event Bus**: Добавить глобальную систему событий вместо сыпучих callbacks
2. **Dependency Injection**: Внедрить DI контейнер для инициализации
3. **State Machines**: Использовать библиотеку для босса
4. **ECS Architecture**: Перейти на Entity-Component-System для масштабируемости
5. **Plugin System**: Позволить модам расширять геймплей

---

## 📚 Дальнейшее чтение

- [SYSTEMS.md](SYSTEMS.md) — Подробное описание каждой системы
- [DESIGN_DOC.md](DESIGN_DOC.md) — Геймплей и баланс
- [Phaser 3 Documentation](https://photonstorm.github.io/phaser3-docs/)
