import axios from 'axios';
import httpService from './httpService';
import { ENDPOINTS } from '../constants/apiUrl';
import {
  AuthSession,
  Employee,
  PaginationMeta,
  TaskFormPayload,
  TaskItem,
  TaskQueryParams,
  TaskStatus,
  TaskSummary,
} from '../types';

interface LoginApiResponse {
  success: boolean;
  message?: string;
  data?: {
    token: string;
    token_type: string;
    user: {
      id: number;
      name: string;
      email: string;
      roles?: string[];
    };
    company?: { name?: string; code?: string } | null;
    branch?: { name?: string } | null;
  };
}

// Extract readable API error message
function extractErrorMessage(err: unknown, fallback: string): string {
  if (axios.isAxiosError(err)) {
    if (err.response?.data) {
      const data = err.response.data as {
        message?: string;
        errors?: Record<string, string[]>;
      };
      if (data.errors) {
        const firstKey = Object.keys(data.errors)[0];
        if (firstKey && data.errors[firstKey]?.[0]) {
          return data.errors[firstKey][0];
        }
      }
      if (data.message) {
        return data.message;
      }
    }
    if (!err.response) {
      return 'Unable to connect to the server. Please check your connection.';
    }
  }
  return err instanceof Error ? err.message : fallback;
}

// Map API user record to Employee
function mapEmployee(u: any): Employee {
  const firstRole =
    Array.isArray(u?.roles) && u.roles.length > 0
      ? typeof u.roles[0] === 'string'
        ? u.roles[0]
        : u.roles[0]?.name || 'Employee'
      : 'Employee';

  return {
    id: String(u.id),
    name: String(u.name || 'Employee'),
    email: String(u.email || ''),
    role: firstRole,
    department: u.branch?.name || u.company?.name || undefined,
    activeTasksCount: Number(u.active_tasks_count ?? 0),
  };
}

// Map API task record to TaskItem
function mapTask(raw: any): TaskItem {
  const employees: Employee[] = Array.isArray(raw?.employees)
    ? raw.employees.map(mapEmployee)
    : [];

  return {
    id: String(raw.id),
    title: String(raw.title || ''),
    rate: Number(raw.rate || 0),
    quantity: Number(raw.quantity || 1),
    comment: raw.comment ? String(raw.comment) : '',
    status: (raw.status || 'pending') as TaskStatus,
    employees,
    allocationMode:
      raw.allocation_mode === 'team' || employees.length > 1 ? 'team' : 'solo',
    createdAt: String(raw.created_at || new Date().toISOString()),
    updatedAt: String(raw.updated_at || new Date().toISOString()),
  };
}

// Login user
export async function loginRequest(
  email: string,
  password: string,
): Promise<AuthSession> {
  try {
    const res = await httpService.post<LoginApiResponse>(ENDPOINTS.login, {
      email: email.trim().toLowerCase(),
      password,
    });

    if (res.data?.success && res.data.data?.token && res.data.data.user) {
      const { token, user, company, branch } = res.data.data;
      return {
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          roles: Array.isArray(user.roles) ? user.roles : ['Supervisor'],
          companyName: company?.name || undefined,
          companyCode: company?.code || undefined,
          branchName: branch?.name || undefined,
        },
      };
    }

    throw new Error(res.data?.message || 'Invalid email or password.');
  } catch (err) {
    throw new Error(
      extractErrorMessage(err, 'Unable to sign in right now.'),
    );
  }
}

// Logout user
export async function logoutRequest(): Promise<void> {
  try {
    await httpService.post(ENDPOINTS.logout);
  } catch {
    // Allow local sign-out even if request fails
  }
}

// Fetch paginated tasks with filters and summary
export async function fetchTasksApi(
  query: TaskQueryParams = {},
): Promise<{
  tasks: TaskItem[];
  pagination: PaginationMeta;
  summary: TaskSummary;
}> {
  try {
    const params: Record<string, string | number> = {
      page: query.page ?? 1,
      per_page: query.perPage ?? 15,
    };
    if (query.search?.trim()) {
      params.search = query.search.trim();
    }
    if (query.status) {
      params.status = query.status;
    }
    if (query.allocationMode) {
      params.allocation_mode = query.allocationMode;
    }

    const res = await httpService.get(ENDPOINTS.tasks, { params });
    const list = Array.isArray(res.data?.data) ? res.data.data.map(mapTask) : [];
    const p = res.data?.pagination || {};
    const s = res.data?.summary || {};

    return {
      tasks: list,
      pagination: {
        currentPage: Number(p.current_page || 1),
        perPage: Number(p.per_page || params.per_page),
        total: Number(p.total ?? list.length),
        lastPage: Number(p.last_page || 1),
      },
      summary: {
        totalTasks: Number(s.total_tasks ?? list.length),
        activeTasks: Number(s.active_tasks ?? 0),
        completedTasks: Number(s.completed_tasks ?? 0),
        teamTasks: Number(s.team_tasks ?? 0),
        totalQuantity: Number(s.total_quantity ?? 0),
        totalValue: Number(s.total_value ?? 0),
      },
    };
  } catch (err) {
    throw new Error(extractErrorMessage(err, 'Failed to load tasks.'));
  }
}

// Fetch active employees for allocation
export async function fetchTaskLookupsApi(): Promise<Employee[]> {
  try {
    const res = await httpService.get(ENDPOINTS.taskLookups);
    const list = res.data?.data?.employees;
    return Array.isArray(list) ? list.map(mapEmployee) : [];
  } catch (err) {
    throw new Error(extractErrorMessage(err, 'Failed to load employees.'));
  }
}

// Create task
export async function createTaskApi(
  payload: TaskFormPayload,
): Promise<TaskItem> {
  try {
    const res = await httpService.post(ENDPOINTS.tasks, {
      title: payload.title.trim(),
      rate: payload.rate,
      quantity: payload.quantity,
      comment: payload.comment.trim() || null,
      status: payload.status,
      employee_ids: payload.employees.map(e => Number(e.id)),
    });
    return mapTask(res.data?.data);
  } catch (err) {
    throw new Error(extractErrorMessage(err, 'Failed to create task.'));
  }
}

// Update task
export async function updateTaskApi(
  id: string,
  payload: TaskFormPayload,
): Promise<TaskItem> {
  try {
    const res = await httpService.put(`${ENDPOINTS.tasks}/${id}`, {
      title: payload.title.trim(),
      rate: payload.rate,
      quantity: payload.quantity,
      comment: payload.comment.trim() || null,
      status: payload.status,
      employee_ids: payload.employees.map(e => Number(e.id)),
    });
    return mapTask(res.data?.data);
  } catch (err) {
    throw new Error(extractErrorMessage(err, 'Failed to update task.'));
  }
}

// Update task status
export async function updateTaskStatusApi(
  id: string,
  status: TaskStatus,
): Promise<TaskItem> {
  try {
    const res = await httpService.patch(`${ENDPOINTS.tasks}/${id}/status`, {
      status,
    });
    return mapTask(res.data?.data);
  } catch (err) {
    throw new Error(extractErrorMessage(err, 'Failed to update task status.'));
  }
}

// Delete task
export async function deleteTaskApi(id: string): Promise<void> {
  try {
    await httpService.delete(`${ENDPOINTS.tasks}/${id}`);
  } catch (err) {
    throw new Error(extractErrorMessage(err, 'Failed to delete task.'));
  }
}
