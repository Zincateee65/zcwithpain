/* ==========================================================================
   Zincate Theme Pack: Clean Study (Zero-weight Default Pack)
   Guarantees zero theme canvases, zero injected decorations, zero observers.
   ========================================================================== */
import { purgeAllThemeDomArtifacts, type ThemeRuntimeModule } from '../../types';

const cleanPack: ThemeRuntimeModule = {
  mount() {
    purgeAllThemeDomArtifacts();
  },
  update() {
    // Nothing to paint in Clean Study mode.
  },
  unmount() {
    purgeAllThemeDomArtifacts();
  }
};

export default cleanPack;
