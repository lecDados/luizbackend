export function swapFeaturedProject(order: string[], selectedId: string): string[] {
  const index = order.indexOf(selectedId);
  if (index <= 0) return order;
  const next = [...order];
  const featuredId = next[0];
  if (!featuredId) return order;
  next[0] = selectedId;
  next[index] = featuredId;
  return next;
}