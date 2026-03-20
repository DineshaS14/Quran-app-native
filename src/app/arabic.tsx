import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

import { Screen } from '@/components/screen';
import { SectionCard } from '@/components/section-card';
import { SurahContent } from '@/components/surah-content';
import { SurahPicker } from '@/components/surah-picker';
import { palette } from '@/constants/theme';
import { fetchSurah } from '@/lib/api';
import surahs from '@/lib/surahs';
import { Surah } from '@/lib/types';

export default function ArabicScreen() {
  const [selectedSurah, setSelectedSurah] = useState(1);
  const [pickerVisible, setPickerVisible] = useState(false);
  const [surah, setSurah] = useState<Surah | null>(null);
  const [loading, setLoading] = useState(true);

  const selectedSurahInfo = surahs.find((item) => item.id === selectedSurah);

  useEffect(() => {
    let isActive = true;

    async function loadSurah() {
      setLoading(true);

      try {
        // Arabic mode loads the base surah endpoint without a translation or audio edition.
        const nextSurah = await fetchSurah(selectedSurah);

        if (isActive) {
          setSurah(nextSurah);
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    loadSurah().catch(() => {
      if (isActive) {
        setLoading(false);
      }
    });

    return () => {
      isActive = false;
    };
  }, [selectedSurah]);

  return (
    <Screen>
      <SectionCard
        title="Quran in Arabic"
        subtitle="Read the full surah text and move between all 114 surahs from a mobile-friendly picker.">
        {/* The button opens a sheet instead of rendering 114 rows inline on the main screen. */}
        <Pressable onPress={() => setPickerVisible(true)} style={styles.button}>
          <Text style={styles.buttonText}>
            {selectedSurahInfo ? `${selectedSurahInfo.id}. ${selectedSurahInfo.name}` : 'Choose a surah'}
          </Text>
        </Pressable>
      </SectionCard>

      <SurahContent
        surah={surah}
        loading={loading}
        emptyMessage="Select a surah to begin reading."
      />

      <SurahPicker
        visible={pickerVisible}
        selectedSurah={selectedSurah}
        onClose={() => setPickerVisible(false)}
        onSelect={setSelectedSurah}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: palette.accent,
    borderRadius: 999,
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    textAlign: 'center',
  },
});
