
"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

import { Project, ProjectContextType } from "@/types";
import { initialProjects } from "@/data/initial-projects";
import { useNotifications } from "@/context/notification-context";

const STORAGE_KEY = "taskflow-projects";

const ProjectContext = createContext<ProjectContextType | undefined>(
  undefined
);

export function ProjectProvider({ children }: { children: ReactNode }) {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [hydrated, setHydrated] = useState(false);
  const { addNotification } = useNotifications();

  useEffect(() => {
    try {
      const savedProjects = localStorage.getItem(STORAGE_KEY);

      if (savedProjects) {
        setProjects(JSON.parse(savedProjects));
      }
    } catch {
      console.error("Unable to load saved projects.");
    }

    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;

    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  }, [projects, hydrated]);

  const addProject = (project: Project) => {
    setProjects((prev) => [...prev, project]);

    addNotification({
      title: "New project created",
      message: `"${project.name}" was added to your workspace.`,
      type: "project",
    });
  };

  const updateProject = (id: string, updates: Partial<Project>) => {
    const existingProject = projects.find(
      (project) => project.id === id
    );

    setProjects((prev) =>
      prev.map((project) =>
        project.id === id ? { ...project, ...updates } : project
      )
    );

    if (existingProject) {
      addNotification({
        title: "Project updated",
        message: `"${updates.name || existingProject.name}" was updated.`,
        type: "project",
      });
    }
  };

  const deleteProject = (id: string) => {
    const existingProject = projects.find(
      (project) => project.id === id
    );

    setProjects((prev) =>
      prev.filter((project) => project.id !== id)
    );

    if (existingProject) {
      addNotification({
        title: "Project deleted",
        message: `"${existingProject.name}" was removed.`,
        type: "project",
      });
    }
  };

  return (
    <ProjectContext.Provider
      value={{ projects, addProject, updateProject, deleteProject }}
    >
      {children}
    </ProjectContext.Provider>
  );
}

export function useProjects() {
  const context = useContext(ProjectContext);

  if (!context) {
    throw new Error("useProjects must be used within ProjectProvider");
  }

  return context;
}
