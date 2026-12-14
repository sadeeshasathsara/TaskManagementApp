import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { COLORS, HIT_SLOP } from '../../theme';
import Icon from '../Icon/Icon';
import styles from './style';

interface AppHeaderProps {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  rightSlot?: React.ReactNode;
}

export default function AppHeader({
  title,
  subtitle,
  onBack,
  rightSlot,
}: AppHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.leftGroup}>
        {onBack ? (
          <Pressable
            onPress={onBack}
            hitSlop={HIT_SLOP}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            style={({ pressed }) => [
              styles.backButton,
              pressed && { opacity: 0.72, transform: [{ scale: 0.96 }] },
            ]}>
            <Icon name="back" size={20} color={COLORS.ink} />
          </Pressable>
        ) : null}
        <View style={styles.titleBlock}>
          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>
          {subtitle ? (
            <Text style={styles.subtitle} numberOfLines={1}>
              {subtitle}
            </Text>
          ) : null}
        </View>
      </View>
      {rightSlot ? <View style={styles.rightSlot}>{rightSlot}</View> : null}
    </View>
  );
}
