/**
 * Вычисляет, на сколько пикселей нужно сдвинуть элемент с индексом `i`,
 * чтобы визуально освободить место для перетаскиваемого элемента.
 *
 * Логика сдвига:
 * - Перетаскиваемый элемент (i === fromIndex) — не двигается (он сам летит за курсором).
 * - Если тащим вниз (fromIndex < targetIndex):
 *   элементы в диапазоне (fromIndex, targetIndex] сдвигаются на -itemHeight вверх,
 *   освобождая место снизу.
 * - Если тащим вверх (fromIndex > targetIndex):
 *   элементы в диапазоне [targetIndex, fromIndex) сдвигаются на +itemHeight вниз,
 *   освобождая место сверху.
 * - Остальные элементы остаются на месте (возвращает 0).
 *
 * @param i          Индекс элемента, для которого считается сдвиг.
 * @param fromIndex  Начальный индекс перетаскиваемого элемента.
 * @param targetIndex Целевой индекс, куда будет вставлен элемент после drop.
 * @param itemHeight  Высота одного элемента списка в пикселях.
 */
export const getDragShift = (
    i: number,
    fromIndex: number,
    targetIndex: number,
    itemHeight: number,
): number => {
    if (i === fromIndex) return 0;
    if (fromIndex < targetIndex && i > fromIndex && i <= targetIndex) return -itemHeight;
    if (fromIndex > targetIndex && i >= targetIndex && i < fromIndex) return itemHeight;
    return 0;
};
