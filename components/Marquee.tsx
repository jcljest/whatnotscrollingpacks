import React, { useMemo } from 'react';
import { PackImage, AppSettings } from '../types';

interface MarqueeProps {
  images: PackImage[];
  settings: AppSettings;
  isPaused: boolean;
  onImageClick: (img: PackImage) => void;
}

export const Marquee: React.FC<MarqueeProps> = ({ images, settings, isPaused, onImageClick }) => {
  // We duplicate images to ensure seamless scrolling.
  // If we have few images, we might need to duplicate them multiple times to fill the screen width + buffer.
  const displayImages = useMemo(() => {
    if (images.length === 0) return [];
    // Ensure we have enough items for a smooth loop. 
    // A simple heuristic is to have at least 10 items or fill a hypothetical large width.
    let list = [...images];
    while (list.length < 10) {
      list = [...list, ...images];
    }
    // Double it once more for the seamless CSS loop mechanism
    return [...list, ...list];
  }, [images]);

  // CSS variables for inline control
  const style = {
    '--marquee-duration': `${settings.animationDuration}s`,
  } as React.CSSProperties;

  return (
    <div 
      className="relative w-full overflow-hidden flex items-center" 
      style={{ height: `${settings.itemHeight + 40}px`, ...style }}
    >
      {/* The scrolling track */}
      <div 
        className={`flex w-max animate-scroll ${isPaused ? 'paused' : ''} hover:pause`}
      >
        {displayImages.map((img, index) => (
          <div
            key={`${img.id}-${index}`}
            className="flex-shrink-0 transition-transform hover:scale-105 cursor-pointer relative group"
            style={{ 
              height: `${settings.itemHeight}px`,
              marginRight: `${settings.gap}px`
            }}
            onClick={() => onImageClick(img)}
          >
            <img
              src={img.url}
              alt={img.name}
              className="h-full w-auto object-contain rounded-md shadow-lg select-none pointer-events-none"
              draggable={false}
            />
            
            {/* Hover overlay name */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center rounded-md pointer-events-none">
              <span className="text-white text-xs font-bold bg-black/60 px-2 py-1 mb-2 rounded backdrop-blur-sm">
                {img.name}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};