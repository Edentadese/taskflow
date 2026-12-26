
"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  MoreHorizontal,
  Pencil,
  Trash2,
} from "lucide-react";
import { Project } from "@/types";

type ProjectCardProps = Project & {
  onEdit: () => void;
  onDelete: () => void;
};

export default function ProjectCard({
  name,
  description,
  progress,
  color,
  completed,
  total,
  dueDate,
  members,
  onEdit,
  onDelete,
}: ProjectCardProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleDelete = () => {
    if (window.confirm(`Delete "${name}"? This action cannot be undone.`)) {
      onDelete();
    }
    setMenuOpen(false);
  };

  return (
    <div className="project-card">
      <div className="project-card-top">
        <div className="project-color" style={{ background: color }} />

        <div className="project-menu-wrapper">
          <button
            className="icon-button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Project options"
            aria-expanded={menuOpen}
          >
            <MoreHorizontal size={20} />
          </button>

          {menuOpen && (
            <div className="project-dropdown">
              <button onClick={() => {
                onEdit();
                setMenuOpen(false);
              }}>
                <Pencil size={15} /> Edit project
              </button>
              <button className="delete-action" onClick={handleDelete}>
                <Trash2 size={15} /> Delete project
              </button>
            </div>
          )}
        </div>
      </div>

      <h3>{name}</h3>
      <p className="project-description">{description}</p>

      <div className="progress-info">
        <span>Progress</span>
        <strong>{progress}%</strong>
      </div>

      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: `${progress}%`, background: color }}
        />
      </div>

      <div className="project-meta">
        <span>{completed}/{total} tasks completed</span>
        <span>Due {dueDate}</span>
      </div>

      <div className="project-card-bottom">
        <div className="avatar-group">
          {members.map((member, index) => (
            <div key={index} className={`member-avatar member-${index}`}>
              {member}
            </div>
          ))}
        </div>
        <button className="project-open" aria-label={`Open ${name}`}>
          <ArrowUpRight size={18} />
        </button>
      </div>
    </div>
  );
}
