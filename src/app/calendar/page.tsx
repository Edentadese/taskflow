
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Plus,
} from "lucide-react";

import Sidebar from "@/components/layout/sidebar";
import Topbar from "@/components/layout/topbar";
import TaskModal from "@/components/tasks/task-modal";
import { useTasks } from "@/context/task-context";
import { useProjects } from "@/context/project-context";

export default function CalendarPage() {
  const { tasks } = useTasks();
  const { projects } = useProjects();

  const [currentDate, setCurrentDate] = useState<Date | null>(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [todayString, setTodayString] = useState("");
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);

  useEffect(() => {
    const today = new Date();

    setCurrentDate(today);
    setSelectedDate(formatDate(today));
    setTodayString(formatDate(today));
  }, []);

  function formatDate(date: Date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  }

  const year = currentDate?.getFullYear() ?? 2000;
  const month = currentDate?.getMonth() ?? 0;

  const monthName = currentDate
    ? currentDate.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      })
    : "";

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();

  const calendarDays = useMemo(() => {
    if (!currentDate) return [];

    return [
      ...Array(firstDay).fill(null),
      ...Array.from(
        { length: daysInMonth },
        (_, index) => index + 1
      ),
    ];
  }, [currentDate, firstDay, daysInMonth]);

  const selectedTasks = tasks.filter(
    (task) => task.dueDate === selectedDate
  );

  const getDateString = (day: number) => {
    return formatDate(new Date(year, month, day));
  };

  const changeMonth = (direction: number) => {
    if (!currentDate) return;

    setCurrentDate(
      new Date(year, month + direction, 1)
    );
  };

  return (
    <div className="app-shell">
      <Sidebar />

      <main className="main-content">
        <Topbar />

        <div className="dashboard-content">
          <section className="welcome-section">
            <div>
              <h1>Calendar</h1>
              <p>
                Keep track of your tasks and upcoming deadlines.
              </p>
            </div>

            <button
              className="primary-button"
              onClick={() => setIsTaskModalOpen(true)}
            >
              <Plus size={18} />
              Add task
            </button>
          </section>

          <div className="calendar-layout">
            <section className="calendar-panel">
              <div className="calendar-header">
                <div>
                  <h2>{monthName || "Loading calendar..."}</h2>
                  <p>Select a date to view its tasks.</p>
                </div>

                <div className="calendar-navigation">
                  <button
                    onClick={() => changeMonth(-1)}
                    disabled={!currentDate}
                    aria-label="Previous month"
                  >
                    <ChevronLeft size={19} />
                  </button>

                  <button
                    onClick={() => {
                      if (!todayString) return;

                      const today = new Date(
                        `${todayString}T12:00:00`
                      );

                      setCurrentDate(today);
                      setSelectedDate(todayString);
                    }}
                    disabled={!currentDate}
                  >
                    Today
                  </button>

                  <button
                    onClick={() => changeMonth(1)}
                    disabled={!currentDate}
                    aria-label="Next month"
                  >
                    <ChevronRight size={19} />
                  </button>
                </div>
              </div>

              <div className="calendar-grid">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                  (day) => (
                    <div className="calendar-weekday" key={day}>
                      {day}
                    </div>
                  )
                )}

                {calendarDays.map((day, index) => {
                  if (!day) {
                    return (
                      <div
                        className="calendar-day empty"
                        key={`empty-${index}`}
                      />
                    );
                  }

                  const dateString = getDateString(day);

                  const dayTasks = tasks.filter(
                    (task) => task.dueDate === dateString
                  );

                  const isSelected = selectedDate === dateString;
                  const isToday = todayString === dateString;

                  return (
                    <button
                      key={dateString}
                      className={`calendar-day ${
                        isSelected ? "selected" : ""
                      } ${isToday ? "today" : ""}`}
                      onClick={() => setSelectedDate(dateString)}
                    >
                      <span className="calendar-day-number">
                        {day}
                      </span>

                      {dayTasks.length > 0 && (
                        <span className="calendar-task-count">
                          {dayTasks.length}{" "}
                          {dayTasks.length === 1 ? "task" : "tasks"}
                        </span>
                      )}

                      {dayTasks.length > 0 && (
                        <span className="calendar-task-dots">
                          {dayTasks.slice(0, 3).map((task) => (
                            <span
                              key={task.id}
                              className={`task-status-dot ${task.status
                                .toLowerCase()
                                .replace(" ", "-")}`}
                            />
                          ))}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="calendar-tasks-panel">
              <div className="calendar-tasks-header">
                <div>
                  <span className="calendar-selected-label">
                    SELECTED DATE
                  </span>

                  <h2>
                    {selectedDate
                      ? new Date(
                          `${selectedDate}T12:00:00`
                        ).toLocaleDateString("en-US", {
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                        })
                      : "Loading..."}
                  </h2>
                </div>

                <CalendarDays size={22} />
              </div>

              {selectedTasks.length === 0 ? (
                <div className="calendar-empty">
                  <Clock3 size={28} />
                  <h3>No tasks scheduled</h3>
                  <p>
                    There are no tasks due on this date.
                  </p>
                </div>
              ) : (
                <div className="calendar-task-list">
                  {selectedTasks.map((task) => {
                    const project = projects.find(
                      (item) => item.id === task.projectId
                    );

                    return (
                      <div
                        className="calendar-task-item"
                        key={task.id}
                      >
                        <div className="calendar-task-title">
                          <span
                            className={`task-status-dot ${task.status
                              .toLowerCase()
                              .replace(" ", "-")}`}
                          />

                          <strong>{task.title}</strong>
                        </div>

                        <p>
                          {project?.name || "Unknown project"}
                        </p>

                        <span
                          className={`calendar-status ${task.status
                            .toLowerCase()
                            .replace(" ", "-")}`}
                        >
                          {task.status}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          </div>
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
