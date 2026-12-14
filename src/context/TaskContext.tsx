import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  createTaskApi,
  deleteTaskApi,
  fetchTaskLookupsApi,
  fetchTasksApi,
  updateTaskApi,
  updateTaskStatusApi,
} from '../services/api';
import {
  Employee,
  PaginationMeta,
  TaskFormPayload,
  TaskItem,
  TaskQueryParams,
  TaskStatus,
  TaskSummary,
} from '../types';
import { useAuth } from './AuthContext';

const EMPTY_SUMMARY: TaskSummary = {
  totalTasks: 0,
  activeTasks: 0,
  completedTasks: 0,
  teamTasks: 0,
  totalQuantity: 0,
  totalValue: 0,
};

const EMPTY_PAGINATION: PaginationMeta = {
  currentPage: 1,
  perPage: 15,
  total: 0,
  lastPage: 1,
};

interface TaskContextValue {
  tasks: TaskItem[];
  employees: Employee[];
  summary: TaskSummary;
  pagination: PaginationMeta;
  loading: boolean;
  refreshing: boolean;
  loadingMore: boolean;
  employeesLoading: boolean;
  hasMore: boolean;
  fetchTasks: (params?: TaskQueryParams, isRefresh?: boolean) => Promise<void>;
  loadMoreTasks: () => Promise<void>;
  ensureEmployees: (force?: boolean) => Promise<void>;
  getTaskById: (id: string) => TaskItem | undefined;
  createTask: (payload: TaskFormPayload) => Promise<TaskItem>;
  updateTask: (id: string, payload: TaskFormPayload) => Promise<TaskItem>;
  updateTaskStatus: (id: string, status: TaskStatus) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
}

const TaskContext = createContext<TaskContextValue | undefined>(undefined);

export function TaskProvider({ children }: { children: React.ReactNode }) {
  const { session } = useAuth();
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [summary, setSummary] = useState<TaskSummary>(EMPTY_SUMMARY);
  const [pagination, setPagination] =
    useState<PaginationMeta>(EMPTY_PAGINATION);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [employeesLoading, setEmployeesLoading] = useState(false);

  const activeQueryRef = useRef<TaskQueryParams>({ perPage: 15 });
  const employeesLoadedRef = useRef(false);
  const employeesStaleRef = useRef(true);
  const loadingMoreRef = useRef(false);

  // Reset state on logout
  useEffect(() => {
    if (!session) {
      setTasks([]);
      setEmployees([]);
      setSummary(EMPTY_SUMMARY);
      setPagination(EMPTY_PAGINATION);
      employeesLoadedRef.current = false;
      employeesStaleRef.current = true;
    }
  }, [session]);

  // Fetch page 1 with current filters
  const fetchTasks = useCallback(
    async (params: TaskQueryParams = {}, isRefresh = false) => {
      if (!session) {
        return;
      }
      const nextQuery: TaskQueryParams = {
        ...params,
        page: 1,
        perPage: params.perPage ?? 15,
      };
      activeQueryRef.current = nextQuery;

      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      try {
        const res = await fetchTasksApi(nextQuery);
        setTasks(res.tasks);
        setPagination(res.pagination);
        setSummary(res.summary);
      } catch {
        // Keep current list if network fails
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [session],
  );

  // Append next page on scroll
  const loadMoreTasks = useCallback(async () => {
    if (
      !session ||
      loadingMoreRef.current ||
      loading ||
      pagination.currentPage >= pagination.lastPage
    ) {
      return;
    }

    loadingMoreRef.current = true;
    setLoadingMore(true);
    try {
      const nextPage = pagination.currentPage + 1;
      const res = await fetchTasksApi({
        ...activeQueryRef.current,
        page: nextPage,
      });
      setTasks(prev => {
        const seen = new Set(prev.map(t => t.id));
        const fresh = res.tasks.filter(t => !seen.has(t.id));
        return [...prev, ...fresh];
      });
      setPagination(res.pagination);
      setSummary(res.summary);
    } catch {
      // Ignore pagination failure
    } finally {
      loadingMoreRef.current = false;
      setLoadingMore(false);
    }
  }, [session, loading, pagination.currentPage, pagination.lastPage]);

  // Lazy-load employees only when needed
  const ensureEmployees = useCallback(
    async (force = false) => {
      if (!session) {
        return;
      }
      if (!force && employeesLoadedRef.current && !employeesStaleRef.current) {
        return;
      }
      setEmployeesLoading(true);
      try {
        const list = await fetchTaskLookupsApi();
        setEmployees(list);
        employeesLoadedRef.current = true;
        employeesStaleRef.current = false;
      } catch {
        // Keep existing cached employees
      } finally {
        setEmployeesLoading(false);
      }
    },
    [session],
  );

  const getTaskById = useCallback(
    (id: string) => tasks.find(t => t.id === id),
    [tasks],
  );

  const refreshSummarySilently = useCallback(async () => {
    try {
      const res = await fetchTasksApi({ ...activeQueryRef.current, page: 1 });
      setTasks(res.tasks);
      setPagination(res.pagination);
      setSummary(res.summary);
    } catch {
      // Ignore silent sync error
    }
  }, []);

  const createTask = useCallback(
    async (payload: TaskFormPayload): Promise<TaskItem> => {
      const created = await createTaskApi(payload);
      employeesStaleRef.current = true;
      setTasks(prev => [created, ...prev]);
      refreshSummarySilently();
      return created;
    },
    [refreshSummarySilently],
  );

  const updateTask = useCallback(
    async (id: string, payload: TaskFormPayload): Promise<TaskItem> => {
      const updated = await updateTaskApi(id, payload);
      employeesStaleRef.current = true;
      setTasks(prev => prev.map(t => (t.id === id ? updated : t)));
      refreshSummarySilently();
      return updated;
    },
    [refreshSummarySilently],
  );

  const updateTaskStatus = useCallback(
    async (id: string, status: TaskStatus): Promise<void> => {
      const updated = await updateTaskStatusApi(id, status);
      employeesStaleRef.current = true;
      setTasks(prev => prev.map(t => (t.id === id ? updated : t)));
      refreshSummarySilently();
    },
    [refreshSummarySilently],
  );

  const deleteTask = useCallback(
    async (id: string): Promise<void> => {
      await deleteTaskApi(id);
      employeesStaleRef.current = true;
      setTasks(prev => prev.filter(t => t.id !== id));
      refreshSummarySilently();
    },
    [refreshSummarySilently],
  );

  const hasMore = pagination.currentPage < pagination.lastPage;

  return (
    <TaskContext.Provider
      value={{
        tasks,
        employees,
        summary,
        pagination,
        loading,
        refreshing,
        loadingMore,
        employeesLoading,
        hasMore,
        fetchTasks,
        loadMoreTasks,
        ensureEmployees,
        getTaskById,
        createTask,
        updateTask,
        updateTaskStatus,
        deleteTask,
      }}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const ctx = useContext(TaskContext);
  if (!ctx) {
    throw new Error('useTasks must be used within TaskProvider');
  }
  return ctx;
}
