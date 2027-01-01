/* ==========================================================================
   Zincate Theme Pack Registry (Phase 4)
   Each non-clean pack uses dynamic import() so Vite extracts its JS & CSS
   into completely independent lazy chunks.
   ========================================================================== */
import type { ThemePackDefinition, ThemePackId } from './types';

const registry: ThemePackDefinition[] = [
  {
    id: 'clean',
    name: 'Tối giản',
    lightTagline: 'Sạch gọn, tập trung',
    darkTagline: 'Nền tối dịu mắt',
    author: 'Zincate',
    supportedModes: ['static'],
    load: () => import('./packs/clean')
  },
  {
    id: 'atmosphere',
    name: 'Khí quyển',
    lightTagline: 'Nhà kính ngày mưa',
    darkTagline: 'Đêm sao đài thiên văn',
    author: 'Zincate',
    supportedModes: ['full', 'static'],
    load: () => import('./packs/atmosphere')
  },
  {
    id: 'xmas',
    name: 'Giáng sinh',
    lightTagline: 'Làng tuyết sáng Noel',
    darkTagline: 'Lò sưởi đêm Noel',
    author: 'Zincate',
    supportedModes: ['full', 'static'],
    load: () => import('./packs/xmas')
  },
  {
    id: 'kyoto-spring',
    name: 'Xuân Kyoto & Khai Bút',
    lightTagline: 'Hiên trà Kyoto & khai bút',
    darkTagline: 'Đền đèn lồng & hồ hoa đăng',
    author: 'Zincate',
    supportedModes: ['full', 'static'],
    load: () => import('./packs/kyoto-spring')
  }
];

export function getThemePacks(): ThemePackDefinition[] {
  return registry.slice();
}

export function getThemePackById(id: ThemePackId | string | null | undefined): ThemePackDefinition {
  return registry.find((p) => p.id === id) || registry[0];
}

export function registerThemePack(pack: ThemePackDefinition): void {
  const idx = registry.findIndex((p) => p.id === pack.id);
  if (idx >= 0) registry[idx] = pack;
  else registry.push(pack);
}
