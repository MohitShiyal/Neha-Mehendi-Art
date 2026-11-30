'use client';

import React from 'react';
import { AnimatedTopDock } from '@/shaders/animated-top-dock/AnimatedTopDock';
import '@/shaders/threeui.css';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-40 w-full py-2.5 px-2 sm:px-4 md:px-6 pointer-events-none transition-all duration-300">
      <div className="max-w-7xl mx-auto pointer-events-auto">
        <AnimatedTopDock
          variant="sable"
          proximity={122}
          spring={0.19}
          damping={0.70}
          widthGrowth={17}
          heightGrowth={16}
          drop={4}
        />
      </div>
    </header>
  );
};
