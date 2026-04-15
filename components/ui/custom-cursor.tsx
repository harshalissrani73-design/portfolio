"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

const interactiveSelector =
  "a, button, input, textarea, [role='button'], [data-cursor='interactive']";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [interactive, setInteractive] = useState(false);

  const pointerX = useMotionValue(-100);
  const pointerY = useMotionValue(-100);
  const ringX = useSpring(pointerX, { stiffness: 280, damping: 28, mass: 0.5 });
  const ringY = useSpring(pointerY, { stiffness: 280, damping: 28, mass: 0.5 });
  const dotX = useSpring(pointerX, { stiffness: 720, damping: 46, mass: 0.2 });
  const dotY = useSpring(pointerY, { stiffness: 720, damping: 46, mass: 0.2 });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(pointer: fine)");

    const handleChange = () => {
      const active = mediaQuery.matches;
      setEnabled(active);
      document.documentElement.classList.toggle("has-custom-cursor", active);
    };

    handleChange();
    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const handleMove = (event: MouseEvent) => {
      pointerX.set(event.clientX);
      pointerY.set(event.clientY);
    };

    const handleOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      setInteractive(Boolean(target?.closest(interactiveSelector)));
    };

    const handleDown = () => setInteractive(true);
    const handleUp = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      setInteractive(Boolean(target?.closest(interactiveSelector)));
    };

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseover", handleOver);
    window.addEventListener("mousedown", handleDown);
    window.addEventListener("mouseup", handleUp);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseover", handleOver);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
    };
  }, [enabled, pointerX, pointerY]);

  if (!enabled) {
    return null;
  }

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[90] h-10 w-10 rounded-full border border-white/28 bg-white/[0.03] mix-blend-screen"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          scale: interactive ? 1.75 : 1,
          borderColor: interactive ? "rgba(195,23,45,0.9)" : "rgba(255,255,255,0.28)",
          backgroundColor: interactive ? "rgba(37,99,255,0.08)" : "rgba(255,255,255,0.03)"
        }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[91] h-2.5 w-2.5 rounded-full bg-white"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
          scale: interactive ? 0.2 : 1,
          backgroundColor: interactive ? "rgb(37,99,255)" : "rgb(255,255,255)"
        }}
        transition={{ duration: 0.12 }}
      />
    </>
  );
}
