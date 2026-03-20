import { NativeTabs } from 'expo-router/unstable-native-tabs';
import React from 'react';

import { palette } from '@/constants/theme';

export default function AppTabs() {
  return (
    // NativeTabs gives the app an iOS-style bottom tab bar without extra navigation boilerplate.
    <NativeTabs
      backgroundColor={palette.surface}
      badgeBackgroundColor={palette.gold}
      iconColor={palette.textMuted}
      tintColor={palette.accent}
      labelStyle={{ selected: { color: palette.accent } }}>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: 'house', selected: 'house.fill' }} />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="arabic">
        <NativeTabs.Trigger.Label>Arabic</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: 'book', selected: 'book.fill' }} />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="translation">
        <NativeTabs.Trigger.Label>Translate</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: 'character.book.closed', selected: 'character.book.closed.fill' }}
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="audio">
        <NativeTabs.Trigger.Label>Audio</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: 'speaker.wave.2', selected: 'speaker.wave.2.fill' }} />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="prayer">
        <NativeTabs.Trigger.Label>Prayer</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: 'clock', selected: 'clock.fill' }} />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
