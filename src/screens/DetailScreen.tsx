import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Asset } from '../data';
import { colors, font } from '../theme';

export default function DetailScreen({ asset, onBack }: { asset: Asset; onBack: () => void }) {
  return (
    <View style={styles.root}>
      <View style={styles.stage}>
        <Image source={asset.detailImage ?? asset.image} style={StyleSheet.absoluteFill as any} resizeMode="cover" />

        <Pressable
          onPress={onBack}
          hitSlop={8}
          style={({ pressed }) => [styles.back, pressed && { opacity: 0.75 }]}
        >
          <Svg width={20} height={20} viewBox="0 0 20 20">
            <Path d="M12.5 3.5 6 10l6.5 6.5" stroke="#fff" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </Svg>
        </Pressable>

        <Text style={styles.headline}>{asset.headline}</Text>

        {/* right-edge scroll track + thumb */}
        <View style={styles.track} />
        <View style={styles.thumb} />
      </View>

      {/* page pill, sits just under the image on the right */}
      <View style={styles.pagePill} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  stage: {
    flex: 1,
    marginBottom: 105,
    borderRadius: 17,
    overflow: 'hidden',
  },
  back: {
    position: 'absolute',
    top: 24,
    left: 10,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.20)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headline: {
    position: 'absolute',
    left: 16,
    right: 20,
    bottom: 31,
    color: '#fff',
    fontFamily: font.bold,
    fontSize: 38,
    lineHeight: 50,
    letterSpacing: -1.4,
    textShadowColor: 'rgba(0,0,0,0.35)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 14,
  },
  track: {
    position: 'absolute',
    right: 22,
    top: 28,
    bottom: 44,
    width: 2,
    borderRadius: 1,
    backgroundColor: 'rgba(255,255,255,0.40)',
  },
  thumb: {
    position: 'absolute',
    right: 21,
    top: 28,
    width: 4,
    height: 40,
    borderRadius: 2,
    backgroundColor: '#fff',
  },
  pagePill: {
    position: 'absolute',
    right: 50,
    bottom: 98,
    width: 25,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#fff',
  },
});
