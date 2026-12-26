
import { Project } from "@/types";

export const initialProjects: Project[] = [
  {
    id: "1",
    name: "Website Redesign",
    description: "Redesigning the company website.",
    progress: 75,
    color: "#7557E8",
    completed: 15,
    total: 20,
    dueDate: "Jan 05",
    members: ["ED", "MK", "AB"],
  },
  {
    id: "2",
    name: "Mobile Application",
    description: "Building a modern mobile experience.",
    progress: 48,
    color: "#269D86",
    completed: 12,
    total: 25,
    dueDate: "Jan 12",
    members: ["ED", "JD", "MK"],
  },
  {
    id: "3",
    name: "Dashboard UI",
    description: "Creating an analytics dashboard.",
    progress: 90,
    color: "#E9A23B",
    completed: 18,
    total: 20,
    dueDate: "Dec 30",
    members: ["AB", "ED"],
  },
];
