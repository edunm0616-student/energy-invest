import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';
import { colors, font, layout } from '../theme';

export type TabKey = 'home' | 'energy' | 'invest' | 'feed';

const TABS: { key: TabKey; label: string }[] = [
  { key: 'home', label: 'Home' },
  { key: 'energy', label: 'Energy' },
  { key: 'invest', label: 'Invest' },
  { key: 'feed', label: 'Feed' },
];

function HomeIcon({ color }: { color: string }) {
  return (
    <Svg width={23} height={23} viewBox="0 0 24 24">
      <Rect x={2.6} y={4} width={18.8} height={16} rx={4.2} stroke={color} strokeWidth={1.7} fill="none" />
      <Path d="M2.6 9.6h18.8" stroke={color} strokeWidth={1.7} />
      <Path d="M12 9.6v10.4" stroke={color} strokeWidth={1.7} />
    </Svg>
  );
}

function BoltIcon({ color }: { color: string }) {
  return (
    <Svg width={23} height={23} viewBox="0 0 24 24">
      <Path
        d="M13.6 2.6 5.9 13.6h4.7l-1.2 7.8 8-10.9h-4.9z"
        stroke={color}
        strokeWidth={1.7}
        strokeLinejoin="round"
        strokeLinecap="round"
        fill="none"
      />
    </Svg>
  );
}

function TreeIcon({ color }: { color: string }) {
  return (
    <Svg width={23} height={23} viewBox="0 0 24 24">
      <Path d="M12 2.8 6.9 10h10.2z" stroke={color} strokeWidth={1.7} strokeLinejoin="round" fill="none" />
      <Path d="M12 8.6 4.4 17.6h15.2z" stroke={color} strokeWidth={1.7} strokeLinejoin="round" fill="none" />
      <Path d="M12 17.6v3.4" stroke={color} strokeWidth={1.7} strokeLinecap="round" />
    </Svg>
  );
}

function FeedIcon({ color }: { color: string }) {
  return (
    <Svg width={23} height={23} viewBox="0 0 24 24">
      <Rect x={2.6} y={4.4} width={18.8} height={15.2} rx={4.2} stroke={color} strokeWidth={1.7} fill="none" />
      <Path d="M8.2 8.9h7.6" stroke={color} strokeWidth={1.7} strokeLinecap="round" />
      <Path d="M8.2 12.2h11" stroke={color} strokeWidth={1.7} strokeLinecap="round" />
      <Path d="M8.2 15.5h5.4" stroke={color} strokeWidth={1.7} strokeLinecap="round" />
    </Svg>
  );
}

const ICONS: Record<TabKey, (p: { color: string }) => React.JSX.Element> = {
  home: HomeIcon,
  energy: BoltIcon,
  invest: TreeIcon,
  feed: FeedIcon,
};

export default function TabBar({
  active,
  onChange,
}: {
  active: TabKey;
  onChange: (t: TabKey) => void;
}) {
  return (
    <View style={styles.bar}>
      {TABS.map((t) => {
        const isActive = t.key === active;
        const color = isActive ? colors.text : colors.tabInactive;
        const Icon = ICONS[t.key];
        return (
          <Pressable key={t.key} style={styles.item} onPress={() => onChange(t.key)} hitSlop={6}>
            <Icon color={color} />
            <Text style={[styles.label, { color }]}>{t.label}</Text>
          </Pressable>
        );
      })}
      {Platform.OS === 'web' ? <View style={styles.homeIndicator} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: layout.tabH,
    flexDirection: 'row',
    paddingTop: 12,
    backgroundColor: colors.bg,
  },
  item: {
    flex: 1,
    alignItems: 'center',
  },
  label: {
    fontFamily: font.medium,
    fontSize: 11,
    marginTop: 7,
    letterSpacing: -0.2,
  },
  homeIndicator: {
    position: 'absolute',
    bottom: 8,
    left: '50%',
    marginLeft: -70,
    width: 140,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#fff',
  },
});
