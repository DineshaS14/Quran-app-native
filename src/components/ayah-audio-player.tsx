import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { palette, spacing } from '@/constants/theme';

type AyahAudioPlayerProps = {
  source?: string;
};

export function AyahAudioPlayer({ source }: AyahAudioPlayerProps) {
  // expo-audio is supported by Expo Go for this SDK, so it avoids the old ExponentAV runtime error.
  const player = useAudioPlayer(source ? { uri: source } : null);
  const status = useAudioPlayerStatus(player);

  if (!source) {
    return null;
  }

  async function togglePlayback() {
    // Tapping again pauses the current ayah instead of creating a new player instance.
    if (status.playing) {
      player.pause();
      return;
    }

    // If the track ended already, jump back to the start before replaying it.
    if (status.didJustFinish) {
      await player.seekTo(0);
    }

    player.play();
  }

  return (
    <View style={styles.container}>
      <Pressable onPress={togglePlayback} style={styles.button}>
        <Text style={styles.buttonText}>{status.playing ? 'Pause Audio' : 'Play Audio'}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'flex-start',
  },
  button: {
    backgroundColor: palette.accent,
    borderRadius: 999,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
  },
});
