const round = (value) => Math.round(value * 100) / 100;

export const toPoint = (angle, radius) => {
  const radians = (angle * Math.PI) / 180;

  return {
    x: round(50 + radius * Math.cos(radians)),
    y: round(50 + radius * Math.sin(radians)),
  };
};

export const distribute = (count, startAngle) =>
  Array.from(
    { length: count },
    (_, i) => startAngle + (i * 360) / Math.max(count, 1),
  );

export const clampLevel = (level) =>
  Math.min(5, Math.max(0, Number(level) || 0));
