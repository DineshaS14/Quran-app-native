import { useState } from 'react';
import { NativeScrollEvent, NativeSyntheticEvent, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { palette, spacing } from '@/constants/theme';
import { Edition } from '@/lib/types';

type EditionPickerProps = {
  editions: Edition[];
  selectedEdition: Edition | null;
  onSelect: (edition: Edition) => void;
};

export function EditionPicker({ editions, selectedEdition, onSelect }: EditionPickerProps) {
  const [contentWidth, setContentWidth] = useState(0);
  const [containerWidth, setContainerWidth] = useState(0);
  const [scrollX, setScrollX] = useState(0);

  // These values let the UI show a visual hint when there are more editions off-screen.
  const hasOverflow = contentWidth > containerWidth + 8;
  const showLeftCue = hasOverflow && scrollX > 8;
  const showRightCue = hasOverflow && scrollX < contentWidth - containerWidth - 8;

  function handleScroll(event: NativeSyntheticEvent<NativeScrollEvent>) {
    setScrollX(event.nativeEvent.contentOffset.x);
  }

  return (
    <View style={styles.wrapper}>
      <View style={styles.header}>
        <Text style={styles.label}>Edition</Text>
        {hasOverflow ? (
          <Text style={styles.helper}>
            {showLeftCue ? '←' : ''}
            {' '}Swipe for more{showRightCue ? ' →' : ''}
          </Text>
        ) : null}
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
        // We store both the container width and total content width to draw the slider below.
        onLayout={(event) => setContainerWidth(event.nativeEvent.layout.width)}
        onContentSizeChange={(width) => setContentWidth(width)}
        onScroll={handleScroll}
        scrollEventThrottle={16}>
        {editions.map((edition) => {
          const isSelected = edition.identifier === selectedEdition?.identifier;

          return (
            <Pressable
              key={edition.identifier}
              onPress={() => onSelect(edition)}
              style={[styles.chip, isSelected && styles.chipSelected]}>
              <Text style={[styles.chipTitle, isSelected && styles.chipTitleSelected]}>
                {edition.englishName}
              </Text>
              <Text style={[styles.chipSubtitle, isSelected && styles.chipTitleSelected]}>
                {edition.language}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
      {hasOverflow ? (
        <View style={styles.progressTrack}>
          {/* This thumb mirrors horizontal scroll position so users know there are more editions. */}
          <View
            style={[
              styles.progressThumb,
              {
                width: `${Math.max(18, (containerWidth / contentWidth) * 100)}%`,
                marginLeft: `${Math.min(100, (scrollX / Math.max(1, contentWidth - containerWidth)) * 100)}%`,
              },
            ]}
          />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.sm,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.sm,
  },
  label: {
    fontSize: 15,
    fontWeight: '700',
    color: palette.textMuted,
  },
  helper: {
    fontSize: 13,
    color: palette.gold,
    fontWeight: '600',
  },
  list: {
    gap: spacing.sm,
    paddingRight: spacing.md,
  },
  chip: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: palette.border,
    backgroundColor: palette.surface,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    minWidth: 170,
    gap: 2,
  },
  chipSelected: {
    backgroundColor: palette.accent,
    borderColor: palette.accent,
  },
  chipTitle: {
    color: palette.text,
    fontWeight: '700',
  },
  chipTitleSelected: {
    color: '#fff',
  },
  chipSubtitle: {
    color: palette.textMuted,
    fontSize: 13,
  },
  progressTrack: {
    height: 4,
    borderRadius: 999,
    backgroundColor: palette.border,
    overflow: 'hidden',
  },
  progressThumb: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: palette.gold,
  },
});
