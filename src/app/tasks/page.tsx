
"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Clock3,
  ListTodo,
  ArrowLeft,
  Plus,
} from "lucide-react";
import Link from "next/link";

import Sidebar from "@/components/layout/sidebar";
import Topbar from "@/components/layout/topbar";
import TaskList from "@/components/dashboard/task-list";
import TaskModal from "@/components/tasks/task-modal";
import { useTasks } from "@/context/task-context";

export default function TasksPage() {
  const { tasks } = useTasks();
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);

  const completed = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const inProgress = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const pending = tasks.filter(
    (task) => task.status === "To Do"
  ).length;

  return (
    <div className="app-shell">
      <Sidebar />

      <main className="main-content">
        <Topbar />

        <div className="dashboard-content">
          <section className="welcome-section">
            <div>
              <Link href="/" className="back-link">
                <ArrowLeft size={15} />
                Back to overview
              </Link>

              <h1>My Tasks</h1>
              <p>Manage and track all your tasks in one place.</p>
            </div>

            <button
              className="primary-button"
              onClick={() => setIsTaskModalOpen(true)}
            >
              <Plus size={18} />
              Add task
            </button>
          </section>

          <section className="stats-grid">
            <div className="stat-card">
              <div className="stat-card-top">
                <span>Total Tasks</span>
                <ListTodo size={20} />
              </div>
              <h2>{tasks.length}</h2>
              <p>All your tasks</p>
            </div>

            <div className="stat-card">
              <div className="stat-card-top">
                <span>In Progress</span>
                <Clock3 size={20} />
              </div>
              <h2>{inProgress}</h2>
              <p>Currently working on</p>
            </div>

            <div className="stat-card">
              <div className="stat-card-top">
                <span>Completed</span>
                <CheckCircle2 size={20} />
              </div>
              <h2>{completed}</h2>
              <p>Successfully completed</p>
            </div>

            <div className="stat-card">
              <div className="stat-card-top">
                <span>To Do</span>
                <Clock3 size={20} />
              </div>
              <h2>{pending}</h2>
              <p>Waiting to be started</p>
            </div>
          </section>

          <section className="section-block tasks-section">
            <div className="section-heading">
              <div>
                <h2>All Tasks</h2>
                <p>Filter, update, edit, and manage your work.</p>
              </div>
            </div>

            <TaskList />
          </section>
        </div>
      </main>

      {isTaskModalOpen && (
        <TaskModal
          onClose={() => setIsTaskModalOpen(false)}
        />
      )}
    </div>
  );
}
