import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/screen';
import { SectionCard } from '@/components/section-card';
import { palette, spacing } from '@/constants/theme';

export default function HomeScreen() {
  return (
    <Screen>
      {/* Hero content introduces the app and links users into the four main flows. */}
      <View style={styles.hero}>
        <Text style={styles.kicker}>Quran Companion</Text>
        <Text style={styles.title}>Native iOS port of the original Quran web app</Text>
        <Text style={styles.arabic}>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</Text>
        <Text style={styles.description}>
          Browse full Arabic surahs, switch translations, play verse-by-verse recitations, and
          check prayer times for any city.
        </Text>
      </View>

      <SectionCard title="Quick Start" subtitle="Open one of the mobile features below.">
        {/* Each card uses Expo Router links so the app can stay file-based and simple. */}
        <Link href="/arabic" asChild>
          <Pressable style={styles.action}>
            <Text style={styles.actionTitle}>Read in Arabic</Text>
            <Text style={styles.actionSubtitle}>Full surah text with metadata</Text>
          </Pressable>
        </Link>
        <Link href="/translation" asChild>
          <Pressable style={styles.action}>
            <Text style={styles.actionTitle}>Open Translations</Text>
            <Text style={styles.actionSubtitle}>Choose from Quran translation editions</Text>
          </Pressable>
        </Link>
        <Link href="/audio" asChild>
          <Pressable style={styles.action}>
            <Text style={styles.actionTitle}>Play Audio</Text>
            <Text style={styles.actionSubtitle}>Verse-by-verse recitation playback</Text>
          </Pressable>
        </Link>
        <Link href="/prayer" asChild>
          <Pressable style={styles.action}>
            <Text style={styles.actionTitle}>Prayer Times</Text>
            <Text style={styles.actionSubtitle}>Search by city and view today&apos;s schedule</Text>
          </Pressable>
        </Link>
      </SectionCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: palette.accent,
    borderRadius: 28,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  kicker: {
    color: '#d7f5d4',
    fontSize: 14,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  title: {
    color: '#fff',
    fontSize: 34,
    lineHeight: 40,
    fontWeight: '800',
  },
  arabic: {
    color: '#f8f1ca',
    fontSize: 22,
    textAlign: 'right',
  },
  description: {
    color: '#eff7ef',
    fontSize: 15,
    lineHeight: 22,
  },
  action: {
    borderRadius: 18,
    padding: spacing.md,
    backgroundColor: palette.surfaceStrong,
    gap: 4,
  },
  actionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: palette.text,
  },
  actionSubtitle: {
    fontSize: 14,
    color: palette.textMuted,
  },
});
