'use client';

import React from "react";
import { CharacterCarousel } from "./CharacterCarousel";
import "../threeui.css";

export function Scene() {
  return (
    <div className="shader-frame">
      <CharacterCarousel
        variant="filmstrip"
        speed={1.00}
        scale={1.00}
        opacity={1.00}
        hue={0}
        saturation={1.00}
        brightness={1.00}
      />
    </div>
  );
}
