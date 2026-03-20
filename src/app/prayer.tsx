import { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { Screen } from '@/components/screen';
import { SectionCard } from '@/components/section-card';
import { palette, spacing } from '@/constants/theme';
import { fetchPrayerTimes } from '@/lib/api';
import { PrayerResult } from '@/lib/types';

export default function PrayerScreen() {
  const [city, setCity] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PrayerResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSearch() {
    if (!city.trim()) {
      setError('Enter a city name');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Prayer lookup uses a free-form address/city string so the user does not need coordinates.
      const nextResult = await fetchPrayerTimes(city.trim());
      setResult(nextResult);
    } catch (nextError) {
      setResult(null);
      setError(nextError instanceof Error ? nextError.message : 'Unable to load prayer times');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Screen>
      <SectionCard
        title="Prayer Times"
        subtitle="Search for any city and fetch today&apos;s prayer schedule from the same APIs used by the web app.">
        {/* The search box is intentionally simple because the API accepts plain location strings. */}
        <TextInput
          value={city}
          onChangeText={setCity}
          placeholder="Enter city name"
          placeholderTextColor={palette.textMuted}
          style={styles.input}
        />
        <Pressable onPress={handleSearch} style={styles.button}>
          <Text style={styles.buttonText}>Search</Text>
        </Pressable>
        {loading ? <ActivityIndicator color={palette.accent} /> : null}
        {error ? <Text style={styles.error}>{error}</Text> : null}
      </SectionCard>

      {result ? (
        <>
          <SectionCard
            title={[result.city, result.country].filter(Boolean).join(', ')}
            subtitle={`Timezone: ${result.timezone} · Checked at ${new Date().toLocaleTimeString()}`}>
            <Text style={styles.date}>Gregorian: {result.gregorianDate}</Text>
            <Text style={styles.date}>Hijri: {result.hijriDate}</Text>
          </SectionCard>

          <View style={styles.prayerList}>
            {Object.entries(result.timings).map(([name, time]) => (
              <View key={name} style={styles.prayerRow}>
                <Text style={styles.prayerName}>{name}</Text>
                <Text style={styles.prayerTime}>{time}</Text>
              </View>
            ))}
          </View>
        </>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: palette.surfaceStrong,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: palette.border,
    paddingHorizontal: spacing.md,
    paddingVertical: 14,
    color: palette.text,
    fontSize: 16,
  },
  button: {
    backgroundColor: palette.accent,
    borderRadius: 999,
    paddingVertical: 14,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    textAlign: 'center',
  },
  error: {
    color: palette.danger,
    fontWeight: '600',
  },
  date: {
    color: palette.text,
    fontSize: 15,
  },
  prayerList: {
    gap: spacing.sm,
  },
  prayerRow: {
    backgroundColor: palette.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: palette.border,
    padding: spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  prayerName: {
    fontSize: 16,
    fontWeight: '700',
    color: palette.text,
  },
  prayerTime: {
    fontSize: 16,
    color: palette.gold,
    fontWeight: '700',
  },
});
