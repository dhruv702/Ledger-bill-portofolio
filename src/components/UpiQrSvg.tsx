import React, { useMemo } from 'react';

interface UpiQrSvgProps {
  value: string;
  size?: number;
  fgColor?: string;
  bgColor?: string;
  className?: string;
}

/**
 * Renders a deterministic QR-like matrix SVG with authentic finder patterns
 * representing LedgerBill's on-device ZXing UPI QR generation.
 */
export const UpiQrSvg: React.FC<UpiQrSvgProps> = ({
  value,
  size = 84,
  fgColor = '#0f172a',
  bgColor = '#ffffff',
  className = '',
}) => {
  const cells = useMemo(() => {
    const grid = 21;
    let seed = 0;
    for (let i = 0; i < value.length; i++) {
      seed = (seed * 31 + value.charCodeAt(i)) >>> 0;
    }

    const isFinder = (r: number, c: number) => {
      const topLeft = r < 7 && c < 7;
      const topRight = r < 7 && c >= grid - 7;
      const bottomLeft = r >= grid - 7 && c < 7;
      return { topLeft, topRight, bottomLeft };
    };

    const finderPixel = (r: number, c: number, r0: number, c0: number) => {
      const dr = r - r0;
      const dc = c - c0;
      if (dr === 0 || dr === 6 || dc === 0 || dc === 6) return true;
      if (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4) return true;
      return false;
    };

    const rects: Array<{ r: number; c: number }> = [];
    for (let r = 0; r < grid; r++) {
      for (let c = 0; c < grid; c++) {
        const f = isFinder(r, c);
        let on = false;
        if (f.topLeft) on = finderPixel(r, c, 0, 0);
        else if (f.topRight) on = finderPixel(r, c, 0, grid - 7);
        else if (f.bottomLeft) on = finderPixel(r, c, grid - 7, 0);
        else if ((r === 7 && (c < 8 || c >= grid - 8)) || (c === 7 && (r < 8 || r >= grid - 8))) {
          on = false;
        } else if (r === 6 || c === 6) {
          on = (r + c) % 2 === 0;
        } else {
          const h = ((seed ^ (r * 73856093) ^ (c * 19349663)) >>> 0) % 11;
          on = h < 5;
        }
        if (on) rects.push({ r, c });
      }
    }
    return { grid, rects };
  }, [value]);

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${cells.grid} ${cells.grid}`}
      className={className}
      role="img"
      aria-label="UPI Payment QR Code"
    >
      <rect width={cells.grid} height={cells.grid} fill={bgColor} rx="1" />
      {cells.rects.map(({ r, c }) => (
        <rect key={`${r}-${c}`} x={c} y={r} width={1} height={1} fill={fgColor} />
      ))}
    </svg>
  );
};
