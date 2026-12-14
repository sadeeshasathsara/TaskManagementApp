import React, { useRef } from 'react';
import { Animated, Easing, Pressable, Text, View } from 'react-native';
import { COLORS, HIT_SLOP, MOTION } from '../../theme';
import { TaskItem } from '../../types';
import { formatCurrency, getAvatarTone, getInitials } from '../../utils/format';
import Icon from '../Icon/Icon';
import StatusBadge from '../StatusBadge/StatusBadge';
import styles from './style';

interface TaskCardProps {
  task: TaskItem;
  onPress: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1);

export default function TaskCard({
  task,
  onPress,
  onEdit,
  onDelete,
}: TaskCardProps) {
  const scale = useRef(new Animated.Value(1)).current;
  const total = task.rate * task.quantity;
  const isTeam = task.employees.length > 1;
  const visibleEmployees = task.employees.slice(0, 3);
  const overflowCount = Math.max(0, task.employees.length - 3);

  const handlePressIn = () => {
    Animated.timing(scale, {
      toValue: 0.985,
      duration: MOTION.pressDuration,
      easing: EASE_OUT,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      tension: 260,
      friction: 24,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <Pressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        accessibilityRole="button"
        style={styles.card}>
        <View style={styles.topRow}>
          <View style={styles.titleBlock}>
            <Text style={styles.title} numberOfLines={2}>
              {task.title}
            </Text>
          </View>
          <StatusBadge status={task.status} />
        </View>

        {task.comment ? (
          <View style={styles.commentRow}>
            <View style={{ marginTop: 2 }}>
              <Icon name="comment" size={13} color={COLORS.muted} />
            </View>
            <Text style={styles.commentText} numberOfLines={2}>
              {task.comment}
            </Text>
          </View>
        ) : null}

        <View style={styles.ledgerRow}>
          <View style={styles.ledgerCell}>
            <Text style={styles.ledgerLabel} numberOfLines={1}>
              Rate
            </Text>
            <Text
              style={[
                styles.ledgerValue,
                { fontVariant: ['tabular-nums'] },
              ]}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.75}>
              {formatCurrency(task.rate)}
            </Text>
          </View>

          <View style={[styles.ledgerCell, { flex: 0.6, alignItems: 'center' }]}>
            <Text style={styles.ledgerLabel} numberOfLines={1}>
              Qty
            </Text>
            <Text
              style={[
                styles.ledgerValue,
                { fontVariant: ['tabular-nums'] },
              ]}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.75}>
              × {task.quantity}
            </Text>
          </View>

          <View style={styles.ledgerTotalCell}>
            <Text style={styles.ledgerLabel} numberOfLines={1}>
              Total
            </Text>
            <Text
              style={[
                styles.ledgerTotalValue,
                { fontVariant: ['tabular-nums'] },
              ]}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.7}>
              {formatCurrency(total)}
            </Text>
          </View>
        </View>

        <View style={styles.footerRow}>
          <View style={styles.assigneeGroup}>
            <View style={styles.avatarStack}>
              {visibleEmployees.map((emp, idx) => {
                const tone = getAvatarTone(emp.id + emp.name);
                return (
                  <View
                    key={emp.id}
                    style={[
                      styles.avatar,
                      idx > 0 && styles.avatarOverlap,
                      { backgroundColor: tone.bg },
                    ]}>
                    <Text style={[styles.avatarText, { color: tone.text }]}>
                      {getInitials(emp.name)}
                    </Text>
                  </View>
                );
              })}
              {overflowCount > 0 ? (
                <View
                  style={[
                    styles.avatar,
                    styles.avatarOverlap,
                    { backgroundColor: COLORS.well },
                  ]}>
                  <Text style={[styles.avatarText, { color: COLORS.ink }]}>
                    +{overflowCount}
                  </Text>
                </View>
              ) : null}
            </View>

            <View style={styles.assigneeMeta}>
              <Text style={styles.assigneeName} numberOfLines={1}>
                {task.employees.length === 0
                  ? 'Unassigned'
                  : isTeam
                  ? `${task.employees[0].name} + ${task.employees.length - 1} more`
                  : task.employees[0].name}
              </Text>
              <View style={styles.modePill}>
                <Icon
                  name={isTeam ? 'users' : 'user'}
                  size={11}
                  color={COLORS.muted}
                />
                <Text style={styles.modeText} numberOfLines={1}>
                  {isTeam
                    ? `Team · ${task.employees.length} allocated`
                    : 'Single employee'}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.quickActions}>
            <Pressable
              onPress={e => {
                e.stopPropagation();
                onEdit();
              }}
              hitSlop={HIT_SLOP}
              accessibilityLabel="Edit task"
              style={({ pressed }) => [
                styles.iconBtn,
                pressed && { opacity: 0.7, transform: [{ scale: 0.94 }] },
              ]}>
              <Icon name="edit" size={15} color={COLORS.inkSecondary} />
            </Pressable>
            <Pressable
              onPress={e => {
                e.stopPropagation();
                onDelete();
              }}
              hitSlop={HIT_SLOP}
              accessibilityLabel="Delete task"
              style={({ pressed }) => [
                styles.iconBtn,
                styles.iconBtnDanger,
                pressed && { opacity: 0.7, transform: [{ scale: 0.94 }] },
              ]}>
              <Icon name="trash" size={15} color={COLORS.danger} />
            </Pressable>
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}
