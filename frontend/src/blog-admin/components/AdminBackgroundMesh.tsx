import React, { useState } from 'react';

interface AdminBackgroundMeshProps {
  imageSrc?: string;
  className?: string;
}

/**
 * AdminBackgroundMesh
 * 
 * Provides an authentic, full-section background image of solar installations
 * for the Blog Admin dashboard, layered with a high-end frosted glass overlay,
 * subtle ambient solar mesh glows, and precision telemetry accents.
 */
export const AdminBackgroundMesh: React.FC<AdminBackgroundMeshProps> = ({
  imageSrc = '/images/solar-installation.webp',
  className = '',
}) => {
  const [currentImg, setCurrentImg] = useState(imageSrc);

  const handleImgError = () => {
    // Graceful fallback cascade to ensure an authentic solar image is always loaded
    if (currentImg === '/images/solar-installation.webp') {
      setCurrentImg('/images/hero/hero-desktop1.webp');
    } else if (currentImg === '/images/hero/hero-desktop1.webp') {
      setCurrentImg('/images/banners/commercial-solar.webp');
    }
  };

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden z-0 select-none transform-gpu will-change-transform ${className}`}
      aria-hidden="true"
    >
      {/* 1. Real High-Resolution Background Image with minimal, velvety frosted blur */}
      <img
        src={currentImg}
        alt="Teck Solar Admin Background"
        onError={handleImgError}
        className="absolute inset-0 w-full h-full object-cover object-center filter saturate-[1.1] brightness-[1.0] blur-[22px] md:blur-[28px] scale-[1.08] pointer-events-none transform-gpu"
      />

      {/* 2. Frosted Glass Soft Neutral Overlay (Ensures clean contrast and minimal aesthetic) */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-slate-50/70 via-white/55 to-slate-100/80 pointer-events-none"
      />

      {/* 3. Subtle Ambient Solar Blobs (Hardware-accelerated standard opacity gradients) */}
      <div
        className="absolute -top-[10%] -left-[5%] w-[45vw] h-[45vw] max-w-[650px] max-h-[650px] rounded-full blur-[80px] opacity-45 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(56, 189, 248, 0.40) 0%, rgba(99, 102, 241, 0.15) 50%, transparent 70%)',
        }}
      />
      <div
        className="absolute top-[8%] -right-[8%] w-[42vw] h-[42vw] max-w-[600px] max-h-[600px] rounded-full blur-[90px] opacity-40 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(245, 158, 11, 0.35) 0%, rgba(236, 72, 153, 0.15) 45%, transparent 70%)',
        }}
      />

      {/* 4. Smooth Vignette for Content Focus */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 95% 90% at 50% 30%, transparent 25%, rgba(248, 250, 252, 0.30) 65%, rgba(248, 250, 252, 0.65) 100%)',
        }}
      />
    </div>
  );
};
