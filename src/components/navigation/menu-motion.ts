import { spring } from "motion/react";

/**
 * The spring behind the chrome's small motions: a slightly bouncy spring that
 * rises past its target and settles, sampled as a CSS linear() easing so CSS
 * transitions (the tab icons' scrub scale, the Display menu and hints) can use
 * it.
 */
const cornerSpring = { type: "spring", stiffness: 340, damping: 20, mass: 1 } as const;

function linearEasing(options: typeof cornerSpring, durationMs: number) {
  const points = 40;
  // Tiny rest thresholds keep the sampled curve from snapping to 1 before it ends.
  const generator = spring({ ...options, keyframes: [0, 1], restDelta: 1e-6, restSpeed: 1e-6 });
  const values = Array.from({ length: points }, (_, i) =>
    i === points - 1
      ? 1
      : Math.round(generator.next((durationMs * i) / (points - 1)).value * 1000) / 1000,
  );
  return `linear(${values.join(",")})`;
}

/** The spring over 750ms: about 13% past its target before it settles. */
export const cornerSpringEase = linearEasing(cornerSpring, 750);
