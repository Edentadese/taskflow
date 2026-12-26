
import type { Metadata } from "next";
import "./globals.css";

import { ProjectProvider } from "@/context/project-context";
import { TaskProvider } from "@/context/task-context";
import { NotificationProvider } from "@/context/notification-context";
import ThemeInitializer from "@/components/theme-initializer";

export const metadata: Metadata = {
  title: "TaskFlow | Project Management",
  description: "Manage projects, tasks, and teamwork in one place.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ThemeInitializer />
        <NotificationProvider>
          <ProjectProvider>
            <TaskProvider>
              {children}
            </TaskProvider>
          </ProjectProvider>
        </NotificationProvider>
      </body>
    </html>
  );
}
