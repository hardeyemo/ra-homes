type CuratableProperty = {
  id: string;
  state: string;
  propertyType: string;
  bedrooms: number;
  price: number;
  views: number;
};

function locationKey(state: string) {
  const normalized = state.trim().toLowerCase();
  if (normalized.includes("lagos")) return "lagos";
  if (normalized.includes("kwara")) return "kwara";
  if (normalized.includes("ogun")) return "ogun";
  return normalized || "unknown";
}

function typeKey(propertyType: string) {
  return propertyType.toUpperCase();
}

function interestValue(property: CuratableProperty, maxViews: number, maxPrice: number) {
  const viewSignal = maxViews > 0 ? Math.log1p(property.views) / Math.log1p(maxViews) : 0;
  const priceSignal = maxPrice > 0 ? Math.log1p(property.price) / Math.log1p(maxPrice) : 0;
  const homeSignal = Math.min(Math.max(property.bedrooms, 0), 6) / 6;
  const investmentTypeSignal = ["DUPLEX", "HOUSE", "MULTI_FAMILY", "COMMERCIAL"].includes(typeKey(property.propertyType)) ? 1 : 0;
  return viewSignal * 0.45 + priceSignal * 0.15 + homeSignal * 0.2 + investmentTypeSignal * 0.2;
}

/**
 * Keeps the original catalogue order intact through the first page, then
 * reorders only the tail using stable signals and diversity penalties.
 */
export function curatePropertyOrder<T extends CuratableProperty>(orderedProperties: T[], pageSize: number): T[] {
  if (orderedProperties.length <= pageSize) return orderedProperties;

  const firstPage = orderedProperties.slice(0, pageSize);
  const remaining = orderedProperties.slice(pageSize);
  const maxViews = Math.max(0, ...remaining.map((property) => property.views));
  const maxPrice = Math.max(0, ...remaining.map((property) => property.price));
  const locationCounts = new Map<string, number>();
  const typeCounts = new Map<string, number>();

  for (const property of firstPage) {
    const location = locationKey(property.state);
    const type = typeKey(property.propertyType);
    locationCounts.set(location, (locationCounts.get(location) || 0) + 1);
    typeCounts.set(type, (typeCounts.get(type) || 0) + 1);
  }

  const result = [...firstPage];
  while (remaining.length) {
    const availableLocations = Array.from(new Set(remaining.map((property) => locationKey(property.state))));
    const availableTypes = Array.from(new Set(remaining.map((property) => typeKey(property.propertyType))));
    const averageLocationCount = availableLocations.reduce((sum, key) => sum + (locationCounts.get(key) || 0), 0) / Math.max(availableLocations.length, 1);
    const averageTypeCount = availableTypes.reduce((sum, key) => sum + (typeCounts.get(key) || 0), 0) / Math.max(availableTypes.length, 1);
    let bestIndex = 0;
    let bestScore = Number.POSITIVE_INFINITY;

    for (let index = 0; index < remaining.length; index++) {
      const candidate = remaining[index];
      const location = locationKey(candidate.state);
      const type = typeKey(candidate.propertyType);
      const previous = result[result.length - 1];
      const twoBack = result[result.length - 2];
      const locationCount = locationCounts.get(location) || 0;
      const typeCount = typeCounts.get(type) || 0;
      const originalOrderPenalty = (index / Math.max(remaining.length - 1, 1)) * 1.5;
      const locationPenalty = Math.max(0, locationCount - averageLocationCount) * 0.75 + (previous && locationKey(previous.state) === location ? 0.65 : 0);
      const typePenalty = Math.max(0, typeCount - averageTypeCount) * 0.25 + (previous && typeKey(previous.propertyType) === type ? 0.7 : 0);
      const landPenalty = type === "LAND"
        ? (typeKey(previous?.propertyType || "") === "LAND" ? 100 : typeKey(twoBack?.propertyType || "") === "LAND" ? 12 : 0)
        : 0;
      const score = originalOrderPenalty + locationPenalty + typePenalty + landPenalty - interestValue(candidate, maxViews, maxPrice) * 0.45;

      if (score < bestScore) {
        bestScore = score;
        bestIndex = index;
      }
    }

    const [next] = remaining.splice(bestIndex, 1);
    result.push(next);
    const location = locationKey(next.state);
    const type = typeKey(next.propertyType);
    locationCounts.set(location, (locationCounts.get(location) || 0) + 1);
    typeCounts.set(type, (typeCounts.get(type) || 0) + 1);
  }

  return result;
}
