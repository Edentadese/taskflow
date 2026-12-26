
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

import { Task, TaskStatus } from "@/types";
import { useNotifications } from "@/context/notification-context";

const STORAGE_KEY = "taskflow-tasks";

type TaskContextType = {
  tasks: Task[];
  addTask: (task: Task) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  updateTaskStatus: (id: string, status: TaskStatus) => void;
};

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export function TaskProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const { addNotification } = useNotifications();

  useEffect(() => {
    try {
      const savedTasks = localStorage.getItem(STORAGE_KEY);

      if (savedTasks) {
        const parsedTasks: Task[] = JSON.parse(savedTasks);

        setTasks(
          parsedTasks.map((task) => ({
            ...task,
            priority: task.priority || "Medium",
          }))
        );
      }
    } catch {
      console.error("Unable to load saved tasks.");
    }

    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;

    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks, hydrated]);

  const addTask = (task: Task) => {
    setTasks((previous) => [...previous, task]);

    addNotification({
      title: "New task created",
      message: `"${task.title}" was added to your tasks.`,
      type: "task",
      priority: task.priority,
    });
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    const existingTask = tasks.find((task) => task.id === id);

    setTasks((previous) =>
      previous.map((task) =>
        task.id === id
          ? {
              ...task,
              ...updates,
              priority: updates.priority || task.priority || "Medium",
            }
          : task
      )
    );

    if (existingTask) {
      addNotification({
        title: "Task updated",
        message: `"${updates.title || existingTask.title}" was updated.`,
        type: "task",
        priority: updates.priority || existingTask.priority || "Medium",
      });
    }
  };

  const deleteTask = (id: string) => {
    const existingTask = tasks.find((task) => task.id === id);

    setTasks((previous) =>
      previous.filter((task) => task.id !== id)
    );

    if (existingTask) {
      addNotification({
        title: "Task deleted",
        message: `"${existingTask.title}" was removed.`,
        type: "task",
        priority: existingTask.priority || "Medium",
      });
    }
  };

  const updateTaskStatus = (id: string, status: TaskStatus) => {
    const existingTask = tasks.find((task) => task.id === id);

    setTasks((previous) =>
      previous.map((task) =>
        task.id === id ? { ...task, status } : task
      )
    );

    if (existingTask && existingTask.status !== status) {
      addNotification({
        title: "Task status changed",
        message: `"${existingTask.title}" is now ${status}.`,
        type: "task",
        priority: existingTask.priority || "Medium",
      });
    }
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        updateTask,
        deleteTask,
        updateTaskStatus,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TaskContext);

  if (!context) {
    throw new Error("useTasks must be used within a TaskProvider");
  }

  return context;
}
