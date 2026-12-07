import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { colors, font } from '../theme';

export default function SectionHeader({
  title,
  onSeeAll,
}: {
  title: string;
  onSeeAll?: () => void;
}) {
  return (
    <View style={styles.row}>
      <Text style={styles.title}>{title}</Text>
      <Pressable
        onPress={onSeeAll}
        style={({ pressed }) => [styles.pill, pressed && { opacity: 0.7 }]}
        hitSlop={6}
      >
        <Text style={styles.pillText}>See all</Text>
        <Svg width={12} height={12} viewBox="0 0 12 12" style={{ marginLeft: 5 }}>
          <Path d="M4 2l4 4-4 4" stroke="#fff" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </Svg>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    color: colors.text,
    fontFamily: font.bold,
    fontSize: 16,
    letterSpacing: -0.4,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 25,
    paddingLeft: 13,
    paddingRight: 10,
    borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.07)',
  },
  pillText: {
    color: colors.text,
    fontFamily: font.medium,
    fontSize: 11.5,
    letterSpacing: -0.2,
  },
});
