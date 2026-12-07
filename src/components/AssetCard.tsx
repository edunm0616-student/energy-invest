import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Asset } from '../data';
import { colors, font, shadow } from '../theme';

function ChevronUp() {
  return (
    <Svg width={10} height={10} viewBox="0 0 10 10">
      <Path d="M1.6 6.6 5 3.2l3.4 3.4" stroke={colors.green} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </Svg>
  );
}

export default function AssetCard({
  asset,
  onPress,
}: {
  asset: Asset;
  onPress?: () => void;
}) {
  const [value, ...rest] = asset.subtitle.split(' ');
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.92 }]}
    >
      <Image source={asset.image} style={styles.img} resizeMode="cover" />
      <View style={styles.titleRow}>
        <Text style={styles.title} numberOfLines={1}>
          {asset.title}
        </Text>
        <View style={styles.pill}>
          <ChevronUp />
          <Text style={styles.pillText}>{asset.change}</Text>
        </View>
      </View>
      <Text style={styles.sub} numberOfLines={1}>
        <Text style={styles.subStrong}>{value}</Text>
        <Text style={styles.subMuted}> {rest.join(' ')}</Text>
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 172,
    borderRadius: 14,
    backgroundColor: colors.card,
    padding: 5,
    paddingBottom: 8,
    ...shadow.card,
  },
  img: {
    width: 162,
    height: 142,
    borderRadius: 9,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 7,
    paddingHorizontal: 4,
  },
  title: {
    color: colors.text,
    fontFamily: font.bold,
    fontSize: 15.5,
    letterSpacing: -0.4,
    flexShrink: 1,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 21,
    paddingHorizontal: 7,
    borderRadius: 11,
    backgroundColor: 'rgba(255,255,255,0.07)',
    marginLeft: 6,
  },
  pillText: {
    color: colors.green,
    fontFamily: font.medium,
    fontSize: 11,
    marginLeft: 3,
    letterSpacing: -0.1,
  },
  sub: {
    marginTop: 7,
    paddingHorizontal: 4,
    fontFamily: font.regular,
    fontSize: 11.5,
    letterSpacing: -0.2,
  },
  subStrong: {
    color: colors.text,
    fontFamily: font.medium,
  },
  subMuted: {
    color: colors.textMuted,
  },
});
