import React from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { COLORS } from '../../theme';
import Icon from '../Icon/Icon';
import styles from './style';

interface QuantityStepperProps {
  label?: string;
  required?: boolean;
  value: number;
  min?: number;
  max?: number;
  error?: string;
  onChange: (next: number) => void;
}

export default function QuantityStepper({
  label = 'Quantity',
  required = true,
  value,
  min = 1,
  max = 99999,
  error,
  onChange,
}: QuantityStepperProps) {
  const canDecrement = value > min;
  const canIncrement = value < max;

  const handleText = (raw: string) => {
    const digits = raw.replace(/[^0-9]/g, '');
    if (!digits) {
      onChange(0);
      return;
    }
    const parsed = Math.min(max, parseInt(digits, 10));
    onChange(Number.isNaN(parsed) ? min : parsed);
  };

  return (
    <View style={styles.container}>
      {label ? (
        <View style={styles.labelRow}>
          <Text style={styles.label}>
            {label}
            {required ? <Text style={styles.required}> *</Text> : null}
          </Text>
        </View>
      ) : null}

      <View style={[styles.stepperWrap, !!error && styles.stepperWrapError]}>
        <Pressable
          onPress={() => canDecrement && onChange(value - 1)}
          disabled={!canDecrement}
          accessibilityRole="button"
          accessibilityLabel="Decrease quantity"
          style={({ pressed }) => [
            styles.stepBtn,
            !canDecrement && styles.stepBtnDisabled,
            pressed && canDecrement && { transform: [{ scale: 0.93 }] },
          ]}>
          <Icon name="minus" size={16} color={COLORS.ink} />
        </Pressable>

        <TextInput
          value={value > 0 ? String(value) : ''}
          onChangeText={handleText}
          onBlur={() => {
            if (value < min) {
              onChange(min);
            }
          }}
          keyboardType="number-pad"
          selectTextOnFocus
          placeholder="1"
          placeholderTextColor={COLORS.placeholder}
          style={[styles.valueInput, { fontVariant: ['tabular-nums'] }]}
        />

        <Pressable
          onPress={() => canIncrement && onChange(value + 1)}
          disabled={!canIncrement}
          accessibilityRole="button"
          accessibilityLabel="Increase quantity"
          style={({ pressed }) => [
            styles.stepBtn,
            !canIncrement && styles.stepBtnDisabled,
            pressed && canIncrement && { transform: [{ scale: 0.93 }] },
          ]}>
          <Icon name="plus" size={16} color={COLORS.ink} />
        </Pressable>
      </View>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}
