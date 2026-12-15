import React, { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Modal,
  Pressable,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, HIT_SLOP } from '../../theme';
import { useKeyboardHeight } from '../../hooks/useKeyboardHeight';
import { AllocationMode, Employee } from '../../types';
import { getAvatarTone, getInitials } from '../../utils/format';
import Icon from '../Icon/Icon';
import PrimaryButton from '../PrimaryButton/PrimaryButton';
import StaggerItem from '../StaggerItem/StaggerItem';
import styles from './style';

interface EmployeePickerProps {
  employees: Employee[];
  loading?: boolean;
  selected: Employee[];
  error?: string;
  onChange: (next: Employee[]) => void;
}

export default function EmployeePicker({
  employees,
  loading = false,
  selected,
  error,
  onChange,
}: EmployeePickerProps) {
  const insets = useSafeAreaInsets();
  const keyboardHeight = useKeyboardHeight();
  const [modalVisible, setModalVisible] = useState(false);
  const [mode, setMode] = useState<AllocationMode>(
    selected.length > 1 ? 'team' : 'solo',
  );
  const [query, setQuery] = useState('');

  const selectedIds = useMemo(
    () => new Set(selected.map(e => e.id)),
    [selected],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return employees;
    }
    return employees.filter(
      e =>
        e.name.toLowerCase().includes(q) ||
        e.role.toLowerCase().includes(q) ||
        (e.department || '').toLowerCase().includes(q),
    );
  }, [employees, query]);

  const handleModeSwitch = (nextMode: AllocationMode) => {
    setMode(nextMode);
    if (nextMode === 'solo' && selected.length > 1) {
      onChange([selected[0]]);
    }
  };

  const handleToggleEmployee = (emp: Employee) => {
    if (mode === 'solo') {
      if (selectedIds.has(emp.id)) {
        onChange([]);
      } else {
        onChange([emp]);
        setModalVisible(false);
      }
      return;
    }

    if (selectedIds.has(emp.id)) {
      onChange(selected.filter(e => e.id !== emp.id));
    } else {
      onChange([...selected, emp]);
    }
  };

  const handleRemoveChip = (id: string) => {
    onChange(selected.filter(e => e.id !== id));
  };

  const isTeamSelected = selected.length > 1 || mode === 'team';

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.label}>
          Allocate Employees<Text style={styles.required}> *</Text>
        </Text>
        <View
          style={[styles.modeBadge, isTeamSelected && styles.modeBadgeTeam]}>
          <Icon
            name={isTeamSelected ? 'users' : 'user'}
            size={12}
            color={isTeamSelected ? COLORS.brand : COLORS.inkSecondary}
          />
          <Text
            style={[
              styles.modeBadgeText,
              isTeamSelected && styles.modeBadgeTextTeam,
            ]}>
            {selected.length === 0
              ? mode === 'team'
                ? 'Team mode'
                : 'Single mode'
              : selected.length === 1
              ? '1 Employee'
              : `Team · ${selected.length} Members`}
          </Text>
        </View>
      </View>

      <View style={styles.modeSwitchRow}>
        <Pressable
          onPress={() => handleModeSwitch('solo')}
          style={[
            styles.modeOption,
            mode === 'solo' && styles.modeOptionActive,
          ]}>
          <Icon
            name="user"
            size={15}
            color={mode === 'solo' ? COLORS.brand : COLORS.muted}
          />
          <Text
            style={[
              styles.modeOptionText,
              mode === 'solo' && styles.modeOptionTextActive,
            ]}>
            Single Employee
          </Text>
        </Pressable>

        <Pressable
          onPress={() => handleModeSwitch('team')}
          style={[
            styles.modeOption,
            mode === 'team' && styles.modeOptionActive,
          ]}>
          <Icon
            name="users"
            size={15}
            color={mode === 'team' ? COLORS.brand : COLORS.muted}
          />
          <Text
            style={[
              styles.modeOptionText,
              mode === 'team' && styles.modeOptionTextActive,
            ]}>
            Team (Multiple)
          </Text>
        </Pressable>
      </View>

      <Pressable
        onPress={() => setModalVisible(true)}
        style={[styles.selectorBox, !!error && styles.selectorBoxError]}>
        {selected.length === 0 ? (
          <View style={styles.emptyPromptRow}>
            <Text style={styles.emptyPromptText}>
              {mode === 'team'
                ? 'Tap to allocate team members...'
                : 'Tap to allocate an employee...'}
            </Text>
            <Icon name="chevronRight" size={18} color={COLORS.muted} />
          </View>
        ) : (
          <>
            <View style={styles.chipsWrap}>
              {selected.map(emp => {
                const tone = getAvatarTone(emp.id + emp.name);
                return (
                  <View key={emp.id} style={styles.chip}>
                    <View
                      style={[styles.chipAvatar, { backgroundColor: tone.bg }]}>
                      <Text
                        style={[styles.chipAvatarText, { color: tone.text }]}>
                        {getInitials(emp.name)}
                      </Text>
                    </View>
                    <Text style={styles.chipName} numberOfLines={1}>
                      {emp.name}
                    </Text>
                    <Pressable
                      onPress={() => handleRemoveChip(emp.id)}
                      hitSlop={HIT_SLOP}
                      style={styles.chipRemove}>
                      <Icon name="close" size={13} color={COLORS.muted} />
                    </Pressable>
                  </View>
                );
              })}
            </View>

            <View style={styles.addMoreBtn}>
              <Icon
                name={mode === 'team' ? 'users' : 'edit'}
                size={15}
                color={COLORS.brand}
              />
              <Text style={styles.addMoreText}>
                {mode === 'team'
                  ? 'Add or adjust team members'
                  : 'Change assigned employee'}
              </Text>
            </View>
          </>
        )}
      </Pressable>

      {error ? (
        <View style={styles.errorRow}>
          <Icon name="alert" size={14} color={COLORS.danger} />
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : null}

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        statusBarTranslucent
        onRequestClose={() => setModalVisible(false)}>
        <View
          style={[
            styles.sheetBackdrop,
            { paddingBottom: keyboardHeight },
          ]}>
          <Pressable
            style={{ flex: 1 }}
            onPress={() => setModalVisible(false)}
          />
          <View
            style={[
              styles.sheetCard,
              keyboardHeight > 0 && { height: '90%' },
            ]}>
            <View style={styles.sheetHandleWrap}>
              <View style={styles.sheetHandle} />
            </View>

            <View style={styles.sheetHeader}>
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={styles.sheetTitle} numberOfLines={1}>
                  {mode === 'team' ? 'Select Team Members' : 'Select Employee'}
                </Text>
                <Text style={styles.sheetSubtitle} numberOfLines={2}>
                  {mode === 'team'
                    ? `${selected.length} selected — tap multiple people to form a team`
                    : 'Choose one employee for this task'}
                </Text>
              </View>
              <Pressable
                onPress={() => setModalVisible(false)}
                style={styles.closeBtn}>
                <Icon name="close" size={18} color={COLORS.ink} />
              </Pressable>
            </View>

            <View style={styles.searchWrap}>
              <View style={styles.searchBox}>
                <Icon name="search" size={17} color={COLORS.muted} />
                <TextInput
                  value={query}
                  onChangeText={setQuery}
                  placeholder="Search by name, role, or department..."
                  placeholderTextColor={COLORS.placeholder}
                  style={styles.searchInput}
                />
                {query ? (
                  <Pressable onPress={() => setQuery('')} hitSlop={HIT_SLOP}>
                    <Icon name="close" size={16} color={COLORS.muted} />
                  </Pressable>
                ) : null}
              </View>
            </View>

            <FlatList
              style={styles.listFlex}
              data={filtered}
              keyExtractor={item => item.id}
              contentContainerStyle={styles.listContent}
              keyboardShouldPersistTaps="handled"
              ListEmptyComponent={
                loading ? (
                  <View style={styles.emptyListWrap}>
                    <ActivityIndicator size="small" color={COLORS.brand} />
                    <Text style={styles.emptyListSub}>Loading employees...</Text>
                  </View>
                ) : (
                  <View style={styles.emptyListWrap}>
                    <Icon name="users" size={28} color={COLORS.muted} />
                    <Text style={styles.emptyListTitle}>
                      {query.trim()
                        ? 'No matching employees'
                        : 'No employees available'}
                    </Text>
                    <Text style={styles.emptyListSub}>
                      {query.trim()
                        ? 'Try a different name or role.'
                        : 'Employees loaded from your organization will appear here.'}
                    </Text>
                  </View>
                )
              }
              renderItem={({ item, index }) => {
                const isSelected = selectedIds.has(item.id);
                const tone = getAvatarTone(item.id + item.name);
                const activeCount = item.activeTasksCount ?? 0;
                const taskLabel =
                  activeCount === 0
                    ? 'No active tasks'
                    : activeCount === 1
                    ? '1 active task'
                    : `${activeCount} active tasks`;
                return (
                  <StaggerItem
                    index={index}
                    baseDelay={150}
                    delayStep={45}
                    maxAnimatedIndex={8}>
                    <Pressable
                      onPress={() => handleToggleEmployee(item)}
                      style={({ pressed }) => [
                        styles.empRow,
                        isSelected && styles.empRowSelected,
                        pressed && { opacity: 0.85 },
                      ]}>
                      <View
                        style={[styles.empAvatar, { backgroundColor: tone.bg }]}>
                        <Text
                          style={[styles.empAvatarText, { color: tone.text }]}>
                          {getInitials(item.name)}
                        </Text>
                      </View>
                      <View style={styles.empInfo}>
                        <Text style={styles.empName} numberOfLines={1}>
                          {item.name}
                        </Text>
                        <Text style={styles.empSub} numberOfLines={1}>
                          {item.role} · {taskLabel}
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.checkbox,
                          isSelected && styles.checkboxActive,
                        ]}>
                        {isSelected ? (
                          <Icon name="check" size={14} color={COLORS.white} />
                        ) : null}
                      </View>
                    </Pressable>
                  </StaggerItem>
                );
              }}
            />

            <View
              style={[
                styles.sheetFooter,
                {
                  paddingBottom:
                    keyboardHeight > 0 ? 10 : Math.max(insets.bottom, 12),
                },
              ]}>
              <PrimaryButton
                title={
                  selected.length > 0
                    ? `Done (${selected.length} Selected)`
                    : 'Done'
                }
                onPress={() => setModalVisible(false)}
              />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
