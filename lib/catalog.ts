export type CatalogItem = {
  id:number; subject:string; topic:string; year:string;
  type?:string; name?:string; item_type?:string;
  path?:string; page_count?:number; file_bytes?:number; active?:number;
};

export type CatalogGroup = {
  year:string; subject:string; topic:string; items: CatalogItem[];
};

export function groupCatalog(items: CatalogItem[]): CatalogGroup[] {
  const map = new Map<string, CatalogGroup>();
  for (const it of items || []) {
    const year = it.year;
    const subject = it.subject;
    const topic = it.topic;
    const key = `${year}|||${subject}|||${topic}`;
    if (!map.has(key)) map.set(key, { year, subject, topic, items: [] });
    map.get(key)!.items.push(it);
  }
  return Array.from(map.values());
}
