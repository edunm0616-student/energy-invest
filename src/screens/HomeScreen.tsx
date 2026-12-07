import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Circle, Path } from 'react-native-svg';
import { Asset, investments, stocks } from '../data';
import AssetCard from '../components/AssetCard';
import MapCard from '../components/MapCard';
import MoneyPlant from '../components/MoneyPlant';
import SectionHeader from '../components/SectionHeader';
import { colors, font, layout } from '../theme';

function GearIcon() {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24">
      <Circle cx={12} cy={12} r={3.1} stroke="#fff" strokeWidth={1.6} fill="none" />
      <Path
        d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"
        stroke="#fff"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </Svg>
  );
}

function ChevronUp() {
  return (
    <Svg width={9} height={9} viewBox="0 0 9 9">
      <Path d="M1.4 6.1 4.5 3l3.1 3.1" stroke={colors.green} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </Svg>
  );
}

export default function HomeScreen({
  onOpenAsset,
  onOpenLab,
}: {
  onOpenAsset: (a: Asset) => void;
  onOpenLab?: () => void;
}) {
  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Pressable onPress={onOpenLab} hitSlop={10} style={({ pressed }) => pressed && { opacity: 0.6 }}>
          <GearIcon />
        </Pressable>
      </View>

      <View style={styles.pad}>
        <LinearGradient
          colors={['#2E453B', '#18241F']}
          start={{ x: 0.1, y: 0 }}
          end={{ x: 0.9, y: 1 }}
          style={styles.hero}
        >
          <View style={styles.heroLeft}>
            <View style={styles.badge}>
              <ChevronUp />
              <Text style={styles.badgeText}>5.04% aggregated increase</Text>
            </View>
            <View>
              <Text style={styles.heroLabel}>Total investment</Text>
              <Text style={styles.heroValue}>$4,251.56</Text>
            </View>
          </View>
          <View style={styles.plant} pointerEvents="none">
            <MoneyPlant size={98} />
          </View>
        </LinearGradient>

        <MapCard />
      </View>

      <View style={[styles.pad, styles.sectionHead]}>
        <SectionHeader title="Available Stocks" />
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.rail} contentContainerStyle={styles.railContent}>
        {stocks.map((a) => (
          <AssetCard key={a.id} asset={a} onPress={() => onOpenAsset(a)} />
        ))}
      </ScrollView>

      <View style={[styles.pad, styles.sectionHead2]}>
        <SectionHeader title="Active investments" />
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.rail} contentContainerStyle={styles.railContent}>
        {investments.map((a) => (
          <Pressable
            key={a.id}
            onPress={() => onOpenAsset(a)}
            style={({ pressed }) => [styles.invCard, pressed && { opacity: 0.92 }]}
          >
            <Image source={a.image} style={styles.invImage} resizeMode="cover" />
          </Pressable>
        ))}
      </ScrollView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  content: {
    paddingBottom: layout.tabH + 24,
  },
  pad: {
    paddingHorizontal: layout.pad,
  },
  header: {
    marginTop: 20,
    height: 22,
    paddingHorizontal: 12,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  hero: {
    marginTop: 10,
    height: 88,
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 9,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  heroLeft: {
    justifyContent: 'space-between',
  },
  badge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    height: 21,
    paddingHorizontal: 8,
    borderRadius: 11,
    backgroundColor: 'rgba(255,255,255,0.09)',
  },
  badgeText: {
    color: colors.green,
    fontFamily: font.medium,
    fontSize: 9.5,
    marginLeft: 4,
    letterSpacing: -0.1,
  },
  heroLabel: {
    color: 'rgba(255,255,255,0.86)',
    fontFamily: font.regular,
    fontSize: 11,
    letterSpacing: -0.1,
  },
  heroValue: {
    color: colors.text,
    fontFamily: font.bold,
    fontSize: 19,
    letterSpacing: -0.7,
    marginTop: -1,
  },
  plant: {
    position: 'absolute',
    right: 2,
    top: -2,
  },
  sectionHead: {
    marginTop: 6,
  },
  sectionHead2: {
    marginTop: 22,
  },
  rail: {
    marginTop: 4,
  },
  railContent: {
    paddingLeft: layout.pad,
    paddingRight: 4,
  },
  invCard: {
    width: 172,
    height: 142,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: colors.card,
    marginRight: 14,
  },
  invImage: {
    width: '100%',
    height: '100%',
  },
});
