
import React from 'react';

interface DynamicBackgroundProps {
  url?: string;
  overlayOpacity?: number;
}

export const DynamicBackground: React.FC<DynamicBackgroundProps> = ({ url, overlayOpacity = 0.72 }) => {
  const isVideo = url ? (
    url.toLowerCase().endsWith('.mp4') || 
    url.toLowerCase().endsWith('.webm') || 
    url.toLowerCase().endsWith('.ogg')
  ) : false;

  return (
    <div 
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-slate-950"
      style={{ backgroundColor: '#020617' }}
    >
      {url && (
        isVideo ? (
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute min-w-full min-h-full object-cover"
          >
            <source src={url} type={`video/${url.split('.').pop()}`} />
          </video>
        ) : (
          <img 
            src={url} 
            alt="" 
            className="absolute min-w-full min-h-full object-cover"
            referrerPolicy="no-referrer"
          />
        )
      )}
      
      {/* Black Header/Overlay for Luxury Look */}
      <div 
        className="absolute inset-0 bg-slate-950" 
        style={{ 
          opacity: overlayOpacity,
          backgroundColor: '#020617'
        }}
      ></div>
      
      {/* Subtle Gradient for depth */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/30"></div>
    </div>
  );
};
