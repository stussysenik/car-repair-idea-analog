function getAtomicProperties(car) {
  const note = (car.timeless_note ?? "").toLowerCase();
  const trim = (car.trim ?? "").toLowerCase();
  const make = car.make ?? "";
  const fuel = (car.fuel ?? "").toLowerCase();
  const model = (car.model ?? "").toLowerCase();
  let engine;
  if (note.includes("2gr-fe") || trim.includes("350") && make === "Lexus") {
    engine = "Toyota 2GR-FE 3.5L V6";
  } else if (note.includes("vk45de") || model.includes("fx") && make === "Infiniti") {
    engine = "Nissan VK45DE 4.5L V8";
  } else if (note.includes("k24") || trim.includes("2.4") && make === "Honda") {
    engine = "Honda K24 2.4L i-VTEC";
  } else if (note.includes("n54") || trim.includes("n54")) {
    engine = "BMW N54 3.0L Twin-Turbo Inline-6";
  } else if (note.includes("skyactiv") || trim.includes("skyactiv") && make === "Mazda") {
    engine = "Mazda Skyactiv-G 2.0L";
  } else if (note.includes("2ar") || trim.includes("300h") && make === "Lexus") {
    engine = "Toyota 2AR-FXE 2.5L Hybrid";
  } else if (trim.includes("1.4 tsi") || trim.includes("1.4 tfsi")) {
    engine = "VW EA211 1.4 TSI Turbo";
  } else if (trim.includes("2.0 tdi")) {
    engine = "VW EA288 2.0 TDI Turbo Diesel";
  } else if (trim.includes("b47") || trim.includes("520d")) {
    engine = "BMW B47 2.0L Turbo Diesel";
  } else if (trim.includes("d4") && make === "Volvo") {
    engine = "Volvo D4 Drive-E 2.0L Diesel";
  } else if (trim.includes("puretech")) {
    engine = "PSA PureTech 1.2/1.6 Turbo";
  } else if (trim.includes("ecoboost")) {
    engine = "Ford EcoBoost 1.0/1.5 Turbo";
  } else if (trim.includes("1.6 gdi")) {
    engine = "Hyundai/Kia Gamma 1.6 GDI";
  } else if (trim.includes("1.4 mpi")) {
    engine = "Hyundai/Kia Kappa 1.4 MPI";
  } else if (trim.includes("1.2 dig-t") || trim.includes("1.6 dci")) {
    engine = "Renault-Nissan Energy Engine";
  } else if (trim.includes("1.6 i-dtec")) {
    engine = "Honda EarthDreams 1.6 i-DTEC";
  } else if (trim.includes("3.0 td6")) {
    engine = "Jaguar-Land Rover AJD-V6 3.0D";
  } else if (trim.includes("flat-6") || model.includes("911") && make === "Porsche") {
    engine = "Porsche MA1 Flat-6 3.8L";
  } else {
    engine = car.trim ? car.trim : `${car.make} ${car.fuel}`;
  }
  const isChain = note.includes("timing chain") || note.includes("chain") || ["Lexus", "BMW", "Mercedes-Benz", "Genesis", "Infiniti", "Porsche", "Mazda"].includes(make) || ["Toyota", "Honda", "Nissan", "Hyundai", "Kia"].includes(make) && car.year >= 2006;
  const timing = isChain ? "Lifetime Timing Chain" : "Belt-Driven (Service Interval)";
  const isHybrid = trim.includes("hybrid") || trim.includes("300h") || note.includes("hybrid");
  const isTurbo = trim.includes("turbo") || trim.includes("tsi") || trim.includes("tfsi") || trim.includes("tdi") || trim.includes("dci") || trim.includes("puretech") || trim.includes("ecoboost") || trim.includes("tce") || trim.includes("n54") || fuel === "diesel";
  const induction = isHybrid ? "Atkinson Hybrid + eCVT" : isTurbo ? "Exhaust Turbocharged" : "Naturally Aspirated (NA)";
  const isAwd = trim.includes("awd") || trim.includes("xdrive") || trim.includes("4motion") || trim.includes("quattro") || trim.includes("4wd") || trim.includes("e-four") || ["SUV"].includes(car.body_type ?? "");
  const drivetrain = isAwd ? "All-Wheel Drive (AWD)" : ["BMW", "Mercedes-Benz", "Genesis", "Alfa Romeo", "Porsche"].includes(make) ? "Rear-Wheel Drive (RWD)" : "Front-Wheel Drive (FWD)";
  let trans;
  const carTransLower = car.transmission.toLowerCase();
  if (isHybrid) {
    trans = "eCVT Planetary Split";
  } else if (carTransLower.includes("dsg") || trim.includes("s tronic") || trim.includes("dsg")) {
    trans = "Dual-Clutch (DSG/DCT)";
  } else if (carTransLower.includes("manual")) {
    trans = "Manual Transmission";
  } else if (trim.includes("cvt")) {
    trans = "Continuously Variable (CVT)";
  } else {
    trans = "Torque-Converter Automatic";
  }
  let diyScore = 8;
  if (isTurbo)
    diyScore -= 2;
  if (isHybrid)
    diyScore -= 1;
  if (["Porsche", "Land Rover", "Jaguar"].includes(make))
    diyScore -= 3;
  if (isChain && !isTurbo)
    diyScore += 2;
  if (trans.includes("Dual-Clutch"))
    diyScore -= 1;
  diyScore = Math.max(3, Math.min(10, diyScore));
  const isNa = !isTurbo && !isHybrid;
  let simplicityScore = 5;
  if (isNa)
    simplicityScore += 3;
  if (isChain)
    simplicityScore += 2;
  if (trans.includes("Manual"))
    simplicityScore += 1;
  if (isTurbo)
    simplicityScore -= 2;
  simplicityScore = Math.max(1, Math.min(10, simplicityScore));
  const isFewestParts = isNa && isChain;
  return {
    engine,
    timing,
    is_chain: isChain,
    induction,
    is_na: isNa,
    is_turbo: isTurbo,
    is_hybrid: isHybrid,
    is_fewest_parts: isFewestParts,
    simplicity_score: simplicityScore,
    drivetrain,
    transmission: trans,
    diy_score: diyScore
  };
}
function getDealRating(car) {
  const marketPct = car.market?.price_vs_market_pct ?? 0;
  const score = car.longevity_score ?? 50;
  const repairs = car.avg_annual_repair_czk ?? 15e3;
  const atomic = getAtomicProperties(car);
  if (marketPct <= -5 && score >= 80) {
    return {
      type: "snipe",
      label: "🔥 SNIPE DEAL",
      badge_class: "tag--snipe",
      summary: `${Math.abs(marketPct)}% under market with ${score} longevity score`
    };
  } else if (atomic.is_fewest_parts) {
    return {
      type: "primitive",
      label: "⚙️ FEWEST PARTS",
      badge_class: "tag--primitive",
      summary: "Naturally aspirated with lifetime timing chain — zero turbo failure modes"
    };
  } else if (score >= 88) {
    return {
      type: "bulletproof",
      label: "🛡️ BULLETPROOF",
      badge_class: "tag--timeless",
      summary: `Top-tier reliability engineering (${score}/100)`
    };
  } else if (repairs <= 9500) {
    return {
      type: "frugal",
      label: "💰 LOW UPKEEP",
      badge_class: "tag--success",
      summary: "Sub-10k Kč/yr maintenance cost"
    };
  } else if (marketPct <= -5) {
    return {
      type: "value",
      label: "💎 UNDER MARKET",
      badge_class: "tag--accent",
      summary: `${Math.abs(marketPct)}% below market average`
    };
  }
  return {
    type: "standard",
    label: "✓ VERIFIED",
    badge_class: "tag--neutral",
    summary: "Transparent deterministic valuation"
  };
}
function fuzzyMatch(query, text) {
  const q = query.toLowerCase().trim();
  const t = text.toLowerCase();
  if (q === "")
    return 1;
  if (q.length > t.length)
    return 0;
  const idx = t.indexOf(q);
  if (idx !== -1) {
    const atBoundary = idx === 0 || isBoundary(t[idx - 1] ?? "");
    const posBonus = 1 - idx / (t.length + 1);
    return 0.9 + (atBoundary ? 0.1 : 0) * 0.5 + posBonus * 0.05;
  }
  let qi = 0;
  let score = 0;
  let prevMatchIdx = -2;
  const matches = [];
  for (let ti = 0; ti < t.length && qi < q.length; ti++) {
    if (t[ti] === q[qi]) {
      matches.push(ti);
      if (ti === prevMatchIdx + 1) {
        score += 0.15;
      }
      if (ti === 0 || isBoundary(t[ti - 1] ?? ""))
        score += 0.1;
      prevMatchIdx = ti;
      qi++;
    }
  }
  if (qi < q.length)
    return 0;
  const span = matches[matches.length - 1] - matches[0] + 1;
  const compactness = q.length / span;
  const positionPenalty = matches[0] / (t.length + 1);
  const raw = 0.45 + score * 0.5 + compactness * 0.2 - positionPenalty * 0.1;
  return Math.min(0.89, Math.max(0.05, raw));
}
function isBoundary(ch) {
  return ch === " " || ch === "-" || ch === "/" || ch === "(" || ch === ",";
}
function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
function filterCars(cars, f) {
  const minLongevity = f.min_longevity ?? 0;
  const maxPrice = f.max_price ?? Number.MAX_SAFE_INTEGER;
  const maxMileage = f.max_mileage ?? Number.MAX_SAFE_INTEGER;
  f.max_tco ?? Number.MAX_SAFE_INTEGER;
  const makes = f.make ? f.make.split(",").map((s) => s.trim()) : [];
  const transmissions = f.transmission ? f.transmission.split(",").map((s) => s.trim()) : [];
  const fuels = f.fuel ? f.fuel.split(",").map((s) => s.trim()) : [];
  const bodyTypes = f.body_type ? f.body_type.split(",").map((s) => s.trim()) : [];
  const timelessOnly = f.timeless === true;
  const preset = f.preset ?? "";
  const query = (f.q ?? "").toLowerCase().trim();
  const userLat = f.lat ?? null;
  const userLng = f.lng ?? null;
  const maxDistKm = f.max_dist_km ?? null;
  const savedIds = f.saved_ids ?? [];
  const enriched = cars.map((c) => {
    if (userLat !== null && userLng !== null && c.lat !== null && c.lng !== null) {
      return { ...c, _distance_km: Math.round(haversineKm(userLat, userLng, c.lat, c.lng) * 10) / 10 };
    }
    return c;
  });
  return enriched.filter((c) => {
    if ((c.longevity_score ?? 0) < minLongevity)
      return false;
    if ((c.price_czk ?? 0) > maxPrice)
      return false;
    if ((c.mileage_km ?? 0) > maxMileage)
      return false;
    const atomic = getAtomicProperties(c);
    if (preset === "saved") {
      if (savedIds.length === 0 || !savedIds.includes(c.id))
        return false;
    }
    if (preset === "fewest_parts") {
      if (!atomic.is_fewest_parts)
        return false;
    } else if (preset === "naturally_aspirated") {
      if (!atomic.is_na)
        return false;
    } else if (preset === "timing_chain") {
      if (!atomic.is_chain)
        return false;
    } else if (preset === "snipe") {
      const m = c.market?.price_vs_market_pct ?? 0;
      const s = c.longevity_score ?? 0;
      if (!(m <= -4 && s >= 75))
        return false;
    } else if (preset === "bulletproof") {
      if ((c.longevity_score ?? 0) < 88)
        return false;
    } else if (preset === "frugal") {
      if ((c.avg_annual_repair_czk ?? 0) > 1e4)
        return false;
    } else if (preset === "suv") {
      if ((c.body_type ?? "").toLowerCase() !== "suv")
        return false;
    } else if (preset === "timeless") {
      if (!c.timeless)
        return false;
    } else if (preset === "low_mileage") {
      if ((c.mileage_km ?? 0) > 11e4)
        return false;
    }
    if (query !== "") {
      const haystack = [
        c.make,
        c.model,
        c.trim ?? "",
        c.timeless_note ?? "",
        c.body_type ?? "",
        atomic.engine,
        c.location_name ?? ""
      ].join(" ");
      if (fuzzyMatch(query, haystack) === 0)
        return false;
    }
    if (makes.length && !makes.includes(c.make))
      return false;
    if (transmissions.length && !transmissions.includes(c.transmission))
      return false;
    if (fuels.length && !fuels.includes(c.fuel))
      return false;
    if (bodyTypes.length && !bodyTypes.includes(c.body_type ?? ""))
      return false;
    if (timelessOnly && !c.timeless)
      return false;
    if (maxDistKm !== null && (c._distance_km ?? Number.MAX_SAFE_INTEGER) > maxDistKm)
      return false;
    return true;
  });
}
export {
  getDealRating as a,
  filterCars as f,
  getAtomicProperties as g,
  haversineKm as h
};
