import { Edition, PrayerResult, Surah } from '@/lib/types';

const QURAN_API_BASE_URL = 'https://api.alquran.cloud/v1';
const ALADHAN_API_BASE_URL = 'https://api.aladhan.com/v1/timingsByAddress';

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export async function fetchSurah(surahNumber: number, edition?: string): Promise<Surah> {
  // When edition is omitted we get the default Arabic text. When present we get translation/audio variants.
  const editionPath = edition ? `/${edition}` : '';
  const data = await fetchJson<{ data: Surah }>(
    `${QURAN_API_BASE_URL}/surah/${surahNumber}${editionPath}`
  );

  return data.data;
}

export async function fetchEditions(kind: 'audio' | 'translation'): Promise<Edition[]> {
  // The Quran API exposes editions separately for text translations and verse-by-verse reciters.
  const query =
    kind === 'audio' ? 'format=audio&type=versebyverse' : 'format=text&type=translation';
  const data = await fetchJson<{ data: Edition[] }>(`${QURAN_API_BASE_URL}/edition?${query}`);
  return data.data;
}

export async function fetchPrayerTimes(city: string): Promise<PrayerResult> {
  // timingsByAddress is more reliable here than a separate geocode step because it accepts plain addresses.
  const prayerData = await fetchJson<{
    data: {
      timings: PrayerResult['timings'];
      date: {
        readable: string;
        hijri: {
          day: string;
          month: { number: number };
          year: string;
        };
      };
      meta?: {
        timezone?: string;
      };
    };
  }>(`${ALADHAN_API_BASE_URL}?address=${encodeURIComponent(city)}&method=2`);

  return {
    city,
    country: '',
    timezone: prayerData.data.meta?.timezone ?? 'Unknown',
    gregorianDate: prayerData.data.date.readable,
    hijriDate: `${prayerData.data.date.hijri.year}/${prayerData.data.date.hijri.month.number}/${prayerData.data.date.hijri.day}`,
    timings: prayerData.data.timings,
  };
}
