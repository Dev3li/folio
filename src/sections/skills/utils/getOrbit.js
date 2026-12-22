import { distribute, toPoint } from "../utils/geometry";

const ORBIT_STYLES = [
  { dash: "1.4 2.6", width: 0.3, speed: 90 },
  { dash: "0.45 1.5", width: 0.45, speed: 55 },
  { dash: "3.2 2.4", width: 0.28, speed: 72 },
];

const angularGap = (a, b) => Math.abs(((a - b + 540) % 360) - 180);

function getBestAngles(
  itemCount,
  preferredStart,
  radius,
  labelAngle,
  placedPoints,
) {
  let best = null;

  const labelPoint = toPoint(labelAngle, radius);

  for (let start = 0; start < 360; start += 1) {
    const candidateAngles = distribute(itemCount, start);

    let minDistance = Infinity;

    for (const angle of candidateAngles) {
      const point = toPoint(angle, radius);

      for (const placed of [...placedPoints, labelPoint]) {
        minDistance = Math.min(
          minDistance,
          Math.hypot(point.x - placed.x, point.y - placed.y),
        );
      }
    }

    const preferredDistance = Math.min(
      Math.abs(start - preferredStart),
      360 - Math.abs(start - preferredStart),
    );

    if (
      !best ||
      minDistance > best.minDistance + 1e-9 ||
      (Math.abs(minDistance - best.minDistance) < 1e-9 &&
        preferredDistance < best.preferredDistance)
    ) {
      best = {
        angles: candidateAngles,
        minDistance,
        preferredDistance,
      };
    }
  }

  return best.angles;
}

function staggerAngles(angles, previousRingAngles) {
  if (previousRingAngles.length === 0) {
    return angles;
  }

  const nearestGap = (angle) =>
    Math.min(...previousRingAngles.map((other) => angularGap(angle, other)));

  return angles.map((angle) => {
    let current = angle;

    for (let step = 0; step < 7; step += 1) {
      const gap = nearestGap(current);

      if (gap >= 14) break;

      const clockwise = nearestGap(current + 2);
      const counterClockwise = nearestGap(current - 2);

      if (Math.max(clockwise, counterClockwise) <= gap) {
        break;
      }

      current += clockwise >= counterClockwise ? 2 : -2;
    }

    return current;
  });
}

export function getOrbit(
  categoryIndex,
  categoryCount,
  itemCount,
  placedPoints = [],
  previousRingAngles = [],
) {
  const spread = categoryCount <= 1 ? 0.5 : categoryIndex / (categoryCount - 1);

  const style = ORBIT_STYLES[categoryIndex % ORBIT_STYLES.length];

  const radius = Math.round((43 - spread * 17) * 100) / 100;

  const labelAngle = (180 + categoryIndex * 115) % 360;

  const preferredStart = (categoryIndex * 47) % 360;

  let angles = distribute(itemCount, preferredStart);

  if (itemCount > 0 && placedPoints.length > 0) {
    angles = getBestAngles(
      itemCount,
      preferredStart,
      radius,
      labelAngle,
      placedPoints,
    );
  }

  angles = staggerAngles(angles, previousRingAngles);

  return {
    radius,
    angles,
    labelAngle,
    ...style,
    reverse: categoryIndex % 2 === 1,
  };
}
