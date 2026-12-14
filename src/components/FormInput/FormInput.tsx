import React, { useState } from 'react';
import {
  Pressable,
  StyleProp,
  Text,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from 'react-native';
import { COLORS, HIT_SLOP } from '../../theme';
import Icon, { IconName } from '../Icon/Icon';
import styles from './style';

interface FormInputProps extends TextInputProps {
  label?: string;
  required?: boolean;
  hint?: string;
  prefix?: string;
  leftIcon?: IconName;
  rightIcon?: IconName;
  onRightPress?: () => void;
  error?: string;
  containerStyle?: StyleProp<ViewStyle>;
  tabularNums?: boolean;
}

export default function FormInput({
  label,
  required,
  hint,
  prefix,
  leftIcon,
  rightIcon,
  onRightPress,
  error,
  multiline,
  containerStyle,
  tabularNums,
  onFocus,
  onBlur,
  ...rest
}: FormInputProps) {
  const [focused, setFocused] = useState(false);

  return (
    <View style={[styles.container, containerStyle]}>
      {label ? (
        <View style={styles.labelRow}>
          <Text style={styles.label}>
            {label}
            {required ? <Text style={styles.required}> *</Text> : null}
          </Text>
          {hint ? <Text style={styles.hint}>{hint}</Text> : null}
        </View>
      ) : null}

      <View
        style={[
          styles.inputWrap,
          multiline && styles.inputWrapMultiline,
          focused && styles.inputWrapFocused,
          !!error && styles.inputWrapError,
        ]}>
        {prefix ? (
          <View style={styles.prefixBox}>
            <Text style={styles.prefixText}>{prefix}</Text>
          </View>
        ) : null}

        {leftIcon ? (
          <View style={{ marginRight: 10, marginTop: multiline ? 2 : 0 }}>
            <Icon
              name={leftIcon}
              size={18}
              color={focused ? COLORS.brand : COLORS.muted}
            />
          </View>
        ) : null}

        <TextInput
          placeholderTextColor={COLORS.placeholder}
          multiline={multiline}
          textAlignVertical={multiline ? 'top' : 'center'}
          onFocus={e => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={e => {
            setFocused(false);
            onBlur?.(e);
          }}
          style={[
            styles.input,
            multiline && styles.inputMultiline,
            tabularNums && { fontVariant: ['tabular-nums'] },
          ]}
          {...rest}
        />

        {rightIcon && onRightPress ? (
          <Pressable
            onPress={onRightPress}
            hitSlop={HIT_SLOP}
            accessibilityRole="button"
            style={styles.rightButton}>
            <Icon name={rightIcon} size={18} color={COLORS.muted} />
          </Pressable>
        ) : null}
      </View>

      {error ? (
        <View style={styles.errorRow}>
          <Icon name="alert" size={14} color={COLORS.danger} />
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : null}
    </View>
  );
}
