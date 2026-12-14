export type TaskStatus = 'pending' | 'in_progress' | 'completed';

export type AllocationMode = 'solo' | 'team';

export interface Employee {
  id: string;
  name: string;
  email: string;
  role: string;
  department?: string;
  activeTasksCount?: number;
}

export interface TaskItem {
  id: string;
  title: string;
  rate: number;
  quantity: number;
  comment: string;
  status: TaskStatus;
  employees: Employee[];
  allocationMode: AllocationMode;
  createdAt: string;
  updatedAt: string;
}

export interface TaskFormPayload {
  title: string;
  rate: number;
  quantity: number;
  comment: string;
  status: TaskStatus;
  employees: Employee[];
}

export interface TaskSummary {
  totalTasks: number;
  activeTasks: number;
  completedTasks: number;
  teamTasks: number;
  totalQuantity: number;
  totalValue: number;
}

export interface PaginationMeta {
  currentPage: number;
  perPage: number;
  total: number;
  lastPage: number;
}

export interface TaskQueryParams {
  page?: number;
  perPage?: number;
  search?: string;
  status?: TaskStatus;
  allocationMode?: AllocationMode;
}

export interface AuthUser {
  id: number | string;
  name: string;
  email: string;
  roles: string[];
  companyName?: string;
  companyCode?: string;
  branchName?: string;
}

export interface AuthSession {
  token: string;
  user: AuthUser;
}

export type RootStackParamList = {
  Splash: undefined;
  Login: undefined;
  MainTabs: undefined;
  TaskForm: { taskId?: string } | undefined;
  TaskDetail: { taskId: string };
};

export type MainTabParamList = {
  HomeTab: undefined;
  ProfileTab: undefined;
};
