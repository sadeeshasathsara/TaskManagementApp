import React, { useRef } from 'react';
import {
  ActivityIndicator,
  Animated,
  Easing,
  Pressable,
  StyleProp,
  Text,
  ViewStyle,
} from 'react-native';
import { COLORS, MOTION } from '../../theme';
import Icon, { IconName } from '../Icon/Icon';
import styles from './style';

type Variant = 'primary' | 'secondary' | 'danger' | 'dangerSoft' | 'ghost';

interface PrimaryButtonProps {
  title: string;
  loadingTitle?: string;
  loading?: boolean;
  disabled?: boolean;
  compact?: boolean;
  variant?: Variant;
  icon?: IconName;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
}

const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1);

export default function PrimaryButton({
  title,
  loadingTitle,
  loading = false,
  disabled = false,
  compact = false,
  variant = 'primary',
  icon,
  onPress,
  style,
}: PrimaryButtonProps) {
  const scale = useRef(new Animated.Value(1)).current;
  const inactive = disabled || loading;

  const textColor =
    variant === 'secondary' || variant === 'ghost'
      ? COLORS.ink
      : variant === 'dangerSoft'
      ? COLORS.danger
      : COLORS.white;

  const handlePressIn = () => {
    if (inactive) {
      return;
    }
    Animated.timing(scale, {
      toValue: MOTION.pressScale,
      duration: MOTION.pressDuration,
      easing: EASE_OUT,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      tension: 260,
      friction: 22,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View style={[{ transform: [{ scale }] }, style]}>
      <Pressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={inactive}
        pressRetentionOffset={{ top: 12, bottom: 12, left: 12, right: 12 }}
        accessibilityRole="button"
        accessibilityState={{ disabled: inactive, busy: loading }}
        style={[
          styles.base,
          compact && styles.compact,
          variant === 'primary' && styles.primary,
          variant === 'secondary' && styles.secondary,
          variant === 'danger' && styles.danger,
          variant === 'dangerSoft' && styles.dangerSoft,
          variant === 'ghost' && styles.ghost,
          inactive && styles.disabled,
        ]}>
        {loading ? (
          <ActivityIndicator size="small" color={textColor} />
        ) : icon ? (
          <Icon name={icon} size={compact ? 16 : 18} color={textColor} />
        ) : null}
        <Text
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.85}
          style={[
            styles.label,
            compact && styles.labelCompact,
            { color: textColor },
          ]}>
          {loading ? loadingTitle || title : title}
        </Text>
      </Pressable>
    </Animated.View>
  );
}
