import React, { useEffect, useRef } from 'react';
import { Animated, Easing, StyleProp, ViewStyle } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import styles from './style';

interface StaggerItemProps {
  index: number;
  baseDelay?: number;
  delayStep?: number;
  maxAnimatedIndex?: number;
  replayOnFocus?: boolean;
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
}

const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1);

export default function StaggerItem({
  index,
  baseDelay = 40,
  delayStep = 65,
  maxAnimatedIndex = 8,
  replayOnFocus = false,
  style,
  children,
}: StaggerItemProps) {
  const isFocused = useIsFocused();
  const shouldAnimate = index <= maxAnimatedIndex;
  const opacity = useRef(new Animated.Value(shouldAnimate ? 0 : 1)).current;
  const translateY = useRef(new Animated.Value(shouldAnimate ? 18 : 0)).current;
  const scale = useRef(new Animated.Value(shouldAnimate ? 0.975 : 1)).current;
  const hasPlayedRef = useRef(false);

  useEffect(() => {
    if (!shouldAnimate) {
      return;
    }
    if (replayOnFocus && !isFocused) {
      opacity.setValue(0);
      translateY.setValue(18);
      scale.setValue(0.975);
      return;
    }
    if (!replayOnFocus && hasPlayedRef.current) {
      return;
    }
    hasPlayedRef.current = true;

    opacity.setValue(0);
    translateY.setValue(18);
    scale.setValue(0.975);

    const delay = baseDelay + index * delayStep;
    const anim = Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 260,
        delay,
        easing: EASE_OUT,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 300,
        delay,
        easing: EASE_OUT,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1,
        duration: 300,
        delay,
        easing: EASE_OUT,
        useNativeDriver: true,
      }),
    ]);
    anim.start();

    return () => anim.stop();
  }, [
    shouldAnimate,
    replayOnFocus,
    isFocused,
    index,
    baseDelay,
    delayStep,
    opacity,
    translateY,
    scale,
  ]);

  return (
    <Animated.View
      style={[
        styles.container,
        style,
        {
          opacity,
          transform: [{ translateY }, { scale }],
        },
      ]}>
      {children}
    </Animated.View>
  );
}
