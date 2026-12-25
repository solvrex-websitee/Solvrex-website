"use client";

import { useEffect, useState } from "react";
import FluxLines from "./FluxLines";

export function FluxLinesBackground() {
  const [dark, setDark] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [compact, setCompact] = useState(false);
  const [coarsePointer, setCoarsePointer] = useState(false);
  const [dpr, setDpr] = useState(1);

  useEffect(() => {
    const root = document.documentElement;
    const readTheme = () => setDark(root.getAttribute("data-theme") === "dark" || root.classList.contains("dark"));
    readTheme();
    const themeObserver = new MutationObserver(readTheme);
    themeObserver.observe(root, { attributes: true, attributeFilter: ["data-theme", "class"] });

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compactQuery = window.matchMedia("(max-width: 768px)");
    const pointerQuery = window.matchMedia("(pointer: coarse)");
    const readMedia = () => {
      setReducedMotion(motionQuery.matches);
      setCompact(compactQuery.matches);
      setCoarsePointer(pointerQuery.matches);
      setDpr(compactQuery.matches ? 1 : Math.min(window.devicePixelRatio || 1, 1.5));
    };
    readMedia();
    motionQuery.addEventListener("change", readMedia);
    compactQuery.addEventListener("change", readMedia);
    pointerQuery.addEventListener("change", readMedia);

    return () => {
      themeObserver.disconnect();
      motionQuery.removeEventListener("change", readMedia);
      compactQuery.removeEventListener("change", readMedia);
      pointerQuery.removeEventListener("change", readMedia);
    };
  }, []);

  if (reducedMotion) return null;

  const mobile = compact || coarsePointer;

  return (
    <div className="sx-flux-lines" aria-hidden="true">
      <FluxLines
        colors={["#3b82f6", "#3b82f6", "#ffffff"]}
        speed={mobile ? 0.28 : 0.35}
        scale={1.2}
        turbulence={0.9}
        fluidity={0.12}
        rimWidth={0.18}
        sharpness={2.2}
        shimmer={1.2}
        glow={dark ? 1.4 : 1.2}
        lineWidth={1.1}
        flowDirection="down"
        opacity={dark ? (mobile ? 0.34 : 0.42) : mobile ? 0.22 : 0.28}
        mouseInteraction={!mobile}
        mouseStrength={0.55}
        mouseRadius={0.35}
        clickSwirl={!mobile}
        intro={!mobile}
        lightMode={!dark}
        transparent={false}
        backgroundColor={dark ? "#151518" : "#ffffff"}
        dpr={dpr}
      />
    </div>
  );
}
