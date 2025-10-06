const FIELDS = 'name,flags,population,capital,currencies,maps';

export async function fetchRegion(region) {
  const url = `https://restcountries.com/v3.1/region/${region}?fields=${FIELDS}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to fetch region');
  return res.json();
}

export async function fetchCountryByName(name) {
  // fullText=true tries to get the exact country
  const url = `https://restcountries.com/v3.1/name/${encodeURIComponent(name)}?fullText=true&fields=${FIELDS}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to fetch country');
  const arr = await res.json();
  return arr[0];
}