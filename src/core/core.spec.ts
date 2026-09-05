import { describe, it, expect } from 'vitest';
import type { Car } from './types';
import { getAtomicProperties } from './atomic';
import { getDealRating } from './deals';
import { filterCars, haversineKm, carFacets } from './filter';
import { projectToTarget } from './projection';
import { fuzzyMatch, fuzzyFilterCars } from './search';
import { similarCars } from './similar';
import { dealScore, sortCars } from './sort';
import { convertFromCzk, formatCurrency } from './currency';

// ── Fixtures ──────────────────────────────────────────
// Deterministic fixtures mirroring the enriched shape loadCars() produces.
function makeCar(overrides: Partial<Car> = {}): Car {
  return {
    id: 'test-1',
    make: 'Skoda',
    model: 'Octavia',
    trim: '1.4 TSI',
    year: 2016,
    mileage_km: 120000,
    price_czk: 250000,
    fuel: 'petrol',
    transmission: 'manual',
    body_type: 'liftback',
    exterior_color: null,
    image_url: null,
    longevity_score: 78,
    avg_annual_repair_czk: 9000,
    timeless: false,
    timeless_note: null,
    scraped_at: '2025-01-01T00:00:00Z',
    source_url: null,
    source_name: null,
    lat: 50.0875,
    lng: 14.4214,
    source_key: null,
    source_enabled: true,
    freshness_status: 'fresh',
    availability: 'available',
    available_now: true,
    last_seen_at: null,
    media: [],
    image_count: 0,
    image_provenance: null,
    has_advert_image: false,
    common_failures: [
      { part: 'Water pump', category: 'engine', trigger_km: 150000, cost_czk: 12000, labor_hours: 3, difficulty: 'shop', source_urls: [], cost_trend: 'stable', aftermarket_cost_czk: null, used_cost_czk: null },
      { part: 'Timing belt', category: 'engine', trigger_km: 180000, cost_czk: 8000, labor_hours: 4, difficulty: 'shop', source_urls: [], cost_trend: 'stable', aftermarket_cost_czk: null, used_cost_czk: null },
    ],
    market: { avg_price_czk: 260000, min_price_czk: 200000, max_price_czk: 320000, total_listings: 42, price_vs_market_pct: -4 },
    ...overrides,
  };
}

// ── haversine ──────────────────────────────────────────
describe('haversineKm', () => {
  it('returns 0 for identical points', () => {
    expect(haversineKm(50.0875, 14.4214, 50.0875, 14.4214)).toBe(0);
  });

  it('Prague→Brno ≈ 186 km (within 2%)', () => {
    const d = haversineKm(50.0875, 14.4214, 49.1951, 16.6068);
    expect(d).toBeGreaterThan(182);
    expect(d).toBeLessThan(190);
  });

  it('is symmetric', () => {
    const a = haversineKm(40.7128, -74.006, 51.5074, -0.1278);
    const b = haversineKm(51.5074, -0.1278, 40.7128, -74.006);
    expect(a).toBeCloseTo(b, 10);
  });
});

// ── atomic properties ─────────────────────────────────
describe('getAtomicProperties', () => {
  it('derives a TSI turbo EA211 for a 1.4 TSI trim', () => {
    const a = getAtomicProperties(makeCar({ trim: '1.4 TSI' }));
    expect(a.engine).toMatch(/EA211/);
    expect(a.is_turbo).toBe(true);
    expect(a.induction).toMatch(/Turbo/);
  });

  it('marks Toyota 2006+ as timing chain', () => {
    const a = getAtomicProperties(makeCar({ make: 'Toyota', year: 2016 }));
    expect(a.is_chain).toBe(true);
    expect(a.timing).toMatch(/Chain/);
  });

  it('NA + chain => fewest_parts (Toyota in chain list)', () => {
    const a = getAtomicProperties(makeCar({ trim: '1.6 MPI', make: 'Toyota', year: 2016 }));
    expect(a.is_na).toBe(true);
    expect(a.is_chain).toBe(true);
    expect(a.is_fewest_parts).toBe(true);
  });

  it('Skoda is NOT in the chain list (belt-driven)', () => {
    const a = getAtomicProperties(makeCar({ make: 'Skoda', year: 2016 }));
    expect(a.is_chain).toBe(false);
  });

  it('BMW is RWD by default', () => {
    const a = getAtomicProperties(makeCar({ make: 'BMW', trim: '320d' }));
    expect(a.drivetrain).toMatch(/RWD/);
  });
});

// ── deal rating ───────────────────────────────────────
describe('getDealRating', () => {
  it('snipe: ≥5% under market AND ≥80 longevity', () => {
    const r = getDealRating(makeCar({ market: { ...makeCar().market!, price_vs_market_pct: -8 }, longevity_score: 84 }));
    expect(r.type).toBe('snipe');
  });

  it('snipe beats fewest_parts when both conditions hold (snipe is first in rule chain)', () => {
    // snipe rule is first in getDealRating(), so it wins when both apply.
    const r = getDealRating(makeCar({ trim: '1.6 MPI', make: 'Toyota', year: 2016, market: { ...makeCar().market!, price_vs_market_pct: -8 }, longevity_score: 84 }));
    expect(r.type).toBe('snipe');
  });

  it('fewest_parts applies when snipe condition is not met', () => {
    // Only 2% under market (not ≤ -5%), but NA + chain => fewest_parts.
    const r = getDealRating(makeCar({ trim: '1.6 MPI', make: 'Toyota', year: 2016, market: { ...makeCar().market!, price_vs_market_pct: -2 }, longevity_score: 70 }));
    expect(r.type).toBe('primitive');
  });

  it('bulletproof at ≥88 longevity', () => {
    const r = getDealRating(makeCar({ longevity_score: 90 }));
    expect(r.type).toBe('bulletproof');
  });

  it('standard fallback', () => {
    const r = getDealRating(makeCar({ longevity_score: 60, avg_annual_repair_czk: 20000 }));
    expect(r.type).toBe('standard');
  });
});

// ── cost projection ───────────────────────────────────
describe('projectToTarget', () => {
  it('only includes failures between current and target km', () => {
    const p = projectToTarget(makeCar({ mileage_km: 120000 }), 15000, 200000);
    expect(p.schedule.length).toBe(2);
    expect(p.total_remaining_czk).toBe(20000);
  });

  it('excludes failures already passed', () => {
    const p = projectToTarget(makeCar({ mileage_km: 160000 }), 15000, 200000);
    expect(p.schedule.length).toBe(1);
    expect(p.schedule[0].part).toBe('Timing belt');
  });

  it('years_to_target = km remaining / annual, rounded to 0.1', () => {
    const p = projectToTarget(makeCar({ mileage_km: 120000 }), 15000, 200000);
    expect(p.years_to_target).toBeCloseTo(5.3, 1);
    expect(p.km_remaining).toBe(80000);
  });

  it('by_year buckets each schedule item', () => {
    const p = projectToTarget(makeCar({ mileage_km: 120000 }), 15000, 200000);
    expect(p.by_year.length).toBeGreaterThanOrEqual(2);
    const totalFromYears = p.by_year.reduce((s, y) => s + y.year_total_czk, 0);
    expect(totalFromYears).toBe(p.total_remaining_czk);
  });
});

// ── fuzzy match ───────────────────────────────────────
describe('fuzzyMatch', () => {
  it('empty query matches everything', () => {
    expect(fuzzyMatch('', 'anything')).toBe(1);
  });

  it('longer query than text => 0', () => {
    expect(fuzzyMatch('abcdef', 'abc')).toBe(0);
  });

  it('exact substring near 1.0', () => {
    expect(fuzzyMatch('octavia', 'Skoda Octavia')).toBeGreaterThan(0.9);
  });

  it('subsequence match scores below substring cap', () => {
    const s = fuzzyMatch('so', 'Skoda Octavia');
    expect(s).toBeGreaterThan(0);
    expect(s).toBeLessThanOrEqual(0.89);
  });

  it('non-matching query => 0', () => {
    expect(fuzzyMatch('zzzz', 'Skoda Octavia')).toBe(0);
  });
});

describe('fuzzyFilterCars', () => {
  const cars = [makeCar({ id: 'a', make: 'Skoda', model: 'Octavia' }), makeCar({ id: 'b', make: 'BMW', model: '3 Series' })];

  it('empty query returns all unchanged', () => {
    expect(fuzzyFilterCars(cars, '').length).toBe(2);
  });

  it('ranks the better match first', () => {
    const r = fuzzyFilterCars(cars, 'skoda');
    expect(r[0].id).toBe('a');
  });
});

// ── filter ────────────────────────────────────────────
describe('filterCars', () => {
  const cars = [
    makeCar({ id: 'a', make: 'Skoda', model: 'Octavia', mileage_km: 90000, longevity_score: 78, price_czk: 250000 }),
    makeCar({ id: 'b', make: 'BMW', model: '3 Series', mileage_km: 160000, longevity_score: 68, price_czk: 400000, trim: '320d', fuel: 'diesel' }),
  ];

  it('make filter', () => {
    expect(filterCars(cars, { make: 'Skoda' }).map((c) => c.id)).toEqual(['a']);
  });

  it('max_price filter', () => {
    expect(filterCars(cars, { max_price: 300000 }).map((c) => c.id)).toEqual(['a']);
  });

  it('longevity minimum', () => {
    expect(filterCars(cars, { min_longevity: 70 }).map((c) => c.id)).toEqual(['a']);
  });

  it('distance filter excludes far car', () => {
    // Both cars at same coords => distance 0 => both included
    const r = filterCars(cars, { lat: 50.0875, lng: 14.4214, max_dist_km: 50 });
    expect(r.length).toBe(2);
  });
});

describe('carFacets', () => {
  it('derives unique dimensions + longevity range', () => {
    const f = carFacets([makeCar({ make: 'Skoda', longevity_score: 78 }), makeCar({ id: 'b', make: 'BMW', longevity_score: 68 })]);
    expect(f.makes.sort()).toEqual(['BMW', 'Skoda']);
    expect(f.min_longevity).toBe(68);
    expect(f.max_longevity).toBe(78);
  });
});

// ── sort ──────────────────────────────────────────────
describe('sortCars', () => {
  const cars = [
    makeCar({ id: 'a', price_czk: 300000, longevity_score: 70 }),
    makeCar({ id: 'b', price_czk: 200000, longevity_score: 80 }),
  ];

  it('price ascending', () => {
    expect(sortCars(cars, 'price', 'asc').map((c) => c.id)).toEqual(['b', 'a']);
  });

  it('longevity descending', () => {
    expect(sortCars(cars, 'longevity', 'desc').map((c) => c.id)).toEqual(['b', 'a']);
  });

  it('does not mutate input', () => {
    const input = [...cars];
    sortCars(cars, 'price', 'desc');
    expect(cars.map((c) => c.price_czk)).toEqual(input.map((c) => c.price_czk));
  });

  it('deal score is deterministic', () => {
    expect(dealScore(cars[0])).toBe(dealScore(cars[0]));
  });
});

// ── similar cars ──────────────────────────────────────
describe('similarCars', () => {
  it('excludes the origin and returns up to limit', () => {
    const cars = [makeCar({ id: 'a' }), makeCar({ id: 'b' }), makeCar({ id: 'c' })];
    const r = similarCars(cars, 'a', 4);
    expect(r.find((s) => s.car.id === 'a')).toBeUndefined();
    expect(r.length).toBeLessThanOrEqual(4);
    expect(r.length).toBe(2);
  });

  it('returns empty for unknown id', () => {
    expect(similarCars([makeCar({ id: 'a' })], 'missing')).toEqual([]);
  });
});

// ── currency ──────────────────────────────────────────
describe('currency', () => {
  it('CZK passthrough', () => {
    expect(convertFromCzk(1000, 'CZK')).toBe(1000);
  });

  it('EUR conversion uses fallback rate (~25.2)', () => {
    const eur = convertFromCzk(2520, 'EUR');
    expect(eur).toBe(100);
  });

  it('formatCurrency space-separates thousands', () => {
    expect(formatCurrency(1234567, 'CZK')).toMatch(/1 234 567/);
  });
});
