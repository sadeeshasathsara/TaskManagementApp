import React, { useEffect, useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  Text,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import AppHeader from '../../components/AppHeader/AppHeader';
import EmployeePicker from '../../components/EmployeePicker/EmployeePicker';
import FormInput from '../../components/FormInput/FormInput';
import PrimaryButton from '../../components/PrimaryButton/PrimaryButton';
import QuantityStepper from '../../components/QuantityStepper/QuantityStepper';
import StaggerItem from '../../components/StaggerItem/StaggerItem';
import { useTasks } from '../../context/TaskContext';
import { useToast } from '../../context/ToastContext';
import { useKeyboardHeight } from '../../hooks/useKeyboardHeight';
import { COLORS } from '../../theme';
import { Employee, RootStackParamList, TaskStatus } from '../../types';
import { formatCurrency } from '../../utils/format';
import styles from './style';

type Props = NativeStackScreenProps<RootStackParamList, 'TaskForm'>;

const STATUS_OPTIONS: { key: TaskStatus; label: string }[] = [
  { key: 'pending', label: 'Pending' },
  { key: 'in_progress', label: 'In Progress' },
  { key: 'completed', label: 'Completed' },
];

export default function TaskFormScreen({ navigation, route }: Props) {
  const insets = useSafeAreaInsets();
  const keyboardHeight = useKeyboardHeight();
  const taskId = route.params?.taskId;
  const {
    employees,
    employeesLoading,
    ensureEmployees,
    getTaskById,
    createTask,
    updateTask,
  } = useTasks();

  useEffect(() => {
    ensureEmployees();
  }, [ensureEmployees]);
  const { showToast } = useToast();

  const existingTask = useMemo(
    () => (taskId ? getTaskById(taskId) : undefined),
    [taskId, getTaskById],
  );
  const isEditing = !!existingTask;

  const [title, setTitle] = useState(existingTask?.title || '');
  const [rateText, setRateText] = useState(
    existingTask ? String(existingTask.rate) : '',
  );
  const [quantity, setQuantity] = useState<number>(
    existingTask?.quantity ?? 1,
  );
  const [comment, setComment] = useState(existingTask?.comment || '');
  const [status, setStatus] = useState<TaskStatus>(
    existingTask?.status || 'pending',
  );
  const [selectedEmployees, setSelectedEmployees] = useState<Employee[]>(
    existingTask?.employees || [],
  );
  const [saving, setSaving] = useState(false);

  const [errors, setErrors] = useState<{
    title?: string;
    rate?: string;
    quantity?: string;
    employees?: string;
  }>({});

  const parsedRate = useMemo(() => {
    const cleaned = rateText.replace(/[^0-9.]/g, '');
    const n = parseFloat(cleaned);
    return Number.isFinite(n) ? n : 0;
  }, [rateText]);

  const effectiveQty = quantity > 0 ? quantity : 0;
  const lineTotal = parsedRate * effectiveQty;

  const validate = () => {
    const next: typeof errors = {};
    if (!title.trim()) {
      next.title = 'Task title is required.';
    }
    if (!rateText.trim() || parsedRate <= 0) {
      next.rate = 'Enter a valid rate greater than 0.';
    }
    if (!quantity || quantity < 1) {
      next.quantity = 'Quantity must be at least 1.';
    }
    if (selectedEmployees.length === 0) {
      next.employees = 'Allocate at least one employee or a team.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSave = async () => {
    if (!validate()) {
      showToast('Please check the highlighted fields', 'error');
      return;
    }

    setSaving(true);
    try {
      const payload = {
        title: title.trim(),
        rate: parsedRate,
        quantity,
        comment: comment.trim(),
        status,
        employees: selectedEmployees,
      };

      if (isEditing && existingTask) {
        await updateTask(existingTask.id, payload);
        showToast('Task updated successfully', 'success');
      } else {
        await createTask(payload);
        showToast('Task saved to ledger', 'success');
      }
      navigation.goBack();
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : 'Could not save task.',
        'error',
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.canvas} />

      <AppHeader
        title={isEditing ? 'Edit Task' : 'Create Task'}
        subtitle={
          isEditing
            ? 'Update rates, quantity, team, or comments'
            : 'Add task details, pricing, and employee allocation'
        }
        onBack={() => navigation.goBack()}
      />

      <KeyboardAvoidingView
        style={{
          flex: 1,
          paddingBottom: Platform.OS === 'android' ? keyboardHeight : 0,
        }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={[
            styles.scrollContent,
            keyboardHeight > 0 && { paddingBottom: 28 },
          ]}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          showsVerticalScrollIndicator={false}>
          <StaggerItem index={0} baseDelay={130} delayStep={70}>
            <View style={styles.card}>
              <Text style={styles.sectionLabel}>Task Overview</Text>

            <FormInput
              label="Task Title"
              required
              value={title}
              onChangeText={val => {
                setTitle(val);
                if (errors.title) {
                  setErrors(prev => ({ ...prev, title: undefined }));
                }
              }}
              placeholder="e.g. Transformer Panel Preventive Check"
              error={errors.title}
            />

            <View>
              <Text style={[styles.sectionLabel, { marginBottom: 8 }]}>
                Status
              </Text>
              <View style={styles.statusRow}>
                {STATUS_OPTIONS.map(opt => {
                  const active = status === opt.key;
                  return (
                    <Pressable
                      key={opt.key}
                      onPress={() => setStatus(opt.key)}
                      style={[
                        styles.statusBtn,
                        active && styles.statusBtnActive,
                      ]}>
                      <Text
                        style={[
                          styles.statusText,
                          active && styles.statusTextActive,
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
              <Text style={styles.sectionLabel}>Rate & Quantity</Text>

            <View style={styles.rateQtyRow}>
              <View style={styles.rateCol}>
                <FormInput
                  label="Task Rate"
                  required
                  prefix="LKR"
                  value={rateText}
                  onChangeText={val => {
                    const sanitized = val.replace(/[^0-9.]/g, '');
                    setRateText(sanitized);
                    if (errors.rate) {
                      setErrors(prev => ({ ...prev, rate: undefined }));
                    }
                  }}
                  placeholder="0.00"
                  keyboardType="decimal-pad"
                  tabularNums
                  error={errors.rate}
                />
              </View>

              <View style={styles.qtyCol}>
                <QuantityStepper
                  label="Quantity"
                  value={quantity}
                  error={errors.quantity}
                  onChange={next => {
                    setQuantity(next);
                    if (errors.quantity) {
                      setErrors(prev => ({ ...prev, quantity: undefined }));
                    }
                  }}
                />
              </View>
            </View>

            <View style={styles.totalBanner}>
              <View style={styles.totalLeft}>
                <Text style={styles.totalLabel} numberOfLines={1}>
                  Calculated Total
                </Text>
                <Text
                  style={[
                    styles.totalFormula,
                    { fontVariant: ['tabular-nums'] },
                  ]}
                  numberOfLines={1}
                  adjustsFontSizeToFit
                  minimumFontScale={0.75}>
                  {formatCurrency(parsedRate)} × {effectiveQty} unit
                  {effectiveQty === 1 ? '' : 's'}
                </Text>
              </View>
              <Text
                style={[
                  styles.totalAmount,
                  { fontVariant: ['tabular-nums'] },
                ]}
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.7}>
                {formatCurrency(lineTotal)}
              </Text>
            </View>
            </View>
          </StaggerItem>

          <StaggerItem index={2} baseDelay={130} delayStep={70}>
            <View style={styles.card}>
              <Text style={styles.sectionLabel}>Workforce Allocation</Text>

            <EmployeePicker
              employees={employees}
              loading={employeesLoading}
              selected={selectedEmployees}
              error={errors.employees}
              onChange={next => {
                setSelectedEmployees(next);
                if (errors.employees && next.length > 0) {
                  setErrors(prev => ({ ...prev, employees: undefined }));
                }
              }}
            />
            </View>
          </StaggerItem>

          <StaggerItem index={3} baseDelay={130} delayStep={70}>
            <View style={styles.card}>
              <Text style={styles.sectionLabel}>Notes & Instructions</Text>

              <FormInput
                label="Comment"
                hint="Optional"
                value={comment}
                onChangeText={setComment}
                placeholder="Add work instructions, material notes, or completion remarks..."
                multiline
                numberOfLines={4}
              />
            </View>
          </StaggerItem>
        </ScrollView>

        <View
          style={[
            styles.footer,
            {
              paddingBottom:
                keyboardHeight > 0 ? 10 : Math.max(insets.bottom, 12),
            },
          ]}>
          <View style={styles.footerRow}>
            <PrimaryButton
              title="Cancel"
              variant="secondary"
              disabled={saving}
              onPress={() => navigation.goBack()}
              style={{ flex: 0.42 }}
            />
            <PrimaryButton
              title={isEditing ? 'Update Task' : 'Save Task'}
              loadingTitle={isEditing ? 'Updating...' : 'Saving...'}
              icon="check"
              loading={saving}
              onPress={handleSave}
              style={{ flex: 0.58 }}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
