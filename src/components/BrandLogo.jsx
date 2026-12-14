import React, { useState, useEffect } from 'react';

export default function BrandLogo({
  src,
  alt,
  className = 'h-9 w-auto',
  variant = 'color', // 'color' | 'white'
}) {
  const [processedSrc, setProcessedSrc] = useState(src);

  useEffect(() => {
    const img = new Image();
    img.src = src;

    img.onload = () => {
      try {
        const w = img.naturalWidth || img.width;
        const h = img.naturalHeight || img.height;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);

        const imgData = ctx.getImageData(0, 0, w, h);
        const data = imgData.data;

        let minX = w,
          minY = h,
          maxX = 0,
          maxY = 0;
        let found = false;

        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            const idx = (y * w + x) * 4;
            const r = data[idx];
            const g = data[idx + 1];
            const b = data[idx + 2];
            const a = data[idx + 3];

            if (a > 12) {
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;
              found = true;

              if (variant === 'white') {
                const isWarmAccent = r - g > 30 && r > b;
                if (!isWarmAccent) {
                  data[idx] = 255;
                  data[idx + 1] = 255;
                  data[idx + 2] = 255;
                }
              }
            }
          }
        }

        ctx.putImageData(imgData, 0, 0);

        if (found && maxX > minX && maxY > minY) {
          const trimW = maxX - minX + 1;
          const trimH = maxY - minY + 1;
          const out = document.createElement('canvas');
          out.width = trimW;
          out.height = trimH;
          out.getContext('2d').drawImage(canvas, minX, minY, trimW, trimH, 0, 0, trimW, trimH);
          setProcessedSrc(out.toDataURL('image/png'));
        } else {
          setProcessedSrc(canvas.toDataURL('image/png'));
        }
      } catch {
        setProcessedSrc(src);
      }
    };

    img.onerror = () => setProcessedSrc(src);
  }, [src, variant]);

  return (
    <img
      src={processedSrc}
      alt={alt}
      className={`${className} object-contain select-none`}
    />
  );
}