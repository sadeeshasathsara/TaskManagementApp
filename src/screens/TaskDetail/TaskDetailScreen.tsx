import React, { useState } from 'react';
import { Pressable, ScrollView, StatusBar, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import AppHeader from '../../components/AppHeader/AppHeader';
import ConfirmDialog from '../../components/ConfirmDialog/ConfirmDialog';
import Icon from '../../components/Icon/Icon';
import PrimaryButton from '../../components/PrimaryButton/PrimaryButton';
import StaggerItem from '../../components/StaggerItem/StaggerItem';
import StatusBadge from '../../components/StatusBadge/StatusBadge';
import { useTasks } from '../../context/TaskContext';
import { useToast } from '../../context/ToastContext';
import { COLORS } from '../../theme';
import { RootStackParamList, TaskStatus } from '../../types';
import {
  formatCurrency,
  formatShortDate,
  getAvatarTone,
  getInitials,
} from '../../utils/format';
import styles from './style';

type Props = NativeStackScreenProps<RootStackParamList, 'TaskDetail'>;

const STATUS_OPTIONS: { key: TaskStatus; label: string }[] = [
  { key: 'pending', label: 'Pending' },
  { key: 'in_progress', label: 'In Progress' },
  { key: 'completed', label: 'Completed' },
];

export default function TaskDetailScreen({ navigation, route }: Props) {
  const insets = useSafeAreaInsets();
  const { taskId } = route.params;
  const { getTaskById, updateTaskStatus, deleteTask } = useTasks();
  const { showToast } = useToast();

  const [confirmVisible, setConfirmVisible] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const task = getTaskById(taskId);

  if (!task) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <AppHeader title="Task Details" onBack={() => navigation.goBack()} />
        <View style={styles.notFoundWrap}>
          <Icon name="alert" size={32} color={COLORS.muted} />
          <Text style={styles.notFoundTitle}>Task not found</Text>
          <Text style={styles.notFoundDesc}>
            This task may have been removed from the ledger.
          </Text>
          <PrimaryButton
            title="Back to Tasks"
            compact
            onPress={() => navigation.goBack()}
          />
        </View>
      </SafeAreaView>
    );
  }

  const total = task.rate * task.quantity;
  const isTeam = task.employees.length > 1;

  const handleStatusChange = async (nextStatus: TaskStatus) => {
    if (nextStatus === task.status) {
      return;
    }
    await updateTaskStatus(task.id, nextStatus);
    showToast(
      `Status updated to ${
        nextStatus === 'in_progress'
          ? 'In Progress'
          : nextStatus === 'completed'
          ? 'Completed'
          : 'Pending'
      }`,
      'success',
    );
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteTask(task.id);
      setConfirmVisible(false);
      showToast('Task deleted', 'info');
      navigation.goBack();
    } finally {
      setDeleting(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.canvas} />

      <AppHeader
        title="Task Details"
        subtitle={`Updated ${formatShortDate(task.updatedAt)}`}
        onBack={() => navigation.goBack()}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <StaggerItem index={0} baseDelay={130} delayStep={70}>
          <View style={styles.heroCard}>
          <View style={styles.heroTop}>
            <Text style={styles.heroTitle}>{task.title}</Text>
            <StatusBadge status={task.status} />
          </View>

          <View style={styles.metaRow}>
            <Icon name="clock" size={13} color={COLORS.muted} />
            <Text style={styles.metaText}>
              Created {formatShortDate(task.createdAt)}
            </Text>
          </View>

          <View style={styles.statusSection}>
            <Text style={styles.statusLabel}>Quick Status Update</Text>
            <View style={styles.statusRow}>
              {STATUS_OPTIONS.map(opt => {
                const active = task.status === opt.key;
                return (
                  <Pressable
                    key={opt.key}
                    onPress={() => handleStatusChange(opt.key)}
                    style={({ pressed }) => [
                      styles.statusPill,
                      active && styles.statusPillActive,
                      pressed && { opacity: 0.78 },
                    ]}>
                    <Text
                      style={[
                        styles.statusPillText,
                        active && styles.statusPillTextActive,
                      ]}>
                      {opt.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
          </View>
        </StaggerItem>

        <StaggerItem index={1} baseDelay={130} delayStep={70}>
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Rate & Quantity</Text>
            <Icon name="currency" size={16} color={COLORS.muted} />
          </View>

          <View style={styles.ledgerGrid}>
            <View style={styles.ledgerItem}>
              <Text style={styles.ledgerLabel} numberOfLines={1}>
                Unit Rate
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
            <View style={styles.ledgerDivider} />
            <View style={styles.ledgerItem}>
              <Text style={styles.ledgerLabel} numberOfLines={1}>
                Quantity
              </Text>
              <Text
                style={[
                  styles.ledgerValue,
                  { fontVariant: ['tabular-nums'] },
                ]}
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.75}>
                {task.quantity} {task.quantity === 1 ? 'unit' : 'units'}
              </Text>
            </View>
          </View>

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total Task Value</Text>
            <Text
              style={[styles.totalValue, { fontVariant: ['tabular-nums'] }]}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.7}>
              {formatCurrency(total)}
            </Text>
          </View>
          </View>
        </StaggerItem>

        <StaggerItem index={2} baseDelay={130} delayStep={70}>
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Allocated Workforce</Text>
            <View style={styles.cardBadge}>
              <Icon
                name={isTeam ? 'users' : 'user'}
                size={12}
                color={COLORS.brand}
              />
              <Text style={styles.cardBadgeText}>
                {isTeam
                  ? `Team · ${task.employees.length}`
                  : 'Single Employee'}
              </Text>
            </View>
          </View>

          {task.employees.map((emp, idx) => {
            const tone = getAvatarTone(emp.id + emp.name);
            const isLast = idx === task.employees.length - 1;
            return (
              <View
                key={emp.id}
                style={[styles.empRow, isLast && styles.empRowLast]}>
                <View style={[styles.empAvatar, { backgroundColor: tone.bg }]}>
                  <Text style={[styles.empAvatarText, { color: tone.text }]}>
                    {getInitials(emp.name)}
                  </Text>
                </View>
                <View style={styles.empInfo}>
                  <Text style={styles.empName} numberOfLines={1}>
                    {emp.name}
                  </Text>
                  <Text style={styles.empRole} numberOfLines={1}>
                    {emp.role}
                    {emp.department ? ` · ${emp.department}` : ''}
                  </Text>
                </View>
              </View>
            );
          })}
          </View>
        </StaggerItem>

        <StaggerItem index={3} baseDelay={130} delayStep={70}>
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Comment</Text>
              <Icon name="comment" size={16} color={COLORS.muted} />
            </View>
            {task.comment ? (
              <Text style={styles.commentBody}>{task.comment}</Text>
            ) : (
              <Text style={styles.commentEmpty}>
                No comments added to this task.
              </Text>
            )}
          </View>
        </StaggerItem>
      </ScrollView>

      <View
        style={[
          styles.footer,
          { paddingBottom: Math.max(insets.bottom, 12) },
        ]}>
        <View style={styles.footerRow}>
          <PrimaryButton
            title="Delete"
            variant="dangerSoft"
            icon="trash"
            onPress={() => setConfirmVisible(true)}
            style={{ flex: 0.4 }}
          />
          <PrimaryButton
            title="Edit Task"
            icon="edit"
            onPress={() =>
              navigation.navigate('TaskForm', { taskId: task.id })
            }
            style={{ flex: 0.6 }}
          />
        </View>
      </View>

      <ConfirmDialog
        visible={confirmVisible}
        title="Delete this task?"
        message={`"${task.title}" and its allocation record will be permanently removed.`}
        confirmLabel="Delete"
        destructive
        icon="trash"
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setConfirmVisible(false)}
      />
    </SafeAreaView>
  );
}
