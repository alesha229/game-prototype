/**
 * @description Сервис, отвечающий исключительно за математику боя.
 * Соблюдение SRP: не знает, где играется (Phaser или консоль).
 * @param {number} baseAttack - Базовая атака атакующего.
 * @param {number} defense - Защита защищающегося.
 * @returns {number} Рассчитанный урон (минимум 1).
 */
export class DamageService {
    public static calculateDamage(baseAttack: number, defense: number): number {
        // Оптимизационный расчет: урон = макс(1, (Атака * Коэффициент) - Защита)
        const damage = Math.max(1, Math.floor(baseAttack * 0.8 + 5) - defense);
        return damage;
    }

    /**
     * @description Рассчитывает итоговое состояние после применения урона.
     * @param {number} currentHealth - Текущее здоровье.
     * @param {number} damage - Примененный урон.
     * @returns {number} Новое здоровье.
     */
    public static applyDamage(currentHealth: number, damage: number): number {
        return Math.max(0, currentHealth - damage);
    }
}