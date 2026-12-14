import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Modal, Pressable, Text, View } from 'react-native';
import { COLORS } from '../../theme';
import Icon, { IconName } from '../Icon/Icon';
import PrimaryButton from '../PrimaryButton/PrimaryButton';
import styles from './style';

interface ConfirmDialogProps {
  visible: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  icon?: IconName;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1);

export default function ConfirmDialog({
  visible,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  destructive = false,
  icon = 'alert',
  loading = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.95)).current;

  useEffect(() => {
    if (visible) {
      opacity.setValue(0);
      scale.setValue(0.95);
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 180,
          easing: EASE_OUT,
          useNativeDriver: true,
        }),
        Animated.timing(scale, {
          toValue: 1,
          duration: 210,
          easing: EASE_OUT,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible, opacity, scale]);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      statusBarTranslucent
      onRequestClose={onCancel}>
      <Pressable
        style={styles.backdrop}
        onPress={loading ? undefined : onCancel}>
        <Animated.View
          style={[
            styles.card,
            { opacity, transform: [{ scale }] },
          ]}>
          <Pressable>
            <View
              style={[
                styles.iconBadge,
                destructive ? styles.iconDanger : styles.iconBrand,
              ]}>
              <Icon
                name={icon}
                size={22}
                color={destructive ? COLORS.danger : COLORS.brand}
              />
            </View>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.message}>{message}</Text>

            <View style={styles.actions}>
              <PrimaryButton
                title={cancelLabel}
                variant="secondary"
                compact
                disabled={loading}
                onPress={onCancel}
                style={styles.actionItem}
              />
              <PrimaryButton
                title={confirmLabel}
                variant={destructive ? 'danger' : 'primary'}
                compact
                loading={loading}
                onPress={onConfirm}
                style={styles.actionItem}
              />
            </View>
          </Pressable>
        </Animated.View>
      </Pressable>
    </Modal>
  );
}
