
"use client";

import { useState } from "react";
import { FolderKanban, Plus, CheckCircle2, Clock3 } from "lucide-react";

import Sidebar from "@/components/layout/sidebar";
import Topbar from "@/components/layout/topbar";
import ProjectCard from "@/components/dashboard/project-card";
import ProjectModal from "@/components/projects/project-modal";

import { useProjects } from "@/context/project-context";
import { useTasks } from "@/context/task-context";
import { Project } from "@/types";

export default function ProjectsPage() {
  const { projects, deleteProject } = useProjects();
  const { tasks } = useTasks();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | undefined>();

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const activeProjects = projects.filter((project) => {
    const projectTasks = tasks.filter(
      (task) => task.projectId === project.id
    );

    return projectTasks.some((task) => task.status !== "Completed");
  }).length;

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingProject(undefined);
  };

  return (
    <div className="app-shell">
      <Sidebar />

      <main className="main-content">
        <Topbar />

        <div className="dashboard-content">
          <section className="welcome-section">
            <div>
              <h1>Projects</h1>
              <p>Organize, manage, and track all your projects.</p>
            </div>

            <button
              className="primary-button"
              onClick={() => setIsModalOpen(true)}
            >
              <Plus size={18} />
              New project
            </button>
          </section>

          <section className="stats-grid">
            <div className="stat-card">
              <div className="stat-card-top">
                <span>Total Projects</span>
                <FolderKanban size={20} />
              </div>
              <h2>{projects.length}</h2>
              <p>All your projects</p>
            </div>

            <div className="stat-card">
              <div className="stat-card-top">
                <span>Active Projects</span>
                <Clock3 size={20} />
              </div>
              <h2>{activeProjects}</h2>
              <p>Projects with unfinished tasks</p>
            </div>

            <div className="stat-card">
              <div className="stat-card-top">
                <span>Completed Tasks</span>
                <CheckCircle2 size={20} />
              </div>
              <h2>{completedTasks}</h2>
              <p>Tasks successfully completed</p>
            </div>
          </section>

          <section className="section-block">
            <div className="section-heading">
              <div>
                <h2>All Projects</h2>
                <p>View and manage your project progress.</p>
              </div>
            </div>

            <div className="projects-grid">
              {projects.map((project) => {
                const projectTasks = tasks.filter(
                  (task) => task.projectId === project.id
                );

                const completed = projectTasks.filter(
                  (task) => task.status === "Completed"
                ).length;

                const total = projectTasks.length;

                const progress =
                  total === 0
                    ? 0
                    : Math.round((completed / total) * 100);

                return (
                  <ProjectCard
                    key={project.id}
                    {...project}
                    completed={completed}
                    total={total}
                    progress={progress}
                    onEdit={() => setEditingProject(project)}
                    onDelete={() => {
                      if (
                        window.confirm(
                          `Delete "${project.name}"?`
                        )
                      ) {
                        deleteProject(project.id);
                      }
                    }}
                  />
                );
              })}

              {projects.length === 0 && (
                <div className="empty-projects">
                  <FolderKanban size={32} />
                  <h3>No projects yet</h3>
                  <p>Create your first project to get started.</p>

                  <button
                    className="primary-button"
                    onClick={() => setIsModalOpen(true)}
                  >
                    <Plus size={17} />
                    Create project
                  </button>
                </div>
              )}
            </div>
          </section>
        </div>
      </main>

      {(isModalOpen || editingProject) && (
        <ProjectModal
          project={editingProject}
          onClose={closeModal}
        />
      )}
    </div>
  );
}
