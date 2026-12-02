"use client";

import React from "react";

/**
 * Full-bleed HD photorealistic aerial background showcasing a tropical
 * Indonesian volcanic island archipelago, coral reefs, rainforest, and ocean
 * with a balanced top scrim for crisp white headline contrast.
 */
export function GeosphereHeroVisual() {
  return (
    <div className="absolute inset-0 pointer-events-none select-none overflow-hidden bg-[#002244]">
      {/* High-Definition Photorealistic Aerial Geography Photography */}
      <img
        src="/images/hero-geosfer-realistic-hd.jpg"
        alt="Foto Udara Realistis Kepulauan Vulkanik Nusantara"
        className="w-full h-full object-cover object-center brightness-[0.98] contrast-[1.04] saturate-[1.06] select-none pointer-events-none"
      />

      {/* Smooth Upper Contrast Scrim so White Headline Text Stays Sharp Over Sky & Clouds */}
      <div
        className="absolute inset-x-0 top-0 h-[60%] pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(0, 18, 42, 0.72) 0%, rgba(0, 26, 56, 0.42) 48%, rgba(0, 31, 63, 0) 100%)",
        }}
      />

      {/* Soft Bottom Transition towards Overlapping White Content Sheet */}
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white/75 via-white/15 to-transparent pointer-events-none" />
    </div>
  );
}
