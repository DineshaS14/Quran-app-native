export type SurahListItem = {
  id: number;
  name: string;
  translation: string;
};

export type Edition = {
  identifier: string;
  language: string;
  name: string;
  englishName: string;
  format: string;
  type: string;
};

export type Ayah = {
  number: number;
  text: string;
  audio?: string;
  numberInSurah: number;
  juz: number;
  manzil: number;
  page: number;
  ruku: number;
  hizbQuarter: number;
  sajda: boolean;
};

export type Surah = {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  revelationType: string;
  numberOfAyahs: number;
  ayahs: Ayah[];
};

export type PrayerTimes = {
  Fajr: string;
  Sunrise: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
};

export type PrayerResult = {
  city: string;
  country: string;
  timezone: string;
  gregorianDate: string;
  hijriDate: string;
  timings: PrayerTimes;
};
