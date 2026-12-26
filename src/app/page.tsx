
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  FolderKanban,
  CheckSquare,
  Clock3,
  Users,
  ArrowRight,
  Plus,
  CalendarDays,
} from "lucide-react";

import Sidebar from "@/components/layout/sidebar";
import Topbar from "@/components/layout/topbar";
import StatCard from "@/components/dashboard/stat-card";
import ProjectCard from "@/components/dashboard/project-card";
import TaskList from "@/components/dashboard/task-list";
import ProjectModal from "@/components/projects/project-modal";
import TaskModal from "@/components/tasks/task-modal";

import { useProjects } from "@/context/project-context";
import { useTasks } from "@/context/task-context";
import { Project } from "@/types";

export default function DashboardPage() {
  const router = useRouter();

  const { projects, deleteProject } = useProjects();
  const { tasks } = useTasks();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | undefined>();

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status !== "Completed"
  ).length;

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
              <span className="welcome-date">
                FRIDAY, DECEMBER 26, 2026
              </span>

              <h1>
                Good morning, Eden <span>✦</span>
              </h1>

              <p>
                Here's what's happening with your projects today.
              </p>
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
            <StatCard
              title="Total Projects"
              value={String(projects.length)}
              change="+2.5%"
              positive={true}
              icon={FolderKanban}
              description="vs. last month"
            />

            <StatCard
              title="Completed Tasks"
              value={String(completedTasks)}
              change="+12.8%"
              positive={true}
              icon={CheckSquare}
              description="completed tasks"
            />

            <StatCard
              title="Pending Tasks"
              value={String(pendingTasks)}
              change="-4.2%"
              positive={true}
              icon={Clock3}
              description="tasks remaining"
            />

            <StatCard
              title="Team Members"
              value="08"
              change="+1"
              positive={true}
              icon={Users}
              description="new this month"
            />
          </section>

          <section className="section-block">
            <div className="section-heading">
              <div>
                <h2>Active Projects</h2>
                <p>Keep track of your ongoing work.</p>
              </div>

              <button
                className="text-button"
                onClick={() => router.push("/projects")}
              >
                View all <ArrowRight size={16} />
              </button>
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
                    onDelete={() => deleteProject(project.id)}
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

          <section className="section-block tasks-section">
            <div className="section-heading">
              <div>
                <h2>Recent Tasks</h2>
                <p>Stay on top of your team's activities.</p>
              </div>

              <button
                className="primary-button"
                onClick={() => setIsTaskModalOpen(true)}
              >
                <Plus size={17} />
                Add task
              </button>
            </div>

            <TaskList />
          </section>

          <section className="bottom-banner">
            <div className="banner-icon">
              <CalendarDays size={22} />
            </div>

            <div>
              <strong>Plan your week ahead</strong>
              <p>Organize your upcoming tasks and deadlines.</p>
            </div>

            <button
              className="banner-button"
              onClick={() => router.push("/calendar")}
            >
              Open calendar <ArrowRight size={16} />
            </button>
          </section>
        </div>
      </main>

      {(isModalOpen || editingProject) && (
        <ProjectModal
          project={editingProject}
          onClose={closeModal}
        />
      )}

      {isTaskModalOpen && (
        <TaskModal
          onClose={() => setIsTaskModalOpen(false)}
        />
      )}
    </div>
  );
}
