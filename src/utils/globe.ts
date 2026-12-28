import { LAND_MASK } from '../data/globe';

const RAD = Math.PI / 180;
/** Lomé, puis l'inclinaison qui la place un peu sous le centre du disque (30 / 300 du rayon) */
export const LOME = { lon: 1.22, lat: 6.13 };
const TILT = LOME.lat * RAD + Math.asin(0.1);
const SIN_TILT = Math.sin(TILT);
const COS_TILT = Math.cos(TILT);

/** Point d'une sphère de rayon 1 : axe z vers le pôle Nord */
export type Point = readonly [x: number, y: number, z: number];

export function toPoint(lon: number, lat: number): Point {
  return [Math.cos(lat * RAD) * Math.cos(lon * RAD), Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD)];
}

/** Projection orthographique : x vers la droite, y vers le bas, `depth` positif sur la face visible. */
export function projector(lon: number) {
  const c = Math.cos(lon * RAD);
  const s = Math.sin(lon * RAD);
  return ([x, y, z]: Point) => {
    const front = x * c + y * s;
    return { x: y * c - x * s, y: SIN_TILT * front - COS_TILT * z, depth: COS_TILT * front + SIN_TILT * z };
  };
}

export function landPoints(): Point[] {
  const bytes = atob(LAND_MASK);
  const points: Point[] = [];
  let bit = 0;
  for (let row = 0; row < 59; row++) {
    const lat = -87 + row * 3;
    const count = Math.max(1, Math.round(120 * Math.cos(lat * RAD)));
    for (let i = 0; i < count; i++, bit++) {
      if (bytes.charCodeAt(bit >> 3) & (1 << (bit & 7))) points.push(toPoint(-180 + (360 * (i + (row % 2) / 2)) / count, lat));
    }
  }
  return points;
}

/** Méridiens et parallèles, tous les 30 degrés */
export function gridLines(): Point[][] {
  const lines: Point[][] = [];
  for (let lon = -180; lon < 180; lon += 30) lines.push(Array.from({ length: 35 }, (_, i) => toPoint(lon, -85 + i * 5)));
  for (let lat = -60; lat <= 60; lat += 30) lines.push(Array.from({ length: 73 }, (_, i) => toPoint(-180 + i * 5, lat)));
  return lines;
}
