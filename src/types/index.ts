
export type Project = {
  id: string;
  name: string;
  description: string;
  progress: number;
  color: string;
  completed: number;
  total: number;
  dueDate: string;
  members: string[];
};

export type TaskStatus =
  | "To Do"
  | "In Progress"
  | "In Review"
  | "Completed";

export type TaskPriority = "High" | "Medium" | "Low";

export type Task = {
  id: string;
  title: string;
  projectId: string;
  dueDate: string;
  status: TaskStatus;
  priority: TaskPriority;
};

export type ProjectContextType = {
  projects: Project[];
  addProject: (project: Project) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;
};

export type TaskContextType = {
  tasks: Task[];
  addTask: (task: Task) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
};
