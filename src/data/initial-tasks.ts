
import { Task } from "@/types";

export const initialTasks: Task[] = [
  {
    id: "task-1",
    title: "Finalize homepage design",
    projectId: "1",
    dueDate: "2026-12-28",
    status: "In Progress",
    priority: "High",
  },
  {
    id: "task-2",
    title: "Review mobile responsive layout",
    projectId: "1",
    dueDate: "2026-12-29",
    status: "To Do",
    priority: "Medium",
  },
  {
    id: "task-3",
    title: "Complete authentication flow",
    projectId: "2",
    dueDate: "2026-12-30",
    status: "In Review",
    priority: "High",
  },
  {
    id: "task-4",
    title: "Prepare dashboard components",
    projectId: "3",
    dueDate: "2026-12-31",
    status: "Completed",
    priority: "Low",
  },
];
