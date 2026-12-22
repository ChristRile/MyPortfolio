import { useEffect, useRef, useState, useSyncExternalStore } from "react";

interface CurvatureMap {
  url: string;
  scale: number;
  scanlines: string;
}

const VERTICAL_BEND = 0.046;

// Draw the fine lines as curves to avoid pixel steps from the displacement filter.
function createScanlines(height: number) {
  let path = "";
  for (let row = 2; row < height; row += 4) {
    const y = row / height;
    const bend = (1 - 2 * y) * VERTICAL_BEND;
    path += `M0 ${y + bend} Q.5 ${y - bend} 1 ${y + bend}`;
  }
  return path;
}

// Inverse barrel distortion. The top and side bends match the CRT outline.
// Keep the centre nearly flat so small type and controls stay readable.
function createMap(width: number, height: number): CurvatureMap | null {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const context = canvas.getContext("2d");
  if (!context) return null;

  const bendX = width * 0.023;
  const bendY = height * VERTICAL_BEND;
  const scale = 2 * Math.max(bendX, bendY);
  const pixels = context.createImageData(size, size);

  // Red and green encode horizontal and vertical sampling offsets, respectively.
  for (let row = 0; row < size; row++) {
    const y = (2 * row + 1) / size - 1;
    for (let column = 0; column < size; column++) {
      const x = (2 * column + 1) / size - 1;
      const index = 4 * (row * size + column);
      const dx = x * (bendX * y * y - width * 0.016 * (1 - x * x));
      const dy = y * (bendY * x * x - height * 0.016 * (1 - y * y));
      pixels.data[index] = 255 * (0.5 + dx / scale);
      pixels.data[index + 1] = 255 * (0.5 + dy / scale);
      pixels.data[index + 3] = 255;
    }
  }
  context.putImageData(pixels, 0, 0);
  return { url: canvas.toDataURL(), scale, scanlines: createScanlines(height) };
}

// A phone can report a desktop-sized viewport after rotation or browser zoom.
const flatDisplay =
  typeof window === "undefined"
    ? null
    : window.matchMedia(
        "(max-width: 767px), (max-width: 1024px) and (max-height: 500px), (pointer: coarse) and (hover: none)",
      );

function subscribeToDisplay(change: () => void) {
  flatDisplay?.addEventListener("change", change);
  return () => flatDisplay?.removeEventListener("change", change);
}

export function useFlatDisplay() {
  return useSyncExternalStore(
    subscribeToDisplay,
    () => flatDisplay?.matches ?? true,
    () => true,
  );
}

export function useCRTCurvature(flat: boolean) {
  const pictureRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<CurvatureMap | null>(null);

  useEffect(() => {
    const picture = pictureRef.current;
    if (flat || !picture || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setMap(!width || !height ? null : createMap(width, height));
    });
    observer.observe(picture);
    return () => observer.disconnect();
  }, [flat]);

  return { pictureRef, map: flat ? null : map };
}
