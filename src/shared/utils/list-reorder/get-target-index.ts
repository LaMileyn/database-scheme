/**
 * Вычисляет целевой индекс для вставки перетаскиваемого элемента.
 *
 * Делит накопленное смещение `totalDy` на высоту элемента, округляет до ближайшего
 * целого и прибавляет к начальному индексу. Результат зажимается в диапазон [0, length - 1].
 *
 * Пример: fromIndex=1, totalDy=55, itemHeight=40 → round(1 + 55/40) = round(2.375) = 2.
 *
 * @param fromIndex  Начальный индекс перетаскиваемого элемента.
 * @param totalDy    Суммарное смещение курсора по оси Y с начала drag, в пикселях.
 * @param itemHeight Высота одного элемента списка в пикселях.
 * @param length     Общее число элементов в списке.
 */
export const getTargetIndex = (
    fromIndex: number,
    totalDy: number,
    itemHeight: number,
    length: number,
): number =>
    Math.min(Math.max(Math.round(fromIndex + totalDy / itemHeight), 0), length - 1);
