# 📖 DOCUMENTATION INDEX — Полный указатель документации

Добро пожаловать в Spirit-Beat! Здесь ты найдешь всю информацию о проекте.

---

## 🎯 Быстрый старт

**Новичок?** Начни отсюда:

1. **[README.md](README.md)** — Что такое игра и как её запустить (5 минут)
2. **[QUICK_START.md](QUICK_START.md)** — Шпаргалка для разработчиков (2 минуты)
3. **[SYSTEMS.md](SYSTEMS.md)** — Понимание как всё работает (15 минут)

---

## 📚 Полная документация

### 🎮 Геймплей и дизайн

| Файл                                   | Назначение                                               | Кому                            |
| -------------------------------------- | -------------------------------------------------------- | ------------------------------- |
| **[DESIGN_DOC.md](DESIGN_DOC.md)**     | Полный concept design (геймплей, враги, баланс, визуалы) | Game Designers, Level Designers |
| **[ARCHITECTURE.md](ARCHITECTURE.md)** | Архитектура приложения, паттерны проектирования          | Senior Devs, Architects         |

### 💻 Разработка

| Файл                                 | Назначение                                                      | Кому           |
| ------------------------------------ | --------------------------------------------------------------- | -------------- |
| **[DEVELOPMENT.md](DEVELOPMENT.md)** | Гайд для разработчиков (окружение, письмо кода, best practices) | Front-end Devs |
| **[SYSTEMS.md](SYSTEMS.md)**         | Документация каждой системы с API и примерами                   | All Devs       |
| **[TYPES.md](TYPES.md)**             | Справочник всех типов и интерфейсов TypeScript                  | All Devs       |
| **[README.md](README.md)**           | Проект обзор и запуск                                           | All            |

### 🚀 Быстрые ссылки

| Файл                                 | Назначение                                  |
| ------------------------------------ | ------------------------------------------- |
| **[QUICK_START.md](QUICK_START.md)** | Шпаргалка - горячие клавиши, частые команды |

---

## 📂 Структура документации

```
root/
├── README.md                (Обзор проекта)
├── DESIGN_DOC.md            (Концепт и дизайн）
├── ARCHITECTURE.md          (Архитектура)
├── SYSTEMS.md               (Системы)
├── DEVELOPMENT.md           (Разработка)
├── TYPES.md                 (Типы и интерфейсы)
├── QUICK_START.md           (Шпаргалка)
└── DOCUMENTATION_INDEX.md   (Этот файл)

src/
├── main.ts
├── config.ts
├── core/
│   ├── GameStateManager.ts
│   └── types.ts
├── scenes/
├── systems/
├── services/
├── types/
└── utils/
```

---

## 🗺️ Путь обучения

### Уровень 1: Новичок (Часть 1)

**Цель**: Понять что такое игра и как её запустить.

1. Прочитай [README.md](README.md) - 5 минут
2. Запусти проект: `npm install && npm run dev` - 2 минуты
3. Поиграй в игру - 5 минут

**Результат**: Ты можешь запустить и поиграть в игру.

---

### Уровень 2: Новичок (Часть 2)

**Цель**: Понять как работает кодовая база.

1. Прочитай [QUICK_START.md](QUICK_START.md) - 2 минуты
2. Посмотри на `src/main.ts` и `src/config.ts` - 5 минут
3. Прочитай [SYSTEMS.md](SYSTEMS.md) про 3 основные системы:
   - InputHandler
   - BulletSystem
   - WeaponSystem

**Результат**: Ты понимаешь основные системы.

---

### Уровень 3: Разработчик

**Цель**: Начать писать код.

1. Прочитай [DEVELOPMENT.md](DEVELOPMENT.md) полностью - 15 минут
2. Прочитай [ARCHITECTURE.md](ARCHITECTURE.md) про паттерны - 10 минут
3. Посмотри на файл любой системы (`src/systems/InputHandler.ts`) - 5 минут
4. Создай свою первую систему - 30 минут

**Результат**: Ты готов добавлять новые фичи.

---

### Уровень 4: Продвинутый разработчик

**Цель**: Лучше понять архитектуру.

1. Прочитай [ARCHITECTURE.md](ARCHITECTURE.md) полностью - 15 минут
2. Прочитай [TYPES.md](TYPES.md) про типы - 10 минут
3. Исследуй `src/core/GameStateManager.ts` - Observer паттерн - 10 минут
4. Рефакторь существующие системы - 60+ минут

**Результат**: Ты понимаешь глубокое устройство проекта.

---

### Уровень 5: Game Designer

**Цель**: Изменить геймплей и баланс.

1. Прочитай [DESIGN_DOC.md](DESIGN_DOC.md) полностью - 20 минут
2. Изменяй константы в `src/config.ts`:
   - BPM
   - PLAYER health, speed
   - ENEMY parameters
   - COLORS
3. Тестируй изменения: `npm run dev` и поиграй

**Результат**: Ты можешь балансировать игру.

---

## 🔍 Поиск информации

### Я хочу узнать про...

**...запуск проекта**
→ [README.md](README.md#-быстрый-старт)

**...как работают враги**
→ [DESIGN_DOC.md](DESIGN_DOC.md#3a-enemy-design-враги)
→ [SYSTEMS.md](SYSTEMS.md#enemysystem)

**...как создать новую систему**
→ [DEVELOPMENT.md](DEVELOPMENT.md#создание-новой-системы)

**...как рендерить UI**
→ [SYSTEMS.md](SYSTEMS.md#uisystem)

**...как обработать ввод**
→ [SYSTEMS.md](SYSTEMS.md#inputhandler)

**...как создавать звук**
→ [SYSTEMS.md](SYSTEMS.md#audiosystem)

**...архитектуру проекта**
→ [ARCHITECTURE.md](ARCHITECTURE.md)

**...все типы TypeScript**
→ [TYPES.md](TYPES.md)

**...как отлаживать код**
→ [DEVELOPMENT.md](DEVELOPMENT.md#-отладка)

**...как собрать проект для продакшена**
→ [DEVELOPMENT.md](DEVELOPMENT.md#-сборка)

**...где все константы**
→ `src/config.ts` + [DEVELOPMENT.md](DEVELOPMENT.md#добавление-конфигурации)

---

## 🎯 Кейсы использования

### Кейс 1: Я хочу добавить новый тип врага

1. Посмотри [DESIGN_DOC.md](DESIGN_DOC.md#3a-enemy-design-враги) про врагов
2. Добавь конфиг в `src/config.ts`
3. Модифицируй `src/systems/EnemySystem.ts`
4. Тестируй: `npm run dev`

Документация: [SYSTEMS.md](SYSTEMS.md#enemysystem)

---

### Кейс 2: Я хочу изменить сложность игры

1. Отредактируй константы в `src/config.ts`:
   - `ENEMY.speed` - скорость врагов
   - `PLAYER.startHp` - здоровье игрока
   - `BOSS.startHp` - здоровье босса
2. Запусти: `npm run dev`
3. Поиграй и тестируй баланс

Документация: [DEVELOPMENT.md](DEVELOPMENT.md#как-повысить-сложность)

---

### Кейс 3: Я хочу добавить новый звуковой эффект

1. Используй `AudioSystem.playTone()`
2. Выбери frequency (Hz), volume, duration и oscillator type
3. Вызови из нужного места в коде

```typescript
this.audioSystem.playTone(440, 0.1, 0.2, "sine");
```

Документация: [SYSTEMS.md](SYSTEMS.md#audiosystem)

---

### Кейс 4: Я хочу исправить баг с дашем

1. Посмотри [SYSTEMS.md](SYSTEMS.md#dashsystem)
2. Посмотри `src/systems/DashSystem.ts`
3. Отладь с DevTools (F12): Console + debugger
4. Исправь код
5. Тестируй: `npm run dev`

Документация: [DEVELOPMENT.md](DEVELOPMENT.md#-отладка)

---

## 📋 Чеклист разработчика

- [ ] Я прочитал [README.md](README.md)
- [ ] Я запустил проект и поиграл
- [ ] Я прочитал [QUICK_START.md](QUICK_START.md)
- [ ] Я понимаю основные системы ([SYSTEMS.md](SYSTEMS.md))
- [ ] Я знаю как запуск работает (посмотрел `main.ts`)
- [ ] Я знаю где все константы (`config.ts`)
- [ ] Я прочитал [DEVELOPMENT.md](DEVELOPMENT.md#-написание-кода)
- [ ] Я могу создать новую систему
- [ ] Я знаю как отлаживать код (DevTools)
- [ ] Я знаю как коммитить код в git
- [ ] Я могу собрать проект для продакшена

---

## 🤝 Если нужна помощь

1. **Посмотри документацию** - вероятно ответ там
2. **Погугли ошибку** (Google → Phaser 3 docs, TypeScript docs)
3. **Прочитай исходный код** других систем
4. **Спроси в чате** (если есть команда)

---

## 📊 Статистика документации

| Файл            |     Строк | Предназначение          |
| --------------- | --------: | ----------------------- |
| README.md       |      ~150 | Обзор и быстрый старт   |
| DESIGN_DOC.md   |      ~200 | Концепт и дизайн        |
| ARCHITECTURE.md |      ~300 | Архитектура и паттерны  |
| SYSTEMS.md      |      ~400 | Системы (подробно)      |
| DEVELOPMENT.md  |      ~350 | Разработка гайд         |
| TYPES.md        |      ~250 | Типы справочник         |
| QUICK_START.md  |      ~100 | Быстрая шпаргалка       |
| **ИТОГО**       | **~1750** | **Полная документация** |

---

## ✅ Версии документации

- **v1.0** (2024) - Первый выпуск полной документации
  - 7 файлов документации
  - Покрыты все основные системы
  - Готова для разработчиков

---

## 🎓 Дополнительные ресурсы

### Phaser 3

- [Официальная документация](https://photonstorm.github.io/phaser3-docs/)
- [Примеры](https://labs.phaser.io/)

### TypeScript

- [Handbook](https://www.typescriptlang.org/docs/handbook/)
- [Best Practices](https://www.typescriptlang.org/docs/handbook/declaration-files/do-s-and-don-ts.html)

### WebAudio API

- [MDN Documentation](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)
- [Примеры](https://github.com/mdn/webaudio-examples)

### Vite

- [Документация](https://vitejs.dev/)
- [Гайд](https://vitejs.dev/guide/)

---

**Последнее обновление**: 2024-04-14

**Поддерживает**: Spirit-Beat v1.0 + TypeScript + Phaser 3.87 + Vite 6.0
