export function formatProperty(property: any) {
  // Example: remove sensitive fields, format price, etc.
  const { user, ...rest } = property;
  return {
    ...rest,
    owner: user ? { id: user.id, name: user.name, email: user.email } : undefined,
    price: Number(property.price),
  };
}

export function filterProperties(properties: any[], filters: any) {
  // Example: filter by city, price, etc.
  return properties.filter((p) => {
    if (filters.city && p.city !== filters.city) return false;
    if (filters.minPrice && Number(p.price) < filters.minPrice) return false;
    if (filters.maxPrice && Number(p.price) > filters.maxPrice) return false;
    return true;
  });
}
