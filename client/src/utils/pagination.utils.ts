export type PageItem = number | 'ellipsis';

/** Compact page list, e.g. 1 … 4 5 6 … 20 */
export const getPageItems = (page: number, pageCount: number): PageItem[] => {
  if (pageCount <= 7) return Array.from({ length: pageCount }, (_, index) => index + 1);

  const items: PageItem[] = [1];
  const start = Math.max(2, page - 1);
  const end = Math.min(pageCount - 1, page + 1);

  if (start > 2) items.push('ellipsis');
  for (let current = start; current <= end; current += 1) items.push(current);
  if (end < pageCount - 1) items.push('ellipsis');

  items.push(pageCount);
  return items;
};
