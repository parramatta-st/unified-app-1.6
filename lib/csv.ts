import Papa from 'papaparse';

export async function fetchCSV<T=any>(url?:string): Promise<T[]> {
  if (!url) return [];
  const res = await fetch(url, { cache: 'no-store' });
  const text = await res.text();
  const parsed = Papa.parse<T>(text, { header: true });
  return (parsed.data || []).filter(Boolean) as T[];
}
