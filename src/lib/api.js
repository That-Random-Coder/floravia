const API_KEY = 'sk-U4bW69add2395671315290';
const BASE_URL = 'https://perenual.com/api/v2';

export async function fetchSpeciesList(page = 1, searchQuery = '') {
  try {
    const url = new URL(`${BASE_URL}/species-list`);
    url.searchParams.append('key', API_KEY);
    url.searchParams.append('page', page.toString());
    
    if (searchQuery) {
      url.searchParams.append('q', searchQuery);
    }
    
    // We only want indoor/ornamental plants ideally for Floravia, but Perenual v2 has specific boolean filters
    url.searchParams.append('indoor', '1');

    const res = await fetch(url.toString(), { next: { revalidate: 3600 } });
    
    if (!res.ok) {
      throw new Error(`Failed to fetch species: ${res.status}`);
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error fetching species list:", error);
    return { data: [], current_page: 1, last_page: 1 };
  }
}

export async function fetchSpeciesDetails(id) {
  try {
    const res = await fetch(`${BASE_URL}/species/details/${id}?key=${API_KEY}`, { 
      next: { revalidate: 86400 } // Cache details for 24h
    });
    
    if (!res.ok) {
      return null;
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error(`Error fetching details for species ${id}:`, error);
    return null;
  }
}

// Maps Perenual data structure to our UI expectation
export function transformSpeciesListItem(species) {
  return {
    id: species.id.toString(),
    commonName: species.common_name || 'Unknown Specimen',
    latinName: species.scientific_name ? species.scientific_name[0] : 'Specimen ignotus',
    family: species.family || 'Unknown Family',
    price: 45.00 + (Math.random() * 50), // Mock price since API doesn't have it
    images: [
      species.default_image?.regular_url || 
      'https://images.unsplash.com/photo-1548811902-861c8a1fe485?q=80&w=1200'
    ]
  };
}

export function transformSpeciesDetail(species) {
  if (!species) return null;

  return {
    id: species.id.toString(),
    commonName: species.common_name || 'Unknown Specimen',
    latinName: species.scientific_name ? species.scientific_name[0] : 'Specimen ignotus',
    family: species.family || 'Unknown Family',
    genus: species.genus || 'Unknown',
    fullTaxonomy: {
      kingdom: "Plantae",
      phylum: "Tracheophyta",
      class: "Magnoliopsida",
      family: species.family || '-',
      genus: species.genus || '-',
      species: species.scientific_name ? species.scientific_name[0] : '-'
    },
    description: species.description || `A striking botanical specimen belonging to the ${species.family || 'plant'} family. Cultivated for its ornamental value and aesthetic presence.`,
    morphology: {
      petals: "Varies significantly by cultivar",
      stamenCount: "Varies",
      type: species.type || "Perennial",
      stemType: "Herbaceous/Woody dependent on age",
      leafArrangement: "Alternate or basal",
      heightRange: species.dimension ? species.dimension.replace(" feet", " ft") : "Variable"
    },
    ecology: {
      nativeRegion: species.origin ? species.origin.join(", ") : "Global/Cultivated",
      pollinators: species.attracts ? species.attracts.join(", ") : "Various insects",
      soilPH: "6.0–7.5 generally tolerated",
      sunlight: species.sunlight ? species.sunlight.join(", ") : "Part sun",
      hardinessZone: species.hardiness 
        ? `${species.hardiness.min} to ${species.hardiness.max}`
        : "5 to 9",
      waterRequirements: species.watering || "Moderate"
    },
    // Synthetic data below for the editorial sections the API doesn't provide
    chemicalCompounds: [
      { name: "Anthocyanins", formula: "C15H11O6+", concentration: "High", role: "Pigmentation" },
      { name: "Terpenes", formula: "C10H16", concentration: "Varied", role: "Fragrance profile" }
    ],
    careGuide: {
      watering: species.watering_period || "Check weekly",
      sunlight: species.sunlight ? species.sunlight.join(", ") : "Bright indirect",
      soil: species.soil || "Well-draining premium mix",
      fertilizer: "Balanced organic liquid monthly",
      commonPests: ["Fungus gnats", "Spider mites"]
    },
    price: 45.00 + (Math.random() * 50),
    rarity: species.care_level === 'High' ? 'Rare' : 'Common',
    images: [
      species.default_image?.regular_url || 
      'https://images.unsplash.com/photo-1548811902-861c8a1fe485?q=80&w=1200'
    ],
    communityPhotos: [
      { url: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?q=80&w=400", uploader: "editorial_botanist", downloads: 412 },
      { url: "https://images.unsplash.com/photo-1507290439931-a861cfda6017?q=80&w=400", uploader: "glasshouse_curator", downloads: 89 }
    ]
  };
}
