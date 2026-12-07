import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from '@expo-google-fonts/inter';
import MockStatusBar from './src/components/MockStatusBar';
import TabBar, { TabKey } from './src/components/TabBar';
import HomeScreen from './src/screens/HomeScreen';
import DetailScreen from './src/screens/DetailScreen';
import PerfLab from './src/screens/PerfLab';
import { Asset } from './src/data';
import { colors, font } from './src/theme';

export default function App() {
  const [tab, setTab] = useState<TabKey>('home');
  const [asset, setAsset] = useState<Asset | null>(null);
  const [lab, setLab] = useState(false);

  const [loaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  if (!loaded) return <View style={styles.root} />;

  return (
    <View style={styles.root}>
      <StatusBar style="light" hidden />
      <MockStatusBar />
      <View style={styles.body}>
        {lab ? (
          <PerfLab onClose={() => setLab(false)} />
        ) : asset ? (
          <DetailScreen asset={asset} onBack={() => setAsset(null)} />
        ) : tab === 'home' ? (
          <HomeScreen onOpenAsset={setAsset} onOpenLab={() => setLab(true)} />
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>{tab}</Text>
          </View>
        )}
      </View>
      {!lab && (
        <TabBar
          active={tab}
          onChange={(t) => {
            setTab(t);
            setAsset(null);
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  body: {
    flex: 1,
  },
  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    color: colors.textMuted,
    fontFamily: font.medium,
    fontSize: 16,
    textTransform: 'capitalize',
  },
});
