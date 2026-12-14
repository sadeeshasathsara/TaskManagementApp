import React, { useRef } from 'react';
import { Animated, Easing, Pressable, Text, View } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, MOTION } from '../../theme';
import Icon from '../Icon/Icon';
import styles from './style';

const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1);

interface CustomTabBarProps extends BottomTabBarProps {
  onCreateTask: () => void;
}

export default function TabBar({
  state,
  navigation,
  onCreateTask,
}: CustomTabBarProps) {
  const insets = useSafeAreaInsets();
  const createScale = useRef(new Animated.Value(1)).current;

  const isHome = state.index === 0;
  const isProfile = state.index === 1;

  const animateCreateIn = () => {
    Animated.timing(createScale, {
      toValue: MOTION.pressScale,
      duration: MOTION.pressDuration,
      easing: EASE_OUT,
      useNativeDriver: true,
    }).start();
  };

  const animateCreateOut = () => {
    Animated.spring(createScale, {
      toValue: 1,
      tension: 260,
      friction: 22,
      useNativeDriver: true,
    }).start();
  };

  return (
    <View
      style={[
        styles.container,
        { paddingBottom: Math.max(insets.bottom, 10) },
      ]}>
      <Pressable
        onPress={() => navigation.navigate('HomeTab')}
        accessibilityRole="tab"
        accessibilityState={{ selected: isHome }}
        style={styles.tabBtn}>
        <Icon
          name="home"
          size={21}
          color={isHome ? COLORS.brand : COLORS.muted}
          strokeWidth={isHome ? 2.1 : 1.75}
        />
        <Text style={[styles.tabLabel, isHome && styles.tabLabelActive]}>
          Tasks
        </Text>
        <View style={isHome ? styles.indicator : styles.indicatorHidden} />
      </Pressable>

      <Animated.View style={{ transform: [{ scale: createScale }] }}>
        <Pressable
          onPress={onCreateTask}
          onPressIn={animateCreateIn}
          onPressOut={animateCreateOut}
          accessibilityRole="button"
          accessibilityLabel="Create new task"
          style={styles.createBtn}>
          <Icon name="plus" size={17} color={COLORS.white} strokeWidth={2.3} />
          <Text style={styles.createLabel}>New Task</Text>
        </Pressable>
      </Animated.View>

      <Pressable
        onPress={() => navigation.navigate('ProfileTab')}
        accessibilityRole="tab"
        accessibilityState={{ selected: isProfile }}
        style={styles.tabBtn}>
        <Icon
          name="profile"
          size={21}
          color={isProfile ? COLORS.brand : COLORS.muted}
          strokeWidth={isProfile ? 2.1 : 1.75}
        />
        <Text style={[styles.tabLabel, isProfile && styles.tabLabelActive]}>
          Profile
        </Text>
        <View style={isProfile ? styles.indicator : styles.indicatorHidden} />
      </Pressable>
    </View>
  );
}
