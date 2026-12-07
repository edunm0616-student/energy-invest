import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { colors, font, layout } from '../theme';

/**
 * Static 9:41 status bar, as in the reference design.
 * Swap 9:41 for a live clock if you'd rather it tick.
 */
export default function MockStatusBar() {
  return (
    <View style={styles.row}>
      <Text style={styles.time}>9:41</Text>
      <Svg width={68} height={13} viewBox="0 0 68 13">
        <Rect x={0} y={8.4} width={3.1} height={4} rx={1} fill="#fff" />
        <Rect x={4.7} y={6.2} width={3.1} height={6.2} rx={1} fill="#fff" />
        <Rect x={9.4} y={3.7} width={3.1} height={8.7} rx={1} fill="#fff" />
        <Rect x={14.1} y={1.2} width={3.1} height={11.2} rx={1} fill="#fff" />
        <Path d="M24.6 5.8a11.9 11.9 0 0 1 15 0" stroke="#fff" strokeWidth={2.1} strokeLinecap="round" fill="none" />
        <Path d="M27.7 8.9a7.6 7.6 0 0 1 8.8 0" stroke="#fff" strokeWidth={2.1} strokeLinecap="round" fill="none" />
        <Circle cx={32.1} cy={11.8} r={1.45} fill="#fff" />
        <Rect x={45.4} y={1.8} width={20.4} height={9.6} rx={2.9} stroke="rgba(255,255,255,0.42)" strokeWidth={1.15} fill="none" />
        <Rect x={47.4} y={3.8} width={13.4} height={5.6} rx={1.5} fill="#fff" />
        <Path d="M67.2 4.8v3.6a2 2 0 0 0 0-3.6z" fill="rgba(255,255,255,0.42)" />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    height: layout.statusH,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  time: {
    color: colors.text,
    fontFamily: font.semibold,
    fontSize: 17,
    letterSpacing: 0.1,
    fontVariant: ['tabular-nums'],
  },
});
