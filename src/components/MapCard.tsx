import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { colors } from '../theme';

/**
 * The dark "coverage" map. The cartography (dotted road noise, district
 * labels, gold demand blobs, the white route out of the top-right corner)
 * is baked into assets/img/map.png so it stays crisp on every platform.
 */
export default function MapCard() {
  return (
    <View style={styles.wrap}>
      <Image source={require('../../assets/img/map.png')} style={styles.img} resizeMode="cover" />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    height: 198,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: '#101A17',
    marginTop: 15,
  },
  img: {
    width: '100%',
    height: '100%',
  },
});
