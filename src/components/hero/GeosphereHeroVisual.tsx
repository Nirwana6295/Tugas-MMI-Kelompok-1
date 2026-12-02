"use client";

import React from "react";

/**
 * Full-bleed HD 2D remastered geography illustration featuring the Indonesian
 * archipelago (volcanoes, rice terraces, waterfall, snow peaks, coral reef,
 * mangroves, lighthouse, and sailboat) seamlessly extended into a deep navy starry sky.
 */
export function GeosphereHeroVisual() {
  return (
    <div className="absolute inset-0 pointer-events-none select-none overflow-hidden bg-[#001429]">
      {/* High-Resolution 2D Remastered Indonesian Archipelago Illustration */}
      <img
        src="/images/hero-geosfer-2d-remaster-hd.jpg"
        alt="Ilustrasi 2D Kepulauan Geosfer Indonesia HD"
        className="w-full h-full object-cover object-bottom brightness-[1.02] contrast-[1.04] saturate-[1.06] select-none pointer-events-none"
      />

      {/* Subtle Twinkling Stars in Upper Deep Navy Sky */}
      <div className="absolute inset-x-0 top-0 h-[40%] pointer-events-none overflow-hidden">
        <span className="absolute top-[14%] left-[12%] w-1 h-1 rounded-full bg-white/75 animate-pulse" />
        <span className="absolute top-[24%] left-[25%] w-1 h-1 rounded-full bg-[#7FB3D5]/75 animate-pulse [animation-delay:0.6s]" />
        <span className="absolute top-[12%] left-[44%] w-1 h-1 rounded-full bg-white/65 animate-pulse [animation-delay:1.2s]" />
        <span className="absolute top-[20%] right-[30%] w-1 h-1 rounded-full bg-white/75 animate-pulse [animation-delay:0.4s]" />
        <span className="absolute top-[16%] right-[14%] w-1.5 h-1.5 rounded-full bg-[#7FB3D5]/80 animate-pulse [animation-delay:0.9s]" />
        <span className="absolute top-[30%] right-[8%] w-1 h-1 rounded-full bg-white/60 animate-pulse [animation-delay:1.5s]" />
      </div>

      {/* Soft Bottom Transition towards Overlapping White Content Sheet */}
      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white/70 via-white/15 to-transparent pointer-events-none" />
    </div>
  );
}
