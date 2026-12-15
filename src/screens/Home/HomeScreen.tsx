import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  RefreshControl,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import ConfirmDialog from '../../components/ConfirmDialog/ConfirmDialog';
import Icon from '../../components/Icon/Icon';
import PrimaryButton from '../../components/PrimaryButton/PrimaryButton';
import SkeletonCard from '../../components/SkeletonCard/SkeletonCard';
import StaggerItem from '../../components/StaggerItem/StaggerItem';
import TaskCard from '../../components/TaskCard/TaskCard';
import { useAuth } from '../../context/AuthContext';
import { useTasks } from '../../context/TaskContext';
import { useToast } from '../../context/ToastContext';
import { useDebounce } from '../../hooks/useDebounce';
import { useKeyboardHeight } from '../../hooks/useKeyboardHeight';
import { COLORS, HIT_SLOP } from '../../theme';
import {
  RootStackParamList,
  TaskItem,
  TaskQueryParams,
  TaskStatus,
} from '../../types';
import { formatCurrency } from '../../utils/format';
import styles from './style';

type FilterKey = 'all' | TaskStatus | 'team' | 'solo';

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'pending', label: 'Pending' },
  { key: 'in_progress', label: 'In Progress' },
  { key: 'completed', label: 'Completed' },
  { key: 'team', label: 'Team Tasks' },
  { key: 'solo', label: 'Single' },
];

export default function HomeScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { session } = useAuth();
  const {
    tasks,
    summary,
    pagination,
    loading,
    refreshing,
    loadingMore,
    fetchTasks,
    loadMoreTasks,
    deleteTask,
  } = useTasks();
  const { showToast } = useToast();
  const keyboardHeight = useKeyboardHeight();

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<FilterKey>('all');
  const [pendingDelete, setPendingDelete] = useState<TaskItem | null>(null);
  const [deleting, setDeleting] = useState(false);

  const debouncedSearch = useDebounce(search, 250);

  const queryParams = useMemo<TaskQueryParams>(() => {
    const params: TaskQueryParams = { perPage: 15 };
    if (debouncedSearch.trim()) {
      params.search = debouncedSearch.trim();
    }
    if (
      filter === 'pending' ||
      filter === 'in_progress' ||
      filter === 'completed'
    ) {
      params.status = filter;
    } else if (filter === 'team' || filter === 'solo') {
      params.allocationMode = filter;
    }
    return params;
  }, [debouncedSearch, filter]);

  useEffect(() => {
    fetchTasks(queryParams, false);
  }, [queryParams, fetchTasks]);

  const handleRefresh = useCallback(() => {
    fetchTasks(queryParams, true);
  }, [fetchTasks, queryParams]);

  const handleConfirmDelete = async () => {
    if (!pendingDelete) {
      return;
    }
    setDeleting(true);
    try {
      await deleteTask(pendingDelete.id);
      showToast(`Deleted "${pendingDelete.title}"`, 'info');
      setPendingDelete(null);
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : 'Failed to delete task.',
        'error',
      );
    } finally {
      setDeleting(false);
    }
  };

  const renderHeader = () => (
    <>
      <View style={styles.summaryWrap}>
        <View style={styles.summaryCard}>
          <View style={styles.summaryCell}>
            <Text style={styles.summaryLabel} numberOfLines={1}>
              Active
            </Text>
            <Text
              style={[styles.summaryValue, { fontVariant: ['tabular-nums'] }]}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.75}>
              {summary.activeTasks} / {summary.totalTasks}
            </Text>
          </View>

          <View style={styles.summaryDivider} />

          <View style={styles.summaryCell}>
            <Text style={styles.summaryLabel} numberOfLines={1}>
              Total Qty
            </Text>
            <Text
              style={[styles.summaryValue, { fontVariant: ['tabular-nums'] }]}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.75}>
              {summary.totalQuantity}
            </Text>
          </View>

          <View style={styles.summaryDivider} />

          <View
            style={[styles.summaryCell, { flex: 1.5, alignItems: 'flex-end' }]}>
            <Text style={styles.summaryLabel} numberOfLines={1}>
              Total Value
            </Text>
            <Text
              style={[
                styles.summaryValueBrand,
                { fontVariant: ['tabular-nums'] },
              ]}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.7}>
              {formatCurrency(summary.totalValue)}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.controlsWrap}>
        <View style={styles.searchBox}>
          <Icon name="search" size={17} color={COLORS.muted} />
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search tasks, comments, or employees..."
            placeholderTextColor={COLORS.placeholder}
            style={styles.searchInput}
          />
          {search ? (
            <Pressable onPress={() => setSearch('')} hitSlop={HIT_SLOP}>
              <Icon name="close" size={16} color={COLORS.muted} />
            </Pressable>
          ) : null}
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterScroll}
          contentContainerStyle={styles.filterContent}>
          {FILTERS.map(item => {
            const active = filter === item.key;
            return (
              <Pressable
                key={item.key}
                onPress={() => setFilter(item.key)}
                style={[styles.filterChip, active && styles.filterChipActive]}>
                <Text
                  style={[
                    styles.filterChipText,
                    active && styles.filterChipTextActive,
                  ]}>
                  {item.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Task Ledger</Text>
        <Text style={styles.sectionCount}>
          {pagination.total}{' '}
          {pagination.total === 1 ? 'record' : 'records'}
        </Text>
      </View>
    </>
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.canvas} />

      <View style={styles.topBar}>
        <View style={styles.brandLeft}>
          <View style={styles.miniLogo}>
            <Image
              source={require('../../assets/images/logo.png')}
              style={styles.miniLogoImg}
              resizeMode="cover"
            />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.greeting}>Task Management</Text>
            <Text style={styles.userName} numberOfLines={1}>
              {session?.user?.name || 'Supervisor'}
            </Text>
          </View>
        </View>

        {session?.user?.companyName ? (
          <View style={styles.branchPill}>
            <Icon name="building" size={12} color={COLORS.brand} />
            <Text style={styles.branchText} numberOfLines={1}>
              {session.user.companyName}
            </Text>
          </View>
        ) : null}
      </View>

      {loading && tasks.length === 0 ? (
        <View style={styles.listContent}>
          {renderHeader()}
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </View>
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={item => item.id}
          ListHeaderComponent={renderHeader}
          contentContainerStyle={{ paddingBottom: 24 + keyboardHeight }}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          showsVerticalScrollIndicator={false}
          onEndReached={loadMoreTasks}
          onEndReachedThreshold={0.4}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              tintColor={COLORS.brand}
              colors={[COLORS.brand]}
            />
          }
          renderItem={({ item, index }) => (
            <StaggerItem index={index} style={{ paddingHorizontal: 16 }}>
              <TaskCard
                task={item}
                onPress={() =>
                  navigation.navigate('TaskDetail', { taskId: item.id })
                }
                onEdit={() =>
                  navigation.navigate('TaskForm', { taskId: item.id })
                }
                onDelete={() => setPendingDelete(item)}
              />
            </StaggerItem>
          )}
          ListFooterComponent={
            loadingMore ? (
              <View style={{ paddingVertical: 16, alignItems: 'center' }}>
                <ActivityIndicator size="small" color={COLORS.brand} />
              </View>
            ) : null
          }
          ListEmptyComponent={
            !loading ? (
              <View style={{ paddingHorizontal: 16 }}>
                <View style={styles.emptyWrap}>
                  <View style={styles.emptyIconBox}>
                    <Icon name="clipboard" size={24} color={COLORS.brand} />
                  </View>
                  <Text style={styles.emptyTitle}>
                    {search || filter !== 'all'
                      ? 'No matching tasks'
                      : 'No tasks created yet'}
                  </Text>
                  <Text style={styles.emptyDesc}>
                    {search || filter !== 'all'
                      ? 'Try clearing your search or switching the active filter.'
                      : 'Create your first task with rate, quantity, comments, and employee allocation.'}
                  </Text>
                  {search || filter !== 'all' ? (
                    <PrimaryButton
                      title="Reset Filters"
                      variant="secondary"
                      compact
                      onPress={() => {
                        setSearch('');
                        setFilter('all');
                      }}
                    />
                  ) : (
                    <PrimaryButton
                      title="Create First Task"
                      icon="plus"
                      compact
                      onPress={() => navigation.navigate('TaskForm')}
                    />
                  )}
                </View>
              </View>
            ) : null
          }
        />
      )}

      <ConfirmDialog
        visible={!!pendingDelete}
        title="Delete task?"
        message={
          pendingDelete
            ? `Remove "${pendingDelete.title}" from the ledger? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete"
        destructive
        icon="trash"
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </SafeAreaView>
  );
}
