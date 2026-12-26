
"use client";

import { useState } from "react";
import {
  CalendarDays,
  Pencil,
  Trash2,
} from "lucide-react";

import { useTasks } from "@/context/task-context";
import { useProjects } from "@/context/project-context";
import { Task, TaskStatus, TaskPriority } from "@/types";
import TaskModal from "@/components/tasks/task-modal";

type FilterType = "All" | TaskStatus;
type PriorityFilter = "All" | TaskPriority;

export default function TaskList() {
  const { tasks, updateTaskStatus, deleteTask } = useTasks();
  const { projects } = useProjects();

  const [editingTask, setEditingTask] = useState<Task | undefined>();
  const [activeFilter, setActiveFilter] = useState<FilterType>("All");
  const [activePriority, setActivePriority] =
    useState<PriorityFilter>("All");

  const filters: FilterType[] = [
    "All",
    "To Do",
    "In Progress",
    "In Review",
    "Completed",
  ];

  const priorityFilters: PriorityFilter[] = [
    "All",
    "High",
    "Medium",
    "Low",
  ];

  const getPriorityStyle = (priority?: string) => {
    switch (priority || "Medium") {
      case "High":
        return {
          backgroundColor: "#fee2e2",
          color: "#dc2626",
        };
      case "Low":
        return {
          backgroundColor: "#dcfce7",
          color: "#16a34a",
        };
      default:
        return {
          backgroundColor: "#ffedd5",
          color: "#ea580c",
        };
    }
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesStatus =
      activeFilter === "All" || task.status === activeFilter;

    const matchesPriority =
      activePriority === "All" ||
      (task.priority || "Medium") === activePriority;

    return matchesStatus && matchesPriority;
  });

  return (
    <>
      <div className="task-filters">
        {filters.map((filter) => (
          <button
            key={filter}
            className={`task-filter ${
              activeFilter === filter ? "active" : ""
            }`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
            <span>
              {filter === "All"
                ? tasks.length
                : tasks.filter((task) => task.status === filter).length}
            </span>
          </button>
        ))}
      </div>

      <div className="task-filters">
        {priorityFilters.map((filter) => (
          <button
            key={filter}
            className={`task-filter ${
              activePriority === filter ? "active" : ""
            }`}
            onClick={() => setActivePriority(filter)}
          >
            {filter === "All" ? "All Priorities" : filter}
            <span>
              {filter === "All"
                ? tasks.length
                : tasks.filter(
                    (task) =>
                      (task.priority || "Medium") === filter
                  ).length}
            </span>
          </button>
        ))}
      </div>

      {filteredTasks.length === 0 ? (
        <div className="empty-tasks">
          <CalendarDays size={28} />
          <h3>
            {tasks.length === 0
              ? "No tasks yet"
              : "No tasks found"}
          </h3>
          <p>
            {tasks.length === 0
              ? "Create your first task to get started."
              : "Try changing your status or priority filters."}
          </p>
        </div>
      ) : (
        <div className="task-list">
          {filteredTasks.map((task) => (
            <div className="task-row" key={task.id}>
              <div className="task-main">
                <div className="task-title">
                  <span
                    className={`task-status-dot ${task.status
                      .toLowerCase()
                      .replace(" ", "-")}`}
                  />

                  <strong>{task.title}</strong>

                  <span
                    style={{
                      ...getPriorityStyle(task.priority),
                      padding: "4px 9px",
                      borderRadius: "20px",
                      fontSize: "11px",
                      fontWeight: 600,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {task.priority || "Medium"}
                  </span>
                </div>

                <div className="task-meta">
                  <span>
                    {projects.find(
                      (project) => project.id === task.projectId
                    )?.name || "Unknown project"}
                  </span>

                  <span>
                    <CalendarDays size={13} />
                    {task.dueDate || "No deadline"}
                  </span>
                </div>
              </div>

              <select
                className="task-status-select"
                value={task.status}
                onChange={(event) =>
                  updateTaskStatus(
                    task.id,
                    event.target.value as TaskStatus
                  )
                }
              >
                <option value="To Do">To Do</option>
                <option value="In Progress">In Progress</option>
                <option value="In Review">In Review</option>
                <option value="Completed">Completed</option>
              </select>

              <div className="task-actions">
                <button
                  className="task-action-button"
                  onClick={() => setEditingTask(task)}
                  aria-label={`Edit ${task.title}`}
                >
                  <Pencil size={16} />
                </button>

                <button
                  className="task-action-button delete"
                  onClick={() => {
                    if (window.confirm(`Delete "${task.title}"?`)) {
                      deleteTask(task.id);
                    }
                  }}
                  aria-label={`Delete ${task.title}`}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {editingTask && (
        <TaskModal
          task={editingTask}
          onClose={() => setEditingTask(undefined)}
        />
      )}
    </>
  );
}
