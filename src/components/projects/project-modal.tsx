
"use client";

import { FormEvent, useState } from "react";
import { X } from "lucide-react";
import { useProjects } from "@/context/project-context";
import { Project } from "@/types";

type ProjectModalProps = {
  onClose: () => void;
  project?: Project;
};

const colors = ["#7557E8", "#269D86", "#E9A23B", "#5286D9"];

export default function ProjectModal({
  onClose,
  project,
}: ProjectModalProps) {
  const { addProject, updateProject } = useProjects();

  const [name, setName] = useState(project?.name ?? "");
  const [description, setDescription] = useState(project?.description ?? "");
  const [dueDate, setDueDate] = useState("");
  const [color, setColor] = useState(project?.color ?? colors[0]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim()) return;

    const formattedDate = dueDate
      ? new Date(`${dueDate}T00:00:00`).toLocaleDateString("en-US", {
          month: "short",
          day: "2-digit",
        })
      : project?.dueDate ?? "";

    if (project) {
      updateProject(project.id, {
        name: name.trim(),
        description: description.trim(),
        dueDate: formattedDate,
        color,
      });
    } else {
      addProject({
        id: crypto.randomUUID(),
        name: name.trim(),
        description: description.trim(),
        progress: 0,
        color,
        completed: 0,
        total: 0,
        dueDate: formattedDate,
        members: ["ED"],
      });
    }

    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="project-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <h2>{project ? "Edit project" : "Create new project"}</h2>
            <p>
              {project
                ? "Update your project information."
                : "Set up a new project for your workspace."}
            </p>
          </div>

          <button
            type="button"
            className="icon-button"
            onClick={onClose}
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="project-name">Project name</label>
            <input
              id="project-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Website Redesign"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="project-description">Description</label>
            <textarea
              id="project-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What is this project about?"
              rows={3}
            />
          </div>

          <div className="form-group">
            <label htmlFor="project-due-date">
              Due date {project && "(optional)"}
            </label>
            <input
              id="project-due-date"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              required={!project}
            />
          </div>

          <div className="form-group">
            <label>Project color</label>
            <div className="color-options">
              {colors.map((item) => (
                <button
                  type="button"
                  key={item}
                  className={`color-option ${color === item ? "selected" : ""}`}
                  style={{ backgroundColor: item }}
                  onClick={() => setColor(item)}
                  aria-label={`Choose ${item}`}
                  aria-pressed={color === item}
                />
              ))}
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="cancel-button" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="primary-button">
              {project ? "Save changes" : "Create project"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
