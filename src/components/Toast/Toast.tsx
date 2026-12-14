import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Pressable, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useToast } from '../../context/ToastContext';
import { COLORS } from '../../theme';
import Icon from '../Icon/Icon';
import styles from './style';

const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1);

export default function ToastHost() {
  const { toast, hideToast } = useToast();
  const insets = useSafeAreaInsets();
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(-16)).current;

  useEffect(() => {
    if (toast) {
      opacity.setValue(0);
      translateY.setValue(-16);
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 200,
          easing: EASE_OUT,
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: 0,
          duration: 220,
          easing: EASE_OUT,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [toast, opacity, translateY]);

  if (!toast) {
    return null;
  }

  const isInfo = toast.tone === 'info';
  const isError = toast.tone === 'error';

  return (
    <Animated.View
      pointerEvents="box-none"
      style={[
        styles.host,
        {
          top: insets.top + 10,
          opacity,
          transform: [{ translateY }],
        },
      ]}>
      <Pressable
        onPress={hideToast}
        style={[
          styles.pill,
          isError
            ? styles.errorPill
            : isInfo
            ? styles.infoPill
            : styles.successPill,
        ]}>
        <Icon
          name={isError ? 'alert' : 'checkCircle'}
          size={18}
          color={isInfo ? COLORS.brand : COLORS.white}
        />
        <Text
          style={[styles.text, isInfo ? styles.textDark : styles.textLight]}
          numberOfLines={2}>
          {toast.message}
        </Text>
      </Pressable>
    </Animated.View>
  );
}
