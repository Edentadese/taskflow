
"use client";

import { useState, FormEvent } from "react";
import { X } from "lucide-react";
import { useTasks } from "@/context/task-context";
import { useProjects } from "@/context/project-context";
import { Task, TaskStatus, TaskPriority } from "@/types";

type TaskModalProps = {
  onClose: () => void;
  task?: Task;
};

export default function TaskModal({ onClose, task }: TaskModalProps) {
  const { addTask, updateTask } = useTasks();
  const { projects } = useProjects();

  const [title, setTitle] = useState(task?.title || "");
  const [projectId, setProjectId] = useState(
    task?.projectId || projects[0]?.id || ""
  );
  const [dueDate, setDueDate] = useState(task?.dueDate || "");
  const [status, setStatus] = useState<TaskStatus>(
    task?.status || "To Do"
  );
  const [priority, setPriority] = useState<TaskPriority>(
    task?.priority || "Medium"
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!title.trim() || !projectId) return;

    if (task) {
      updateTask(task.id, {
        title: title.trim(),
        projectId,
        dueDate,
        status,
        priority,
      });
    } else {
      addTask({
        id: crypto.randomUUID(),
        title: title.trim(),
        projectId,
        dueDate,
        status,
        priority,
      });
    }

    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="project-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <h2>{task ? "Edit task" : "Create new task"}</h2>
            <p>
              {task
                ? "Update your task details."
                : "Add a task to one of your projects."}
            </p>
          </div>

          <button
            type="button"
            className="modal-close"
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="task-title">Task title</label>
            <input
              id="task-title"
              type="text"
              placeholder="e.g. Design homepage"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="task-project">Project</label>
            <select
              id="task-project"
              value={projectId}
              onChange={(event) => setProjectId(event.target.value)}
              required
            >
              {projects.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="task-due-date">Due date</label>
            <input
              id="task-due-date"
              type="date"
              value={dueDate}
              onChange={(event) => setDueDate(event.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="task-status">Status</label>
            <select
              id="task-status"
              value={status}
              onChange={(event) =>
                setStatus(event.target.value as TaskStatus)
              }
            >
              <option value="To Do">To Do</option>
              <option value="In Progress">In Progress</option>
              <option value="In Review">In Review</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="task-priority">Priority</label>
            <select
              id="task-priority"
              value={priority}
              onChange={(event) =>
                setPriority(event.target.value as TaskPriority)
              }
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="primary-button"
              disabled={projects.length === 0}
            >
              {task ? "Save changes" : "Create task"}
            </button>
          </div>

          {projects.length === 0 && (
            <p className="form-hint">
              Create a project before adding a task.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
