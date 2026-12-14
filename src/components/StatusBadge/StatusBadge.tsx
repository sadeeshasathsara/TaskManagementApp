import React from 'react';
import { Text, View } from 'react-native';
import { TaskStatus } from '../../types';
import styles from './style';

const LABELS: Record<TaskStatus, string> = {
  pending: 'Pending',
  in_progress: 'In Progress',
  completed: 'Completed',
};

export default function StatusBadge({ status }: { status: TaskStatus }) {
  const boxStyle =
    status === 'completed'
      ? styles.completedBox
      : status === 'in_progress'
      ? styles.inProgressBox
      : styles.pendingBox;

  const textStyle =
    status === 'completed'
      ? styles.completedText
      : status === 'in_progress'
      ? styles.inProgressText
      : styles.pendingText;

  return (
    <View style={[styles.badge, boxStyle]}>
      <Text style={[styles.label, textStyle]} numberOfLines={1}>
        {LABELS[status]}
      </Text>
    </View>
  );
}
