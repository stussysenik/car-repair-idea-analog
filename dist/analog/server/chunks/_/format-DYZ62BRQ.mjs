const MODEL_IMAGES = {
  "Acura|TL": "/assets/cars/acura-tl-2007-manual.svg",
  "Alfa Romeo|Giulia": "/assets/cars/alfa-romeo-giulia-2017.svg",
  "Audi|A3": "/assets/cars/audi-a3-2015.svg",
  "Audi|A4": "/assets/cars/audi-a4-2012.svg",
  "Audi|A6": "/assets/cars/audi-a6-2016.svg",
  "BMW|320d": "/assets/cars/bmw-320d-2014.svg",
  "BMW|335i": "/assets/cars/bmw-335i-2010-n54.svg",
  "BMW|520d": "/assets/cars/bmw-520d-2017.svg",
  "Citro\xEBn|C5": "/assets/cars/citroen-c5-2016.svg",
  "Dacia|Duster": "/assets/cars/dacia-duster-2019.svg",
  "Fiat|500": "/assets/cars/fiat-500-2014.svg",
  "Ford|Focus": "/assets/cars/ford-focus-2015.svg",
  "Ford|Kuga": "/assets/cars/ford-kuga-2017.svg",
  "Genesis|G70": "/assets/cars/genesis-g70-2019.svg",
  "Honda|Accord": "/assets/cars/honda-accord-2015.svg",
  "Honda|CR-V": "/assets/cars/honda-crv-2016.svg",
  "Honda|Civic": "/assets/cars/honda-civic-2014-manual.svg",
  "Hyundai|i30": "/assets/cars/hyundai-i30-2015.svg",
  "Infiniti|FX35": "/assets/cars/infiniti-fx35-2005.svg",
  "Jaguar|XF": "/assets/cars/jaguar-xf-2016.svg",
  "Kia|Ceed": "/assets/cars/kia-ceed-2016.svg",
  "Kia|Sportage": "/assets/cars/kia-sportage-2017.svg",
  "Land Rover|Discovery": "/assets/cars/landrover-discovery-2017.svg",
  "Lexus|NX": "/assets/cars/lexus-nx-2017.svg",
  "Lexus|RX350": "/assets/cars/lexus-rx350-2012-manual.svg",
  "Mazda|3": "/assets/cars/mazda-3-2015-manual.svg",
  "Mazda|6": "/assets/cars/mazda-6-2016.svg",
  "Mercedes-Benz|C-Class": "/assets/cars/mercedes-c205-2016.svg",
  "Mercedes-Benz|E-Class": "/assets/cars/mercedes-e220-2012.svg",
  "Mercedes-Benz|GLC": "/assets/cars/mercedes-glc-2018.svg",
  "Mitsubishi|Outlander": "/assets/cars/mitsubishi-outlander-2016.svg",
  "Nissan|Qashqai": "/assets/cars/nissan-qashqai-2017.svg",
  "Nissan|X-Trail": "/assets/cars/nissan-x-trail-2017.svg",
  "Opel|Corsa": "/assets/cars/opel-corsa-2017.svg",
  "Peugeot|308": "/assets/cars/peugeot-308-2018.svg",
  "Peugeot|508": "/assets/cars/peugeot-508-2017.svg",
  "Porsche|911": "/assets/cars/porsche-911-2012.svg",
  "Renault|Clio": "/assets/cars/renault-clio-2016.svg",
  "SEAT|Leon": "/assets/cars/seat-leon-2015.svg",
  "Subaru|Outback": "/assets/cars/subaru-outback-2016.svg",
  "Toyota|Camry": "/assets/cars/toyota-camry-2015.svg",
  "Toyota|Land Cruiser": "/assets/cars/toyota-landcruiser-2005.svg",
  "Toyota|RAV4": "/assets/cars/toyota-rav4-2016.svg",
  "Vauxhall|Astra": "/assets/cars/vauxhall-astra-2017.svg",
  "Volkswagen|Golf": "/assets/cars/vw-golf-7-2015.svg",
  "Volkswagen|Passat": "/assets/cars/vw-passat-2015-dsg.svg",
  "Volkswagen|Tiguan": "/assets/cars/vw-tiguan-2018.svg",
  "Volvo|S60": "/assets/cars/volvo-s60-2015.svg",
  "Volvo|XC60": "/assets/cars/volvo-xc60-2018.svg",
  "\u0160koda|Kodiaq": "/assets/cars/skoda-kodiaq-2018.svg",
  "\u0160koda|Octavia": "/assets/cars/skoda-octavia-2016.svg",
  "\u0160koda|Superb": "/assets/cars/skoda-superb-2016.svg"
};
function fmt(n) {
  return n.toLocaleString("en-US").replace(/,/g, " ");
}
function timeAgo(dt) {
  if (!dt || dt === "now")
    return "just now";
  const diffMs = Date.now() - new Date(dt).getTime();
  const diffMin = Math.floor(diffMs / 6e4);
  if (diffMin < 60)
    return `${Math.max(1, diffMin)}m ago`;
  if (diffMin < 1440)
    return `${Math.floor(diffMin / 60)}h ago`;
  return `${Math.floor(diffMin / 1440)}d ago`;
}
function scoreColor(s) {
  if (s >= 85)
    return "var(--success)";
  if (s >= 70)
    return "var(--warning)";
  return "var(--danger)";
}
function scoreRingInner(score) {
  const radius = 14;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - score / 100 * circumference;
  const color = scoreColor(score);
  return `<svg viewBox="0 0 32 32"><circle class="score-ring__track" cx="16" cy="16" r="${radius}"/><circle class="score-ring__fill" cx="16" cy="16" r="${radius}" stroke="${color}" stroke-dasharray="${circumference}" stroke-dashoffset="${offset}"/></svg><span class="score-ring__label">${score}</span>`;
}
function marketBadge(pct) {
  const cls = pct > 5 ? "badge--above" : pct < -5 ? "badge--below" : "badge--market";
  const label = pct > 5 ? `+${pct}%` : pct < -5 ? `${pct}%` : "market";
  return { cls, label };
}
function nextUrgency(mileageKm, failures) {
  for (const f of failures) {
    if (f.trigger_km > mileageKm) {
      const kmLeft = f.trigger_km - mileageKm;
      const cls = kmLeft < 5e3 ? "tag--danger" : kmLeft < 15e3 ? "tag--warning" : "";
      return { part: f.part, trigger_km: f.trigger_km, cls };
    }
  }
  return null;
}
function modelImageFor(make, model) {
  var _a;
  if (!make || !model)
    return null;
  return (_a = MODEL_IMAGES[`${make}|${model}`]) != null ? _a : null;
}
function resolveCarImageUrl(car) {
  var _a, _b, _c, _d, _e, _f, _g;
  const modelImage = modelImageFor(car.make, car.model);
  if (modelImage)
    return modelImage;
  const raw = (_g = (_f = (_e = (_b = (_a = car.media) == null ? void 0 : _a.find((m) => m.provenance === "advert" && m.status !== "blocked")) == null ? void 0 : _b.media_url) != null ? _e : (_d = (_c = car.media) == null ? void 0 : _c.find((m) => m.status !== "blocked")) == null ? void 0 : _d.media_url) != null ? _f : car.image_url) != null ? _g : null;
  if (!raw)
    return null;
  if (raw.startsWith("/assets/cars/") && raw.endsWith(".jpg")) {
    return raw.replace(/\.jpg$/, ".svg");
  }
  return raw;
}

export { scoreRingInner as a, fmt as f, marketBadge as m, nextUrgency as n, resolveCarImageUrl as r, scoreColor as s, timeAgo as t };
//# sourceMappingURL=format-DYZ62BRQ.mjs.map
