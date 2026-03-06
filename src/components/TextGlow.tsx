import { useRef, useEffect, useState, ReactNode } from 'react';
import { motion } from 'motion/react';

interface TextGlowProps {
  text?: string;
  className?: string;
  children?: ReactNode;
  textAlignment?: 'center' | 'top' | 'bottom';
}

export default function TextGlow({ text = "NextGen", className = "", children, textAlignment = 'center' }: TextGlowProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const alignmentClasses = {
    center: 'items-center',
    top: 'items-start pt-10 md:pt-20',
    bottom: 'items-end pb-10 md:pb-20',
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      setCursor({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
      setOpacity(1);
    };

    const handleMouseLeave = () => {
      setOpacity(0);
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className={`relative flex items-center justify-center w-full h-[400px] bg-black overflow-hidden select-none ${className}`}
    >
      {/* Base Text (Dim Outline) */}
      <div className={`absolute inset-0 flex justify-center pointer-events-none ${alignmentClasses[textAlignment]}`}>
        <h1 className="text-[15vw] md:text-[12vw] font-bold tracking-tighter text-transparent leading-none" style={{ WebkitTextStroke: '1px rgba(255, 255, 255, 0.1)' }}>
          {text}
        </h1>
      </div>

      {/* Glowing Text (Revealed by Mask) */}
      <div 
        className={`absolute inset-0 flex justify-center pointer-events-none transition-opacity duration-300 ${alignmentClasses[textAlignment]}`}
        style={{
          opacity,
          maskImage: `radial-gradient(300px circle at ${cursor.x}px ${cursor.y}px, black 0%, transparent 100%)`,
          WebkitMaskImage: `radial-gradient(300px circle at ${cursor.x}px ${cursor.y}px, black 0%, transparent 100%)`,
        }}
      >
        <h1 
          className="text-[15vw] md:text-[12vw] font-bold tracking-tighter text-transparent leading-none bg-clip-text bg-gradient-to-r from-red-500 via-pink-500 to-purple-600 drop-shadow-[0_0_15px_rgba(236,72,153,0.5)]"
          style={{ WebkitTextStroke: '1px transparent' }}
        >
          {text}
        </h1>
      </div>

      {/* Cursor Glow Spot */}
      <motion.div
        className="pointer-events-none absolute w-[400px] h-[400px] rounded-full bg-gradient-to-r from-red-500/10 via-pink-500/10 to-purple-600/10 blur-3xl"
        animate={{
          x: cursor.x - 200,
          y: cursor.y - 200,
          opacity: opacity,
        }}
        transition={{
          type: "tween",
          ease: "backOut",
          duration: 0.2
        }}
      />

      {/* Content Children */}
      <div className="relative z-10 w-full">
        {children}
      </div>
    </div>
  );
}
