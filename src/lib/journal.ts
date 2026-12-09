import { getCollection, type CollectionEntry } from 'astro:content';
import { SITE } from './site';

export type Entry = CollectionEntry<'journal'>;

/** Published entries, newest first. Every page and the feed read entries through this. */
export async function getEntries(): Promise<Entry[]> {
  const all = await getCollection('journal', (e) => !e.data.draft);
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** Latest of the newest journal entry and SITE.tended. */
export async function lastTended(): Promise<Date> {
  const [latest] = await getEntries();
  const tended = new Date(SITE.tended);
  return latest && latest.data.date > tended ? latest.data.date : tended;
}

export const isoDay = (d: Date) => d.toISOString().slice(0, 10);
