import { EOverlayName } from './constants';

// Когда добавляешь новый оверлей:
// 1. Добавь имя в EOverlayName
// 2. Добавь тип данных сюда
// Пример:
// [EOverlayName.CreateTable]: { diagramId: string }
export type TOverlayData = {
    [EOverlayName.SignIn]: undefined;
};

export type TOverlayItem = {
    name: string;
    isVisible: boolean;
};

export type TOverlaysSliceState = {
    stack: TOverlayItem[];
    data: Partial<TOverlayData>;
};

export type TSetOverlayDataPayload = {
    [K in keyof TOverlayData]: { name: K; data: TOverlayData[K] };
}[keyof TOverlayData];
