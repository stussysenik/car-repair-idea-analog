// Feed presets + sort keys. Port of the PRESETS array and SortKey type from
// SolidStart src/components/feed.ts. Kept framework-agnostic (pure data) so it
// can be imported by both the home page and tests.

export type SortKey = 'deal' | 'longevity' | 'price' | 'value' | 'mileage' | 'year' | 'repair' | 'newest';

export interface Preset {
  id: string;
  label: string;
  icon: string;
}

export const PRESETS: Preset[] = [
  { id: '', label: 'All', icon: '◫' },
  { id: 'snipe', label: 'Snipe deals', icon: '🔥' },
  { id: 'bulletproof', label: 'Bulletproof', icon: '🛡' },
  { id: 'fewest_parts', label: 'Fewest parts', icon: '⚙' },
  { id: 'naturally_aspirated', label: 'Naturally aspirated', icon: '◯' },
  { id: 'timing_chain', label: 'Timing chain', icon: '⛓' },
  { id: 'frugal', label: 'Low upkeep', icon: '💰' },
  { id: 'low_mileage', label: 'Low mileage', icon: '◎' },
  { id: 'timeless', label: 'Timeless', icon: '★' },
  { id: 'suv', label: 'SUV', icon: '▣' },
];
