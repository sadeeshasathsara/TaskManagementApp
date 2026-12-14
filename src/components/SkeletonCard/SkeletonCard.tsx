import React, { useEffect, useRef } from 'react';
import { Animated, View } from 'react-native';
import styles from './style';

export default function SkeletonCard() {
  const pulse = useRef(new Animated.Value(0.45)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 0.9,
          duration: 750,
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 0.45,
          duration: 750,
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [pulse]);

  return (
    <Animated.View style={[styles.card, { opacity: pulse }]}>
      <View style={styles.row}>
        <View style={styles.barLg} />
        <View style={styles.pill} />
      </View>
      <View style={[styles.barSm, { marginTop: 10, width: '75%' }]} />
      <View style={styles.metricsRow}>
        <View style={styles.metricBlock} />
        <View style={styles.metricBlock} />
      </View>
    </Animated.View>
  );
}
