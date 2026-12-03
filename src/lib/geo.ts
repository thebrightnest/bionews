export interface CityGeo {
  city: string;
  country: string;
  lat: number;
  lng: number;
}

export const EUROPEAN_CITIES: Record<string, CityGeo> = {
  heidelberg: { city: 'Heidelberg', country: 'Germany', lat: 49.3988, lng: 8.6724 },
  munich: { city: 'Munich', country: 'Germany', lat: 48.1351, lng: 11.582 },
  berlin: { city: 'Berlin', country: 'Germany', lat: 52.52, lng: 13.405 },
  frankfurt: { city: 'Frankfurt', country: 'Germany', lat: 50.1109, lng: 8.6821 },
  hamburg: { city: 'Hamburg', country: 'Germany', lat: 53.5511, lng: 9.9937 },
  paris: { city: 'Paris', country: 'France', lat: 48.8566, lng: 2.3522 },
  lyon: { city: 'Lyon', country: 'France', lat: 45.764, lng: 4.8357 },
  strasbourg: { city: 'Strasbourg', country: 'France', lat: 48.5734, lng: 7.7521 },
  nice: { city: 'Nice', country: 'France', lat: 43.7102, lng: 7.262 },
  london: { city: 'London', country: 'United Kingdom', lat: 51.5072, lng: -0.1276 },
  cambridge: { city: 'Cambridge', country: 'United Kingdom', lat: 52.2053, lng: 0.1218 },
  oxford: { city: 'Oxford', country: 'United Kingdom', lat: 51.752, lng: -1.2577 },
  edinburgh: { city: 'Edinburgh', country: 'United Kingdom', lat: 55.9533, lng: -3.1883 },
  glasgow: { city: 'Glasgow', country: 'United Kingdom', lat: 55.8642, lng: -4.2518 },
  barcelona: { city: 'Barcelona', country: 'Spain', lat: 41.3874, lng: 2.1686 },
  madrid: { city: 'Madrid', country: 'Spain', lat: 40.4168, lng: -3.7038 },
  valencia: { city: 'Valencia', country: 'Spain', lat: 39.4699, lng: -0.3763 },
  lisbon: { city: 'Lisbon', country: 'Portugal', lat: 38.7223, lng: -9.1393 },
  porto: { city: 'Porto', country: 'Portugal', lat: 41.1579, lng: -8.6291 },
  amsterdam: { city: 'Amsterdam', country: 'Netherlands', lat: 52.3676, lng: 4.9041 },
  utrecht: { city: 'Utrecht', country: 'Netherlands', lat: 52.0907, lng: 5.1214 },
  leiden: { city: 'Leiden', country: 'Netherlands', lat: 52.1601, lng: 4.497 },
  brussels: { city: 'Brussels', country: 'Belgium', lat: 50.8503, lng: 4.3517 },
  ghent: { city: 'Ghent', country: 'Belgium', lat: 51.0543, lng: 3.7174 },
  zurich: { city: 'Zurich', country: 'Switzerland', lat: 47.3769, lng: 8.5417 },
  basel: { city: 'Basel', country: 'Switzerland', lat: 47.5596, lng: 7.5886 },
  geneva: { city: 'Geneva', country: 'Switzerland', lat: 46.2044, lng: 6.1432 },
  lausanne: { city: 'Lausanne', country: 'Switzerland', lat: 46.5197, lng: 6.6323 },
  vienna: { city: 'Vienna', country: 'Austria', lat: 48.2082, lng: 16.3738 },
  milan: { city: 'Milan', country: 'Italy', lat: 45.4642, lng: 9.19 },
  rome: { city: 'Rome', country: 'Italy', lat: 41.9028, lng: 12.4964 },
  bologna: { city: 'Bologna', country: 'Italy', lat: 44.4949, lng: 11.3426 },
  florence: { city: 'Florence', country: 'Italy', lat: 43.7696, lng: 11.2558 },
  copenhagen: { city: 'Copenhagen', country: 'Denmark', lat: 55.6761, lng: 12.5683 },
  stockholm: { city: 'Stockholm', country: 'Sweden', lat: 59.3293, lng: 18.0686 },
  uppsala: { city: 'Uppsala', country: 'Sweden', lat: 59.8586, lng: 17.6389 },
  oslo: { city: 'Oslo', country: 'Norway', lat: 59.9139, lng: 10.7522 },
  helsinki: { city: 'Helsinki', country: 'Finland', lat: 60.1699, lng: 24.9384 },
  prague: { city: 'Prague', country: 'Czechia', lat: 50.0755, lng: 14.4378 },
  warsaw: { city: 'Warsaw', country: 'Poland', lat: 52.2297, lng: 21.0122 },
  krakow: { city: 'Krakow', country: 'Poland', lat: 50.0647, lng: 19.945 },
  budapest: { city: 'Budapest', country: 'Hungary', lat: 47.4979, lng: 19.0402 },
  dublin: { city: 'Dublin', country: 'Ireland', lat: 53.3498, lng: -6.2603 },
  athens: { city: 'Athens', country: 'Greece', lat: 37.9838, lng: 23.7275 },
  heraklion: { city: 'Heraklion', country: 'Greece', lat: 35.3387, lng: 25.1442 },
  tallinn: { city: 'Tallinn', country: 'Estonia', lat: 59.437, lng: 24.7536 },
  ljubljana: { city: 'Ljubljana', country: 'Slovenia', lat: 46.0569, lng: 14.5058 },
};

export function lookupEuropeanCity(locationText: string): CityGeo | null {
  const normalized = locationText.toLowerCase();
  for (const [key, geo] of Object.entries(EUROPEAN_CITIES)) {
    if (normalized.includes(key)) {
      return geo;
    }
  }
  return null;
}
