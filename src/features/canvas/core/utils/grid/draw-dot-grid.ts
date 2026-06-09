import type { TViewport } from '../../model/canvas-models';

const BASE_STEP = 24;
const DOT_RADIUS = 1;
const DOT_COLOR = 'rgba(148, 163, 184, 0.5)'; // slate-400/50

export const drawDotGrid = (
  ctx: CanvasRenderingContext2D,
  viewport: TViewport,
  width: number,
  height: number,
): void => {
  // Отчищаем канвас на всю его ширину и высоту
  ctx.clearRect(0, 0, width, height);

  // В зависимости от scale - расстояние между точками увеличиватся
  const step = BASE_STEP * viewport.scale;
  const offsetX = ((viewport.translateX % step) + step) % step;
  const offsetY = ((viewport.translateY % step) + step) % step;

  ctx.fillStyle = DOT_COLOR;

  // Отрисовываем по гориз/вертикали колличество точек - столько сколько возможно, в зависимости от step
  for (let x = offsetX; x < width; x += step) {
    for (let y = offsetY; y < height; y += step) {
      ctx.beginPath();
      ctx.arc(x, y, DOT_RADIUS, 0, Math.PI * 2);
      ctx.fill();
    }
  }
};
