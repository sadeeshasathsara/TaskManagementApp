import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Image, StatusBar, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useAuth } from '../../context/AuthContext';
import { COLORS } from '../../theme';
import { RootStackParamList } from '../../types';
import styles from './style';

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1);

export default function SplashScreen({ navigation }: Props) {
  const { session, bootstrapping } = useAuth();
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.95)).current;
  const progress = useRef(new Animated.Value(0)).current;
  const navigatedRef = useRef(false);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 280,
        easing: EASE_OUT,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1,
        duration: 320,
        easing: EASE_OUT,
        useNativeDriver: true,
      }),
      Animated.timing(progress, {
        toValue: 1,
        duration: 950,
        easing: EASE_OUT,
        useNativeDriver: false,
      }),
    ]).start();
  }, [opacity, scale, progress]);

  useEffect(() => {
    if (bootstrapping || navigatedRef.current) {
      return;
    }
    const timer = setTimeout(() => {
      if (navigatedRef.current) {
        return;
      }
      navigatedRef.current = true;
      navigation.replace(session ? 'MainTabs' : 'Login');
    }, 1050);

    return () => clearTimeout(timer);
  }, [bootstrapping, session, navigation]);

  const barWidth = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['12%', '100%'],
  });

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.brand} />

      <Animated.View
        style={[
          styles.centerWrap,
          { opacity, transform: [{ scale }] },
        ]}>
        <View style={styles.logoFrame}>
          <Image
            source={require('../../assets/images/logo.png')}
            style={styles.logoImg}
            resizeMode="cover"
          />
        </View>
        <Text style={styles.appName}>Task Management</Text>
        <Text style={styles.tagline}>Operations · Allocation · Costing</Text>

        <View style={styles.loaderTrack}>
          <Animated.View style={[styles.loaderBar, { width: barWidth }]} />
        </View>
      </Animated.View>

      <Text style={styles.footerVersion}>v1.0.0</Text>
    </View>
  );
}
