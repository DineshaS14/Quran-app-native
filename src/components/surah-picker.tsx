import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { palette, spacing } from '@/constants/theme';
import surahs from '@/lib/surahs';

type SurahPickerProps = {
  visible: boolean;
  selectedSurah: number;
  onClose: () => void;
  onSelect: (surahNumber: number) => void;
};

export function SurahPicker({ visible, selectedSurah, onClose, onSelect }: SurahPickerProps) {
  return (
    // The modal keeps the main reading screens focused while still making 114 surahs easy to browse.
    <Modal animationType="slide" presentationStyle="pageSheet" visible={visible}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Select a Surah</Text>
          <Pressable onPress={onClose} style={styles.closeButton}>
            <Text style={styles.closeButtonText}>Done</Text>
          </Pressable>
        </View>

        <ScrollView contentContainerStyle={styles.list}>
          {surahs.map((surah) => {
            const isSelected = surah.id === selectedSurah;

            return (
              <Pressable
                key={surah.id}
                onPress={() => {
                  // Selecting a surah updates the parent screen and immediately closes the picker.
                  onSelect(surah.id);
                  onClose();
                }}
                style={[styles.item, isSelected && styles.itemSelected]}>
                <Text style={styles.itemNumber}>{surah.id}</Text>
                <View style={styles.itemContent}>
                  <Text style={styles.itemTitle}>{surah.name}</Text>
                  <Text style={styles.itemSubtitle}>{surah.translation}</Text>
                </View>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.background,
    paddingTop: spacing.xl,
    paddingHorizontal: spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: palette.text,
  },
  closeButton: {
    backgroundColor: palette.accent,
    borderRadius: 999,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  closeButtonText: {
    color: '#fff',
    fontWeight: '700',
  },
  list: {
    gap: spacing.sm,
    paddingBottom: spacing.xl,
  },
  item: {
    flexDirection: 'row',
    gap: spacing.md,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: palette.border,
    backgroundColor: palette.surface,
    padding: spacing.md,
    alignItems: 'center',
  },
  itemSelected: {
    backgroundColor: palette.accentSoft,
    borderColor: palette.accent,
  },
  itemNumber: {
    width: 32,
    fontSize: 18,
    fontWeight: '700',
    color: palette.gold,
    textAlign: 'center',
  },
  itemContent: {
    flex: 1,
    gap: 2,
  },
  itemTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: palette.text,
  },
  itemSubtitle: {
    fontSize: 14,
    color: palette.textMuted,
  },
});
