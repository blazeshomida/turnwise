/**
 * The shared open and close motion for menus and popovers: they grow out of
 * Base UI's anchor point on the menus' spring (--ease-corner-spring, set by
 * the navigation Layout) and fade quickly on the way out. With reduced motion
 * they only fade. Morphing menus (More, Widgets) and sheets animate with
 * Motion and Base UI's Drawer instead, because their surfaces change shape.
 */
export const popupGrowClass =
  "origin-(--transform-origin) [transition:scale_750ms_var(--ease-corner-spring),opacity_160ms_ease-out] data-ending-style:scale-50 data-ending-style:opacity-0 data-ending-style:[transition:scale_180ms_cubic-bezier(0.4,0,1,1),opacity_140ms_ease-in] data-starting-style:scale-50 data-starting-style:opacity-0 motion-reduce:[transition:opacity_150ms_ease]! motion-reduce:data-ending-style:scale-100 motion-reduce:data-starting-style:scale-100";
