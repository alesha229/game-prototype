# ⚡ QUICK_START — Шпаргалка разработчика

Быстрый справочник для разработчиков. Все самое важное на одной странице.

---

## 🚀 Первый запуск

```bash
# 1. Клонирование
git clone <repo-url>
cd spirit-beat-prototype

# 2. Установка
npm install

# 3. Запуск dev-сервера
npm run dev
# → http://localhost:5173

# 4. Сборка
npm run build
# → dist/

# 5. Предпросмотр сборки
npm run preview
```

---

## 📁 Ключевые файлы

| Файл                           | Что делает        | Редактируй если               |
| ------------------------------ | ----------------- | ----------------------------- |
| `src/main.ts`                  | Загрузка Phaser   | Надо менять сцены             |
| `src/config.ts`                | Все константы     | Меняется баланс/BPM/цвета     |
| `src/core/GameStateManager.ts` | Состояние игры    | Надо добавить новое состояние |
| `src/scenes/GameScene.ts`      | Основной геймплей | Основной код игры             |
| `src/systems/InputHandler.ts`  | Управление        | Чё управляется                |
| `src/systems/BulletSystem.ts`  | Пули              | Как работают пули             |
| `src/systems/WeaponSystem.ts`  | Стрельба          | Паттерны стрельбы             |
| `src/systems/EnemySystem.ts`   | Враги             | Враги и их AI                 |
| `src/systems/AudioSystem.ts`   | Звук              | Синтез звука                  |

---

## 💪 Создание новой системы (шаблон)

```typescript
// src/systems/MySystem.ts
import Phaser from "phaser";

export class MySystem {
  private scene: Phaser.Scene;

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
  }

  public update(): void {
    // Логика каждый фрейм
  }

  destroy(): void {
    // Очистка ресурсов
  }
}

// Использование в GameScene:
// this.mySystem = new MySystem(this);
// this.mySystem.update()  // в update()
// this.mySystem.destroy() // в shutdown()
```

---

## ⚙️ Добавление конфига

```typescript
// src/config.ts
export const MY_FEATURE = {
  enabled: true,
  speed: 100,
  colors: {
    primary: 0xff0066,
    secondary: 0x00ffcc,
  },
} as const;

// Использование:
console.log(MY_FEATURE.speed); // ✅ Работает
```

---

## 📌 Частые задачи

### Задача 1: Изменить скорость врагов

```typescript
// src/config.ts
export const ENEMY = {
  size: 16,
  startHp: 30,
  speed: 40, // ← Было 25, сделай 40 для быстрее
  // ...
};
```

### Задача 2: Изменить здоровье игрока

```typescript
// src/config.ts
export const PLAYER = {
  startHp: 50, // ← Было 100, сделай 50 сложнее
  // ...
};
```

### Задача 3: Добавить новый звуковой эффект

```typescript
// Где-то в коде
this.audioSystem.playTone(
  440, // Frequency (Hz)
  0.1, // Volume (0-1)
  0.2, // Duration (sec)
  "sine", // Type: 'sine'|'square'|'sawtooth'|'triangle'
);
```

### Задача 4: Создать новую пулю

```typescript
this.bulletSystem.fire(
  300,
  300, // x, y
  Math.PI * 0.25, // angle (радиан)
  {
    // config
    radius: 4,
    color: 0xff0066,
    speed: 300,
    damage: 15,
  },
);
```

### Задача 5: Спавнить врагов

```typescript
this.enemySystem.spawnWave(5); // 5 врагов
```

### Задача 6: Показать всплывающий текст

```typescript
this.textPopupSystem.showDamage(x, y, damage); // "-15" красным
this.textPopupSystem.showHealing(x, y, amount); // "+50" зеленым
this.textPopupSystem.showText(x, y, text); // Любой текст
```

### Задача 7: Создать частицы

```typescript
this.particleSystem.createExplosion(x, y, 10); // 10 частиц
this.particleSystem.createHit(x, y, 0xff0066); // Попадание
```

---

## 🎮 Типы (Shortcuts)

```typescript
// Сущность
interface IEntity {
  id: string;
  health: number;
  maxHealth: number;
  attackPower: number;
  position: { x: number; y: number };
}

// Ввод
interface InputState {
  vx: number; // -200 до 200
  vy: number; // -200 до 200
  dash: boolean; // Space?
}

// Пуля
interface BulletConfig {
  radius: number;
  color: number;
  speed: number;
  damage: number;
}

// Состояние игры
type GameState =
  | "LOADING"
  | "INITIALIZING"
  | "PLAYING"
  | "PAUSED"
  | "GAME_OVER";
```

---

## 🐛 Отладка

### Консоль

```typescript
console.log("Обычное");
console.warn("Предупреждение");
console.error("Ошибка!");
console.table([{ hp: 50 }, { hp: 100 }]);
```

### DevTools (F12)

```
Chrome DevTools → Sources → Breakpoints
                → Console
                → Network
                → Performance
```

### Phaser Debug

```typescript
// В сцене
this.physics.world.debugGraphics = this.add.graphics();
this.physics.world.createDebugGraphic();
```

---

## 🔍 Горячие клавиши VSCode

| Комбо              | Что делает               |
| ------------------ | ------------------------ |
| `Ctrl + Shift + B` | Build (запустить сборку) |
| `Ctrl + J`         | Toggle terminal          |
| `Ctrl + Shift + D` | Debug                    |
| `Ctrl + Shift + F` | Find in files            |
| `Ctrl + H`         | Find and replace         |
| `F12`              | Chrome DevTools          |
| `Ctrl + /`         | Comment line             |

---

## 📊 Структура проекта

```
src/
├── main.ts                      ← Точка входа
├── config.ts                    ← Константы (BPM, цвета, размеры)
├── core/
│   ├── GameStateManager.ts
│   └── types.ts
├── scenes/
│   ├── BootScene.ts
│   ├── MenuScene.ts
│   ├── GameScene.ts            ← ОСНОВНОЙ КОД
│   └── BossScene.ts
├── systems/                     ← Добавляй новые системы сюда
│   ├── InputHandler.ts
│   ├── BulletSystem.ts
│   ├── WeaponSystem.ts
│   ├── EnemySystem.ts
│   ├── DashSystem.ts
│   ├── ParticleSystem.ts
│   ├── UISystem.ts
│   ├── AudioSystem.ts
│   ├── PickupSystem.ts
│   ├── TextPopupSystem.ts
│   ├── BossAttackSystem.ts
│   └── AssetManager.ts
├── services/
│   └── DamageService.ts
├── types/
│   └── index.ts
└── utils/
```

---

## 🎯 Система инициализации

```typescript
// GameScene.create()
create() {
  // 1. Системы в порядке зависимостей
  this.bulletSystem = new BulletSystem(this);
  this.weaponSystem = new WeaponSystem(this.bulletSystem, 1);
  this.inputHandler = new InputHandler(this);
  this.enemySystem = new EnemySystem(this, this.bulletSystem);
  this.dashSystem = new DashSystem(this, BEAT_MS);
  this.particleSystem = new ParticleSystem(this);
  this.uiSystem = new UISystem(this);
  this.audioSystem = new AudioSystem();

  // 2. Collisions
  this.setupCollisions();
}

// GameScene.update()
update() {
  const input = this.inputHandler.getState(PLAYER.speed);
  this.player.update(input);
  this.weaponSystem.fireAtTarget(...);
  this.enemySystem.update(this.player);
  this.bulletSystem.cleanup();
  this.uiSystem.update(...);
}

// GameScene.shutdown()
shutdown() {
  this.audioSystem?.destroy();
  // ... остальные
}
```

---

## 🎨 Цвета (Hex)

```typescript
0x0a0a0f; // Background (Deep Black)
0x00ffcc; // Player (Cyan)
0xff00aa; // Enemy (Magenta)
0xff0044; // Boss (Hot Red)
0xff0066; // Bullet (Pink)
0xffcc00; // HiHat (Gold)
0xaa44ff; // Synth (Purple)
0x00ff88; // Pickup (Lime)
0x1a1a2e; // UIBg (Dark Blue)
```

---

## 🔊 Аудис (Частоты)

```typescript
// Низкие (Басс)
150 Hz   // Бит
100 Hz   // Урон

// Средние
440 Hz   // Стандартная нотка A4
250 Hz   // Снейр

// Высокие (писк)
800 Hz   // Даш
1000 Hz  // Хай-хат
2000 Hz  // Очень высокий писк
```

---

## ⏱️ Времена (BPM = 140)

```typescript
1 beat = 60000 / 140 = 428 ms
1 sec = 2.33 beats
Perfect window = ±50 ms от beat
```

---

## 🎛 Обработка ввода

```typescript
// Получить ввод
const input = this.inputHandler.getState(speed);
console.log(input); // { vx: 0, vy: 0, dash: false }

// Применить к игроку
this.player.x += input.vx * deltaMs;
this.player.y += input.vy * deltaMs;

// Рывок
if (input.dash) {
  this.dashSystem.executeDash(this.player, input.vx, input.vy);
}
```

---

## 🛠️ Полезные npm команды

```bash
npm install         # Установить зависимости
npm run dev         # Запустить дев-сервер
npm run build       # Собрать для production
npm run preview     # Предпросмотр сборки
npm install <pkg>   # Установить новый пакет
npm list            # Список установленных
npm outdated        # Посмотреть обновления
npm update          # Обновить все в package.json
```

---

## 📝 Соглашения кода

```typescript
// Classes: PascalCase
export class InputHandler { }

// Functions: camelCase
function executeAction() { }

// Constants: UPPER_SNAKE_CASE
const BPM = 140;

// Private fields: private + camelCase
private timeElapsed: number;

// Interfaces: I + PascalCase
interface IEntity { }
```

---

## 🔗 Важные ссылки

- [README.md](README.md) — Обзор проекта
- [DESIGN_DOC.md](DESIGN_DOC.md) — Геймплей и дизайн
- [ARCHITECTURE.md](ARCHITECTURE.md) — Архитектура
- [SYSTEMS.md](SYSTEMS.md) — Системы подробно
- [DEVELOPMENT.md](DEVELOPMENT.md) — Гайд разработчика
- [TYPES.md](TYPES.md) — Типы справочник
- [DOCUMENTATION_INDEX.md](DOCUMENTATION_INDEX.md) — Полный указатель

---

## 💡 Pro Tips

1. **Используй `console.log()`** для отладки
2. **Используй DevTools Performance** для оптимизации
3. **Коммитьте часто** ("Add feature X", не "Fix bug")
4. **Тестируйте сразу** после изменений
5. **Читайте существующий код** перед написанием нового
6. **Используй TypeScript типы** везде
7. **Избегайте `any`** типа
8. **Пересчитывайте векторы** (нормализация на диаг)

---

**Последнее обновление**: 2024-04-14

**Версия**: 1.0
