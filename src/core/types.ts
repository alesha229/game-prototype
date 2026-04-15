// Центральный файл для всех типов, чтобы избежать циклических импортов
export interface IEntity {
    id: string;
    health: number;
    maxHealth: number;
    attackPower: number;
    position: { x: number; y: number };
}

export interface IGameConfig {
    tileSize: number;
    gravity: number;
    levelName: string;
}