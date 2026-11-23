import React from 'react';
import { useStore } from '../context/StoreContext';

/**
 * Snack & Culinary Corner Ornaments for Hero Header
 * Top Left: Spicy noodles bowl & chili accent
 * Top Right: Refreshing fruit tea & crispy skewer accent
 */

export const FloralCornerTopLeft: React.FC<{ className?: string; src?: string }> = ({ className = '', src }) => {
  const { settings } = useStore();
  const leftImage = settings.floralCornerTopLeftImage ?? settings.floralCornerTopImage;
  if (leftImage === 'none' || leftImage === '') return null;
  const imgSrc = src || leftImage || '/images/snack/snack-corner-noodles-spicy.svg';
  return (
    <div className={`pointer-events-none select-none overflow-hidden ${className}`}>
      <img
        src={imgSrc}
        alt="Góc món ngon mỳ cay"
        className="w-full h-full object-contain opacity-95 transition-transform duration-500 hover:scale-105"
      />
    </div>
  );
};

export const FloralCornerTopRight: React.FC<{ className?: string; src?: string }> = ({ className = '', src }) => {
  const { settings } = useStore();
  const rightImage = settings.floralCornerTopRightImage ?? settings.floralCornerTopImage;
  if (rightImage === 'none' || rightImage === '') return null;
  // If user supplies a custom symmetric image, honor shouldFlip; for our asymmetric tea cup graphic, keep natural orientation
  const isDefaultSvg = rightImage === '/images/snack/snack-corner-tea-crispy.svg' || !rightImage;
  const shouldFlip = !isDefaultSvg && settings.floralCornerTopRightFlip !== false;
  const imgSrc = src || rightImage || '/images/snack/snack-corner-tea-crispy.svg';
  return (
    <div className={`pointer-events-none select-none overflow-hidden ${className}`}>
      <img
        src={imgSrc}
        alt="Góc trà sữa ăn vặt"
        className={`w-full h-full object-contain ${shouldFlip ? '-scale-x-100' : ''} opacity-95 transition-transform duration-500 hover:scale-105`}
      />
    </div>
  );
};

export const FloralCornerBottomLeft: React.FC<{ className?: string; src?: string }> = ({ className = '', src }) => {
  const { settings } = useStore();
  const imgSrc = src || settings.floralCornerBottomImage || '/images/snack/snack-corner-noodles-spicy.svg';
  return (
    <div className={`pointer-events-none select-none overflow-hidden ${className}`}>
      <img
        src={imgSrc}
        alt="Góc dưới trái"
        className="w-full h-full object-contain -scale-y-100 opacity-60"
      />
    </div>
  );
};

export const FloralCornerBottomRight: React.FC<{ className?: string; src?: string }> = ({ className = '', src }) => {
  const { settings } = useStore();
  const imgSrc = src || settings.floralCornerBottomImage || '/images/snack/snack-corner-tea-crispy.svg';
  return (
    <div className={`pointer-events-none select-none overflow-hidden ${className}`}>
      <img
        src={imgSrc}
        alt="Góc dưới phải"
        className="w-full h-full object-contain -scale-x-100 -scale-y-100 opacity-60"
      />
    </div>
  );
};

/**
 * Gentle floating warm culinary amber sparks & steam embers in hero background
 */
export const FloatingPetals: React.FC = () => {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden select-none">
      <div className="absolute top-1/4 left-1/6 w-3 h-4 bg-gradient-to-br from-orange-300/40 to-amber-400/20 rounded-full blur-[0.5px] rotate-45 animate-pulse" />
      <div className="absolute top-1/3 right-1/5 w-4 h-5 bg-gradient-to-br from-amber-300/40 to-yellow-300/20 rounded-full blur-[0.5px] -rotate-12 animate-pulse" style={{ animationDelay: '1.2s' }} />
      <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-gradient-to-br from-orange-400/30 to-red-400/10 rounded-full blur-[0.5px] rotate-12 animate-pulse" style={{ animationDelay: '2.5s' }} />
      <div className="absolute bottom-1/3 right-1/4 w-3.5 h-4 bg-gradient-to-br from-amber-400/35 to-orange-300/20 rounded-full blur-[0.5px] rotate-45 animate-pulse" style={{ animationDelay: '1.8s' }} />
    </div>
  );
};
