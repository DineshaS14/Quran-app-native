import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { AyahAudioPlayer } from '@/components/ayah-audio-player';
import { SectionCard } from '@/components/section-card';
import { palette, spacing } from '@/constants/theme';
import { Surah } from '@/lib/types';

type SurahContentProps = {
  surah: Surah | null;
  loading: boolean;
  emptyMessage: string;
  showAudio?: boolean;
};

export function SurahContent({
  surah,
  loading,
  emptyMessage,
  showAudio = false,
}: SurahContentProps) {
  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator color={palette.accent} size="large" />
      </View>
    );
  }

  if (!surah) {
    return (
      <SectionCard title="Nothing loaded yet">
        <Text style={styles.emptyText}>{emptyMessage}</Text>
      </SectionCard>
    );
  }

  return (
    <View style={styles.wrapper}>
      <SectionCard
        title={`${surah.name} · ${surah.englishName}`}
        subtitle={`${surah.englishNameTranslation} · ${surah.revelationType} · ${surah.numberOfAyahs} ayahs`}>
        {/* "Surah X" keeps the header explicit before the verse-by-verse cards start. */}
        <Text style={styles.metaLine}>Surah {surah.number}</Text>
      </SectionCard>

      {surah.ayahs.map((ayah) => (
        <SectionCard
          key={ayah.number}
          title={`${surah.number}:${ayah.numberInSurah}`}
          subtitle={`Page ${ayah.page} · Ruku ${ayah.ruku} · Juz ${ayah.juz}`}>
          {/* The title uses "surah:ayah" notation, for example 2:255 = Surah 2, Ayah 255. */}
          <Text style={styles.ayahText}>{ayah.text}</Text>
          {ayah.sajda ? <Text style={styles.sajda}>Sajda verse</Text> : null}
          {showAudio ? <AyahAudioPlayer source={ayah.audio} /> : null}
        </SectionCard>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  centered: {
    paddingVertical: spacing.xl,
  },
  emptyText: {
    color: palette.textMuted,
    fontSize: 15,
    lineHeight: 22,
  },
  wrapper: {
    gap: spacing.md,
  },
  metaLine: {
    fontSize: 14,
    color: palette.gold,
    fontWeight: '700',
  },
  ayahText: {
    fontSize: 24,
    lineHeight: 42,
    textAlign: 'right',
    color: palette.text,
  },
  sajda: {
    color: palette.danger,
    fontWeight: '700',
  },
});
