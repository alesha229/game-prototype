# 👨‍💻 DEVELOPMENT — Гайд для разработчиков

## Оглавление

1. [Окружение](#окружение)
2. [Структура проекта](#структура-проекта)
3. [Запуск](#запуск)
4. [Написание кода](#написание-кода)
5. [Типы и интерфейсы](#типы-и-интерфейсы)
6. [Отладка](#отладка)
7. [Сборка](#сборка)
8. [Best Practices](#best-practices)
9. [FAQ](#faq)

---

## 🛠️ Окружение

### Требования

- **Node.js** 18.0.0 или выше
- **npm** 9.0.0 или выше
- Текстовый редактор: VSCode, WebStorm, etc.
- **Браузер**: Chrome/FireFox (для DevTools WebAudio)

### Установка Node.js

**Windows** (через scoop/choco):

```powershell
# Используя Chocolatey
choco install nodejs

# Проверка
node --version    # v18.x.x
npm --version     # 9.x.x
```

**macOS**:

```bash
brew install node

node --version
npm --version
```

**Linux**:

```bash
# Ubuntu/Debian
sudo apt install nodejs npm

# Arch
sudo pacman -S nodejs npm
```

---

## 📂 Структура проекта

```
spirit-beat-prototype/
│
├── src/
│   ├── main.ts                   #入口点, Phaser config
│   ├── config.ts                 # Все константы (BPM, цвета, размеры)
│   ├── core/
│   │   ├── GameStateManager.ts   # Singleton для состояния
│   │   └── types.ts              # Интерфейсы сущностей
│   ├── scenes/
│   │   ├── BootScene.ts          # Загрузка (инициализация ассетов)
│   │   ├── MenuScene.ts          # Меню
│   │   ├── GameScene.ts          # Основной геймплей
│   │   └── BossScene.ts          # Босс-арена
│   ├── systems/
│   │   ├── InputHandler.ts       # ← Добавляй новые системы сюда!
│   │   ├── BulletSystem.ts
│   │   ├── WeaponSystem.ts
│   │   ├── EnemySystem.ts
│   │   ├── BossAttackSystem.ts
│   │   ├── DashSystem.ts
│   │   ├── ParticleSystem.ts
│   │   ├── UISystem.ts
│   │   ├── AudioSystem.ts
│   │   ├── PickupSystem.ts
│   │   ├── TextPopupSystem.ts
│   │   └── AssetManager.ts
│   ├── services/
│   │   └── DamageService.ts      # Бизнес-логика (урон)
│   ├── types/
│   │   └── index.ts              # Общие TypeScript типы
│   └── utils/                    # Вспомогательные функции
│
├── assets/
│   ├── audio/                    # .mp3, .wav звуки
│   ├── sprites/                  # .png спрайты персонажей
│   └── textures/                 # .png фоны и текстуры
│
├── dist/                         # Сборка (НЕ коммитить!)
├── node_modules/                 # Зависимости (НЕ коммитить!)
│
├── index.html                    # HTML entry point
├── package.json                  # Dependencies
├── tsconfig.json                 # TypeScript config
├── vite.config.ts                # Vite config
├── README.md                     # Основная документация
├── DESIGN_DOC.md                 # Concept design
├── ARCHITECTURE.md               # Архитектура
├── SYSTEMS.md                    # Системы
└── DEVELOPMENT.md                # Этот файл
```

---

## 🚀 Запуск

### 1. Первый раз

```bash
# Клонирование (если используешь Git)
git clone <repo-url>
cd spirit-beat-prototype

# Установка зависимостей
npm install

# Запуск дев-сервера
npm run dev
```

Приложение откроется на http://localhost:5173 с hot module reloading.

### 2. Последующие запуски

```bash
npm run dev     # Запуск с горячей перезагрузкой
npm run build   # Сборка для production
npm run preview # Предпросмотр сборки
```

### 3. Hot Reloading (HMR)

Vite автоматически перезагружает браузер при:

- Изменении `.ts` файлов
- Изменении `.html` файла
- Сохранении любого файла

**Совет**: Оставляй DevTools закрытым за исключением консоли для быстрее перезагрузок.

---

## 💻 Написание кода

### Создание новой системы

1. **Создай файл** `src/systems/MySystem.ts`:

```typescript
// src/systems/MySystem.ts
import Phaser from "phaser";

export class MySystem {
  private scene: Phaser.Scene;

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
  }

  // Публичный метод
  public doSomething(): void {
    console.log("MySystem работает!");
  }

  // Приватный метод
  private helperMethod(): void {
    // ...
  }

  // Обязательно: очистка ресурсов
  destroy(): void {
    // Удаляем слушатели, спрайты, etc
  }
}
```

2. **Используй в GameScene**:

```typescript
// src/scenes/GameScene.ts
import { MySystem } from "../systems/MySystem";

export class GameScene extends Phaser.Scene {
  private mySystem!: MySystem;

  create() {
    this.mySystem = new MySystem(this);
  }

  update() {
    this.mySystem.doSomething();
  }

  shutdown() {
    this.mySystem.destroy();
  }
}
```

3. **Экспортируй в types/index.ts** (если нужны типы):

```typescript
// src/types/index.ts
export interface MyConfig {
  value: number;
}
```

---

### Добавление конфигурации

Добавь константу в `config.ts`:

```typescript
// src/config.ts
export const MY_FEATURE = {
  enabled: true,
  threshold: 100,
  colors: {
    primary: 0xff0066,
    secondary: 0x00ffcc,
  },
} as const;
```

**Использование**:

```typescript
if (MY_FEATURE.enabled) {
  console.log(MY_FEATURE.threshold);
}
```

---

### Стиль кода

**Файл структура**:

```typescript
// 1. Импорты (сортировка: внешние → внутренние)
import Phaser from "phaser";
import { IEntity } from "../types";
import { COLORS } from "../config";

// 2. Интерфейсы/типы
export interface MyInterface {
  value: number;
}

// 3. Константы (local)
const DEFAULT_SIZE = 10;

// 4. Класс
export class MyClass {
  // 4a. Поля (приватные сверху)
  private field1: number;
  private field2: string;
  public publicField: boolean;

  // 4b. Конструктор
  constructor(scene: Phaser.Scene) {
    this.field1 = 0;
  }

  // 4c. Публичные методы
  public publicMethod(): void {
    this.privateMethod();
  }

  // 4d. Приватные методы
  private privateMethod(): void {
    console.log("Private!");
  }

  // 4e. Деструктор
  destroy(): void {
    // cleanup
  }
}
```

**Именование**:

| Что            | Стиль                   | Пример                              |
| -------------- | ----------------------- | ----------------------------------- |
| Classes        | PascalCase              | `MySystem`, `InputHandler`          |
| Functions      | camelCase               | `executeAction()`, `fireAtTarget()` |
| Constants      | UPPER_SNAKE_CASE        | `BPM`, `GAME_WIDTH`, `DEFAULT_SIZE` |
| Private fields | camelCase (с `private`) | `private timeElapsed`               |
| Interfaces     | I + PascalCase          | `IEntity`, `IGameConfig`            |

---

## 📝 Типы и интерфейсы

### Основные типы

```typescript
// src/types/index.ts

// Сущность (враг, игрок, вещь)
export interface IEntity {
  id: string;
  health: number;
  maxHealth: number;
  attackPower: number;
  position: { x: number; y: number };
}

// Конфиг пули
export interface BulletConfig {
  radius: number; // Размер в px
  color: number; // 0xRRGGBB
  speed: number; // px/sec
  damage: number; // Урон
}

// Ввод
export interface InputState {
  vx: number; // X velocity
  vy: number; // Y velocity
  dash: boolean; // Нажат ли Space
}
```

### Использование типов

```typescript
// Функция с типом
function damageEntity(entity: IEntity, amount: number): void {
  entity.health = Math.max(0, entity.health - amount);
}

// Переменная с типом
const bulletConfig: BulletConfig = {
  radius: 4,
  color: 0xff0066,
  speed: 300,
  damage: 15,
};

// Проверка типов в TypeScript
const myEntity: IEntity = {
  /* ... */
};
myEntity.health = 50; // ✅ OK
myEntity.unknown = 10; // ❌ ERROR: Property 'unknown' does not exist
```

---

## 🐛 Отладка

### 1. Консоль браузера (F12)

```typescript
// Вывод в консоль
console.log("Обычное сообщение");
console.warn("Предупреждение");
console.error("Ошибка!");

// Объекты
console.table([
  { name: "Enemy", hp: 30 },
  { name: "Player", hp: 100 },
]);

// Таймер
console.time("myTimer");
// ... какой-то код ...
console.timeEnd("myTimer"); // → myTimer: 123.45ms
```

### 2. VS Code Debugger

Создай `.vscode/launch.json`:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "chrome",
      "request": "launch",
      "name": "Launch Chrome",
      "url": "http://localhost:5173",
      "webRoot": "${workspaceFolder}/src",
      "sourceMaps": true
    }
  ]
}
```

Нажми **F5** для запуска дебаггера.

### 3. Phaser Scene Debugging

```typescript
// В сцене
create() {
  // Показывать физику
  this.physics.world.debugGraphics = this.add.graphics();

  // Рисовать hitboxы
  this.physics.world.createDebugGraphic();
}
```

### 4. Полезные DevTools

| Инструмент      | Назначение               |
| --------------- | ------------------------ |
| **Console**     | Логи, ошибки             |
| **Network**     | HTTP запросы             |
| **Performance** | FPS, память              |
| **Storage**     | localStorage для ассетов |
| **WebAudio**    | Визуализация звука       |

---

## 🏗️ Сборка

### Production Build

```bash
npm run build
```

Это создает папку `dist/` с оптимизированным кодом:

- TypeScript компилируется в JavaScript
- Код минифицируется и bundleируется
- Ассеты оптимизируются
- Создается `.map` для отладки

### Файлы в dist/

```
dist/
├── index.html          # HTML с ссылками на bundle
├── assets/
│   └── index-XXXXX.js  # Главный bundle (минифицированный)
└── assets/
    └── style-XXXXX.css # CSS (если есть)
```

### Деплой

```bash
# 1. Собрать
npm run build

# 2. Загрузить dist/ на хостинг
# GitHub Pages, Vercel, Netlify, IPFS, etc.
```

---

## ✅ Best Practices

### 1. Используй типы везде

```typescript
// ❌ Плохо
function update(obj) {
  return obj.value * 2;
}

// ✅ Хорошо
function update(obj: { value: number }): number {
  return obj.value * 2;
}

// ✅✅ Лучше
interface Config {
  value: number;
}
function update(obj: Config): number {
  return obj.value * 2;
}
```

### 2. Используй const вместо let

```typescript
// ❌ Плохо
let count = 0;
count = count + 1;

// ✅ Хорошо
const count = 0;
// count = 1;  // ❌ ERROR

// ✅ Если нужно переопределять
let mutableCount = 0;
mutableCount = mutableCount + 1;
```

### 3. Избегай any

```typescript
// ❌ Плохо
const data: any = getSomeData();
data.something(); // Нет проверки типов!

// ✅ Хорошо
interface Data {
  something(): void;
}
const data: Data = getSomeData();
data.something(); // ✅ Проверка типов
```

### 4. Чистый код в update()

```typescript
// ❌ Плохо
update() {
  // 100 строк логики...
}

// ✅ Хорошо
update() {
  this.handleInput();
  this.updatePhysics();
  this.checkCollisions();
  this.render();
}

private handleInput(): void { /* ... */ }
private updatePhysics(): void { /* ... */ }
private checkCollisions(): void { /* ... */ }
private render(): void { /* ... */ }
```

### 5. Пересчитывай векторы правильно

```typescript
// ❌ Плохо (не нормализовано)
if (this.keyA?.isDown) vx -= speed;
if (this.keyW?.isDown) vy -= speed;

// ✅ Хорошо (нормализовано для диагонали)
if (vx !== 0 && vy !== 0) {
  vx *= 0.707; // 1/√2
  vy *= 0.707;
}
```

### 6. Используй destroy() для очистки

```typescript
// ❌ Плохо
this.sprite = this.add.sprite(0, 0, "texture");
// ... потом ничего не удаляем

// ✅ Хорошо
create() {
  this.sprite = this.add.sprite(0, 0, "texture");
}

shutdown() {
  this.sprite?.destroy();
}
```

---

## ❓ FAQ

### Q: Как добавить новый звук?

A: Используй `AudioSystem.playTone()`:

```typescript
this.audioSystem.playTone(
  440, // Frequency (Hz)
  0.1, // Volume (0-1)
  0.2, // Duration (seconds)
  "sine", // Type: 'sine' | 'square' | 'sawtooth' | 'triangle'
);
```

Частоты:

- 100-200 Hz: Низкие звуки (басс)
- 400-800 Hz: Средние (основные)
- 1000-2000 Hz: Высокие (писк)

---

### Q: Как добавить нового врага?

A: Используй `EnemySystem.spawnWave()` в GameScene:

```typescript
// В update()
if (shouldSpawnEnemy) {
  this.enemySystem.spawnWave(5); // Спавнить 5 врагов
}
```

Враги автоматически:

- Преследуют игрока
- Регулируют фазу (ghost/pulse)
- Наносят урон в pulse фазе

---

### Q: Как работает рывок (dash)?

A: `DashSystem` проверяет синхронизацию с BPM:

```typescript
// Perfect (в такт)
if (isPerfect) {
  player.invulnerable = true;  // Неуязвимость
  dashDuration = 180ms;         // Длинный даш
}

// Miss (не в такт)
else {
  player.invulnerable = false;  // Уязвимость
  dashDuration = 120ms;         // Короткий даш
}
```

---

### Q: Как увеличить сложность?

A: Отредактируй константы в `config.ts`:

```typescript
// Враги быстрее
export const ENEMY = {
  speed: 40, // Было 25
};

// Босс сложнее
export const BOSS = {
  phaseThresholds: [0.5, 0.25], // Меньше HP на фазу
};

// Меньше здоровья
export const PLAYER = {
  startHp: 50, // Было 100
};
```

---

### Q: Как отключить звук для отладки?

A: Отупей `playTone()`:

```typescript
// В AudioSystem
playTone(freq: number, vol: number, dur: number, type?: OscillatorType): void {
  if (!this.ctx) return;  // Уже сделано

  // Добавь проверку
  if (navigator.onLine === false) return;  // Нет интернета
}
```

Или используй условие в `config.ts`:

```typescript
export const DEBUG_NO_AUDIO = true;  // Отключи звук

// В AudioSystem
playTone(...) {
  if (DEBUG_NO_AUDIO) return;
  // ... остальной код
}
```

---

### Q: Как повысить производительность?

A:

1. **Используй object pooling** (система пуль это делает)
2. **Избегай создания объектов в update()**
3. **Используй `cleanup()`** для удаления мертвых объектов
4. **Профилируй** (DevTools → Performance)

```typescript
// ❌ Плохо
update() {
  const list = [];  // Новый массив каждый фрейм!
}

// ✅ Хорошо
private list: number[] = [];

update() {
  this.list.length = 0;  // Очисти, но переиспользую
}
```

---

### Q: Где скулать помощь?

A:

- **Phaser Docs**: https://photonstorm.github.io/phaser3-docs/
- **TypeScript Handbook**: https://www.typescriptlang.org/docs/
- **WebAudio API**: https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API
- **Vite Docs**: https://vitejs.dev/

---

## 💡 Советы

1. **Коммитьте часто**: "Add enemy AI" вместо "Fix bug"
2. **Тестируйте руками**: Играй в игру перед каждым коммитом
3. **Читай код других**: Посмотри как написаны системы
4. **Используй git branches**: `feature/new-weapon`, `bugfix/dash-speed`
5. **Пиши комментарии** для сложной логики

---

**Happy coding! 🎮**
