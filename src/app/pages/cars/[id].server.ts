// Page server endpoint for a single car detail (/cars/:id). Port of the
// SolidStart source's fetchCars / fetchShops used by routes/cars/[id].tsx.

import type { PageServerLoad } from '@analogjs/router';
import { findCar, loadCars } from '~/data/database';
import { loadShops, type Shop, type ShopQuery } from '~/data/shops';
import type { Car } from '~/core';

export interface CarDetailData {
  car: Car | undefined;
  shops: Shop[];
  catalog: Car[]; // full listing, for prev/next + similar-cars derivation
}

export async function load({
  params,
  req,
  res,
  fetch,
  event,
}: PageServerLoad): Promise<CarDetailData> {
  const routeParams = (event?.context?.params as Record<string, string> | undefined) ?? params ?? {};
  const id = routeParams.id;
  const cars = loadCars();
  const car = id ? findCar(cars, id) : undefined;

  // Nearby shops: geo filter when the listing has coords, else unrestricted.
  const query: ShopQuery = { type: 'repair', limit: 12 };
  if (car?.lat != null && car.lng != null) {
    query.lat = car.lat;
    query.lng = car.lng;
    query.radius_km = 25;
    query.sort_by = 'distance';
  }

  let shops: Shop[] = [];
  try {
    shops = loadShops(query);
  } catch {
    shops = [];
  }

  return { car, shops, catalog: cars };
}
