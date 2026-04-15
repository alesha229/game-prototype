// Это чистый State Machine. Он не должен знать о Phaser.
// Он должен знать только о доступных состояниях (ENUM).
export type GameState =
  | "LOADING"
  | "INITIALIZING"
  | "PLAYING"
  | "PAUSED"
  | "GAME_OVER";

export class GameStateManager {
  private static instance: GameStateManager;
  private currentState: GameState = "LOADING";
  // Добавляем механизм подписки (Subject/Observable)
  private subscribers: ((state: GameState) => void)[] = [];

  private constructor() {
    /* Приватный конструктор для Singleton */
  }

  public static getInstance(): GameStateManager {
    if (!GameStateManager.instance) {
      GameStateManager.instance = new GameStateManager();
    }
    return GameStateManager.instance;
  }

  public getCurrentState(): GameState {
    return this.currentState;
  }

  public subscribe(callback: (state: GameState) => void): () => void {
    this.subscribers.push(callback);
    // Возвращаем функцию отписки (unsubscribe)
    return () => {
      this.subscribers = this.subscribers.filter((sub) => sub !== callback);
    };
  }

  public transitionTo(newState: GameState): void {
    if (this.currentState === newState) return;

    console.log(
      `[State]: Transitioning from ${this.currentState} to ${newState}`,
    );
    this.currentState = newState;

    // Уведомление всех подписчиков об изменении состояния!
    this.subscribers.forEach((callback) => callback(newState));
  }
}
