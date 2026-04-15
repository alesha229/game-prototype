Это будет не просто описание, а настоящий Concept Design Document (CDD) — документ, который можно показать разработчику или использовать как фундамент для создания прототипа.

🌀 DESIGN DOCUMENT: Spirit-Beat: Occult Overdrive

Версия: 1.0 (Concept Ready)
Жанр: Rhythm-Action / Roguelite Survival
Платформа: Discord Activities (Web-based)
Сеттинг: Urban Occult / Acid Anime (в духе Dandadan)

1. High Concept (Суть игры)

Spirit-Beat — это ритм-экшен на выживание, где игрок не просто сражается с монстрами, а «исполняет» саундтрек. Вместо хаотичного закликивания, игрок использует ритмичные рывки и автоматическую стрельбу, чтобы превратить хаос боя в безупречный музыкальный перформанс.

Core Pillars (Столпы игры):

Rhythm as Gameplay: Музыка — это не фон, это механика. Всё (удары, угрозы, движения) привязано к BPM.

Flow-State Movement: Сочетание расслабленного дрейфа (WASD) и взрывных, точных рывков (Shift).

Generative Symphony: Игрок буквально собирает свой музыкальный трек через апгрейды оружия.

Chaos in a Box: Резкая смена масштаба от открытого мира к тесному, безумному боссфайту.

2. Gameplay Mechanics (Механики)
   2.1. Управление (The Rhythm-Vector System)

WASD (Vector): Задает направление движения. В режиме ожидания — плавное скольжение. В режиме рывка — вектор направления импульса.

Space (Rhythmic Impulse): Кнопка активного действия.

Perfect Hit (в такт): Длинный, неуязвимый рывок (Dash) с визуальным эффектом «разреза пространства». Позволяет пробивать препятствия и врагов.

Miss (мимо): Короткий, дерганый рывок без неуязвимости. Риск получить урон.

Auto-Firing: Оружие стреляет само, привязанное к музыкальной сетке. Игрок не жмет «огонь», он управляет ритмом стрельбы через выбор оружия.

2.2. Система Угроз (The Pulse Threat)

Все опасные объекты в игре имеют две фазы:

Ghost Phase (До бита): Объект (лазер, блок, пуля) виден, но не наносит урона (полупрозрачный).

Pulse Phase (В бит): В момент удара барабана объект становится «твердым» и смертоносным.

Задача игрока: Использовать Shift в такт, чтобы проскочить сквозь фазу «смерти» объекта.

2.3. Прогрессия и Оружие (Musical Build)

Оружие — это музыкальные инструменты. Апгрейды меняют не только статы, но и саундтрек:

Kick-Cannon (Бас): Мощные взрывы на сильные доли. (Добавляет низкие частоты в трек).

Hi-Hat Blaster (Высокие частоты): Быстрая, частая стрельба. (Добавляет ритмичный «песок» в трек).

Synth-Wave (Мелодия): Стреляет волнами, которые зависят от мелодической линии.

Upgrade Example: «Добавить снейр на 2-ю долю»
→
→
теперь твой персонаж стреляет еще один снаряд в промежутке между основными ударами.

3. Level & Boss Design (Структура)
   3.1. Phase 1: The Astral Stream (Survival)

Среда: Бесконечное падение сквозь неоновый тоннель.

Цель: Собирать «Экзоплазму» (опыт), уклоняться от ритмичных препятствий и набивать комбо.

Osu-Patterns: Появление на экране «траекторий-слайдеров» или «серий кликов», которые нужно отыграть (нажатием Shift в такт), чтобы получить супер-атаку.

3.2. Phase 2: The Killbox (Bossfight)

Transition: Резкий музыкальный "Drop". Экран схлопывается, превращаясь в маленькую арену в центре.

Boss Mechanics: Босс (гигантское существо) атакует не просто снарядами, а меняет правила ритма.

Пример: Босс замедляет BPM или делает внезапные синкопы, заставляя игрока мгновенно перестраиваться.

UI Manipulation: Босс может «ломать» интерфейс, заставляя игрока уворачиваться от элементов полоски здоровья или иконок способностей.

4. Art & Sound Direction (Стиль)

Visuals:

Стиль: High-Contrast Acid Anime.

Цвета: Глубокий черный, неоновый розовый, ядовито-зеленый, ультрамарин.

Эффекты: Сильные эффекты размытия (motion blur) при рывках и "взрывы" пикселей при попадании в ритм.

Audio:

Жанр: Breakcore / Drum & Bass / Future Bass.

Динамика: Музыка — это живой организм. Она растет вместе с игроком. Пустота
→
→
Бит
→
→
Мелодия
→
→
Полный рейв.

3a. Enemy Design (Враги)

Type 1: Spirit (Базовый враг)

- HP: 30
- Speed: 25 px/s
- Атака: Таран в pulse фазе
- Спавн: Волами из 3-5 врагов
- Поведение: Прямое преследование (homing ai)

Type 2: Phantom (Быстрый)

- HP: 20
- Speed: 40 px/s
- Атака: Урон мал, но разрядка комбо
- Спавн: Волами из 5-8
- Поведение: Криволинейное (zigzag)

Type 3: Shade (Танк)

- HP: 60
- Speed: 15 px/s
- Атака: Большой урон раз в 5 beats
- Спавн: Редко, 1-2 за волну
- Поведение: Прямолинейное, мощное

Волна врагов спавнится каждые 10-15 секунд.

3b. Boss Design: The Neon Sentinel

Внешность: Гигантский многорукий гуманоид с пульсирующим неоновым сердцем.

Фазы здоровья:

Phase 1 (100-67% HP):

- Атаки: Spread (веер из 8 пуль)
- Скорость: 1 атака каждые 3 beats
- Механика: Просто выстрелы (пропустить просто)

Phase 2 (66-34% HP):

- Атаки: Rain + Spread одновременно
- Скорость: 1 атака каждые 2 beats
- Механика: Больше врагов спавнится
- Сложность: Босс может "ломать" UI

Phase 3 (33-0% HP):

- Атаки: Spiral (спираль)
- Скорость: 1 атака каждый 1 beat
- Механика: Враги усилены (больше HP)
- Twist: BPM может измениться на ±10 BPM

Здоровье босса: 500 HP
Таймаут фазы: 30 сек на каждую фазу или до нужного HP

4. Balance & Progression

4.1. Weapon Scaling

Weapon Level 1 (KICK):

- DPS: 15 \* 60 FPS / (140 BPM / 60) = ~77 DPS
- Aim time: Player контролирует направление

Weapon Level 2 (KICK + HIHAT):

- DPS: (15 + 8) \* 60 / (2.33 beats) = ~99 DPS
- Spray: Увеличивается дисперсия

Weapon Level 3 (KICK + HIHAT + SYNTH):

- DPS: (15 + 8 + 12) \* 60 / (2.33 beats) = ~129 DPS
- Coverage: Максимальная зона поражения

  4.2. Enemy Scaling

Волна 1-2: Spirit (Easy)
Волна 3-4: Spirit + Phantom
Волна 5+: Все типы + Shade

Бежит сложность от времени (Time Scaling):

- Каждые 60 сек: +50% HP врагам
- Каждые 120 сек: +1 враг в волне
- Максимум: Волна из 15+ врагов

  4.3. Health & Healing

Начальное здоровье: 100 HP
Здоровье восстанавливается из pickups дропящихся с враги:

- Small Health: +25 HP (30%)
- Large Health: +50 HP (10%)
- Super Health: +100 HP (5%)

На боссе pickups не дропятся (только DPS счёт).

5. Scoring System

Базовые очки:

- Kill Spirit: +50 points
- Kill Phantom: +75 points
- Kill Shade: +150 points

Комбо система:

- Hit подряд: x1 → x2 → x3 → ... x8 (макс)
- Сброс: Если получишь урон вне perfect dash
- Бонус: x8 комбо = +200% к очкам за убийство

Perfect Hits:

- Perfect Dash в pulse phase: +100 points
- Perfect Dash сквозь врага: +50 points

Time Survival:

- +1 point каждую секунду

Максимум за минуту: ~5000 points (с MAX combo)

6. Visual & Audio Design

6.1. Color Palette (Hex)

```
Background:     0x0a0a0f  (Deep Black)
Player:         0x00ffcc  (Cyan)
Enemy:          0xff00aa  (Magenta)
Boss:           0xff0044  (Hot Red)
Bullet:         0xff0066  (Pink)
HiHat:          0xffcc00  (Gold)
Synth:          0xaa44ff  (Purple)
Pickup:         0x00ff88  (Lime)
BeatFlash:      0xff0066  (Pink Flash)
UIBg:           0x1a1a2e  (Dark Blue)
```

6.2. Audio Synthesis

BPM: 140 (≈ 428ms per beat)

Beat sounds:

- Kick: 150 Hz, sine, 0.15s (громкость 0.1)
- Hi-Hat: 8000 Hz, sawtooth, 0.04s (громкость 0.05)
- Snare: 250 Hz, square, 0.1s (громкость 0.08)

Action sounds:

- Dash: 800 Hz, square, 0.12s
- Fire: 440 Hz, sine, 0.04s
- Hit: 200 Hz, sine, 0.2s

  6.3. Particle Effects

Dash Trail:

- 8-12 частиц за даш
- Линия от PLAYER до конца броска
- Цвет: 0x00ffcc (cyan)
- Фейд: 1s затухание

Enemy Death:

- 15 частиц в случайных направлениях
- Цвет: Цвет врага
- Разбросанность: 360°

Enemy Hit:

- 5 частиц в направлении урона
- Цвет: 0xff0066 (pink)
- Тип: Маленькие всплески

7. Game Flow / Сценарии

7.1. Идеальная игровая сессия (120 секунд)

0s: Загрузка, "Press SPACE to start"
5s: Первая волна (3 Spirit), музыка начинает играть
20s: Вторая волна (5 Spirit), игрок учится додить
40s: Третья волна (3 Spirit + 2 Phantom), сложность интенсифи
60s: Волна Shade (танк), первый реальный челлендж
90s: Много врагов одновременно, игрок в zone
120s: BOSS SUMMON - экран схлопывается, босс заходит

7.2. Boss Fight (60 сек)

0s: Босс появляется, первая атака (Spread)
10s: Phase 1 заканчивается (67% HP), дрейн HP
30s: Phase 2 начинается (33% HP), враги помощники спавнятся
50s: Phase 3 начинается (0% HP), финальная атака
60s: Если босс выжил - режим "Hell Mode", враги инвулнерабельны

Победа: Босс умирает → Экран белый флеш → Score screen

Поражение: Player HP = 0 → Game Over sequence

8. UI & HUD

8.1. In-Game HUD

Top-Left: ❤️ HP Bar (50/100)
Top-Center: 🎵 Combo: 12x
Top-Right: ⏰ Time: 00:42

Bottom-Left: 🎯 Score: 5,240
Bottom-Right: 🎸 Weapon: KICK+HIHAT

Center (bossfight): 👹 Boss HP: [████████░░░░░░] 333/500

8.2. Game Over Screen

```
╔═══════════════════════════╗
║     GAME OVER             ║
║                           ║
║  Time Survived: 2:15      ║
║  Final Score: 12,540      ║
║  Perfect Dashes: 18       ║
║  Enemies Defeated: 47     ║
║                           ║
║  [RESTART]  [MENU]        ║
╚═══════════════════════════╝
```

8.3. Boss Victory Screen

```
╔═══════════════════════════╗
║  THE NEON SENTINEL        ║
║  DEFEATED!                ║
║                           ║
║  Victory Score: 50,000    ║
║  Accuracy: 87%            ║
║  Max Combo: 32x           ║
║                           ║
║  [NEXT LEVEL] [MENU]      ║
╚═══════════════════════════╝
```

9. Technical Implementation

Engine: Phaser 3 (TypeScript)
Audio Engine: WebAudio API (синтез)
Build: Vite (TypeScript → JavaScript)
Platform: Web (любой браузер)

Physics:

- Arcade (AABB collisions)
- Velocity-based movement
- No gravity (2D top-down)

Performance Targets:

- 60 FPS на среднем PC
- <100MB памяти
- <50ms lag от ввода до действия

10. Future Features (Roadmap)

Post-Launch:

- Новые враги (Boss variants)
- Новые оружия (3+ паттерна)
- Multiplayer co-op (2-4 игроков)
- Daily challenges
- Leaderboards
- Customization (player skins, trails)
- Story mode (5+ bosses, прогрессия)

Status: Ready for Prototyping ✅
