/* ==========================================================================
   Zincate Effects Bootstrap (loaded once after React AppShell mounts)
   Initializes Motion, Atmosphere, Seasonal Xmas & Theme Manager.
   ========================================================================== */
export async function bootstrapLegacyEffects(): Promise<void> {
  await import('./motion/motion.js');
  await import('./atmosphere/atmo-config.js');
  await import('./atmosphere/atmo-scenes.js');
  await import('./atmosphere/atmo-background.js');
  await import('./atmosphere/atmo-rain-renderer.js');
  await import('./atmosphere/atmo-glass-renderer.js');
  await import('./atmosphere/atmo-sky-renderer.js');
  await import('./atmosphere/atmo-canvas.js');
  await import('./atmosphere/atmo-route-transition.js');
  await import('./atmosphere/atmo-transition.js');
  await import('./atmosphere/atmo-widgets.js');
  await import('./atmosphere/index.js');

  await import('./seasonal/xmas-config.js');
  await import('./seasonal/xmas-scenes.js');
  await import('./seasonal/santa-avalanche.js');
  await import('./seasonal/avalanche.js');
  await import('./seasonal/snowfall.js');
  await import('./seasonal/confetti.js');
  await import('./seasonal/xmas-widgets.js');
  await import('./seasonal/index.js');

  await import('./theme-manager.js');
}
