'use client';

import { useState, type ImgHTMLAttributes } from 'react';

interface SafeImgProps extends ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc: string;
}

export default function SafeImg({ src, fallbackSrc, onError, ...rest }: SafeImgProps) {
  const [imgSrc, setImgSrc] = useState(typeof src === 'string' && src ? src : fallbackSrc);

  return (
    <img
      {...rest}
      src={imgSrc}
      onError={(e) => {
        if (imgSrc !== fallbackSrc) {
          setImgSrc(fallbackSrc);
        }
        onError?.(e);
      }}
    />
  );
}
