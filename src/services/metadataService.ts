import thangkaData from '../assets/metadata/thangkas.json';
import { ThangkaMetadata } from '../models/thangka';

const metadata = thangkaData as ThangkaMetadata[];

export function getAllThangkas() {
  return metadata;
}

export function getThangkaById(id: string) {
  return metadata.find((item) => item.id === id);
}

export function searchThangkas(query: string) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return metadata;
  }

  return metadata.filter((item) => {
    const haystack = [
      item.name,
      item.description,
      item.symbolism,
      item.associated_deity,
      item.tradition,
      item.region ?? '',
      ...item.keywords,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalized);
  });
}
