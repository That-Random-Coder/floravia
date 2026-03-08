import { fetchSpeciesList, fetchSpeciesDetails, transformSpeciesListItem, transformSpeciesDetail } from './api';

export async function getAllFlowers(page = 1, searchQuery = '') {
  const result = await fetchSpeciesList(page, searchQuery);
  
  // Transform the raw API array into our UI format
  const flowers = result.data.map(transformSpeciesListItem);
  
  return {
    flowers,
    currentPage: result.current_page,
    lastPage: result.last_page
  };
}

export async function getFlowerById(id) {
  const rawData = await fetchSpeciesDetails(id);
  if (!rawData) return null;
  
  return transformSpeciesDetail(rawData);
}

export async function getFeaturedFlowers() {
  const result = await fetchSpeciesList(1);
  return result.data.slice(0, 6).map(transformSpeciesListItem);
}
