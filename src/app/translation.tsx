import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

import { EditionPicker } from '@/components/edition-picker';
import { Screen } from '@/components/screen';
import { SectionCard } from '@/components/section-card';
import { SurahContent } from '@/components/surah-content';
import { SurahPicker } from '@/components/surah-picker';
import { palette } from '@/constants/theme';
import { fetchEditions, fetchSurah } from '@/lib/api';
import surahs from '@/lib/surahs';
import { Edition, Surah } from '@/lib/types';

export default function TranslationScreen() {
  const [selectedSurah, setSelectedSurah] = useState(1);
  const [selectedEdition, setSelectedEdition] = useState<Edition | null>(null);
  const [editions, setEditions] = useState<Edition[]>([]);
  const [pickerVisible, setPickerVisible] = useState(false);
  const [surah, setSurah] = useState<Surah | null>(null);
  const [loading, setLoading] = useState(true);

  const selectedSurahInfo = surahs.find((item) => item.id === selectedSurah);

  useEffect(() => {
    let isActive = true;

    async function loadEditions() {
      // Translation mode asks the Quran API for all text translation editions once on screen load.
      const nextEditions = await fetchEditions('translation');

      if (isActive) {
        setEditions(nextEditions);
        setSelectedEdition(nextEditions[0] ?? null);
      }
    }

    loadEditions().catch(() => undefined);

    return () => {
      isActive = false;
    };
  }, []);

  useEffect(() => {
    const editionIdentifier = selectedEdition?.identifier;

    if (!editionIdentifier) {
      return;
    }

    let isActive = true;

    async function loadSurah() {
      setLoading(true);

      try {
        // The selected edition decides which translated ayah text the API returns.
        const nextSurah = await fetchSurah(selectedSurah, editionIdentifier);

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
  }, [selectedEdition, selectedSurah]);

  return (
    <Screen>
      <SectionCard
        title="Full Translation"
        subtitle="Pick a translation edition, then read the selected surah in that language.">
        <Pressable onPress={() => setPickerVisible(true)} style={styles.button}>
          <Text style={styles.buttonText}>
            {selectedSurahInfo ? `${selectedSurahInfo.id}. ${selectedSurahInfo.name}` : 'Choose a surah'}
          </Text>
        </Pressable>
        <EditionPicker
          editions={editions}
          selectedEdition={selectedEdition}
          onSelect={setSelectedEdition}
        />
      </SectionCard>

      <SurahContent
        surah={surah}
        loading={loading}
        emptyMessage="Select both a surah and a translation edition."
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
