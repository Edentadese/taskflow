
"use client";

import { useMemo, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import {
  Search,
  Bell,
  Plus,
  Command,
  FolderKanban,
  CheckSquare,
  X,
  Check,
  Trash2,
} from "lucide-react";

import { useTasks } from "@/context/task-context";
import { useProjects } from "@/context/project-context";
import { useNotifications } from "@/context/notification-context";
import TaskModal from "@/components/tasks/task-modal";
import ProjectModal from "@/components/projects/project-modal";

export default function Topbar() {
  const router = useRouter();
  const pathname = usePathname();

  const { tasks } = useTasks();
  const { projects } = useProjects();

  const {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    clearNotifications,
  } = useNotifications();

  const [searchQuery, setSearchQuery] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [showCreateMenu, setShowCreateMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notificationFilter, setNotificationFilter] = useState<
    "all" | "unread"
  >("all");

  const [activeModal, setActiveModal] = useState<
    "task" | "project" | null
  >(null);

  const pageNames: Record<string, string> = {
    "/": "Overview",
    "/projects": "Projects",
    "/tasks": "My Tasks",
    "/team": "Team",
    "/calendar": "Calendar",
    "/settings": "Settings",
  };

  const currentPage = pageNames[pathname] || "Workspace";

  const results = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) return { tasks: [], projects: [] };

    return {
      tasks: tasks
        .filter((task) => task.title.toLowerCase().includes(query))
        .slice(0, 5),
      projects: projects
        .filter((project) => project.name.toLowerCase().includes(query))
        .slice(0, 5),
    };
  }, [searchQuery, tasks, projects]);

  const hasResults =
    results.tasks.length > 0 || results.projects.length > 0;

  const filteredNotifications = notifications.filter((notification) =>
    notificationFilter === "unread" ? !notification.read : true
  );

  const handleSearchKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (event.key === "Enter") {
      if (results.tasks.length > 0) {
        router.push("/tasks");
        setSearchQuery("");
        setShowResults(false);
      } else if (results.projects.length > 0) {
        router.push("/projects");
        setSearchQuery("");
        setShowResults(false);
      }
    }

    if (event.key === "Escape") {
      setShowResults(false);
    }
  };

  const openResult = (page: string) => {
    router.push(page);
    setSearchQuery("");
    setShowResults(false);
  };

  const openModal = (type: "task" | "project") => {
    setActiveModal(type);
    setShowCreateMenu(false);
  };

  const formatNotificationDate = (date: string) => {
    const notificationDate = new Date(date);

    return notificationDate.toLocaleString([], {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  };

  const getPriorityStyle = (priority?: string) => {
    switch (priority) {
      case "High":
        return {
          background: "rgba(220, 80, 80, 0.12)",
          color: "#dc5050",
        };
      case "Medium":
        return {
          background: "rgba(224, 155, 55, 0.14)",
          color: "#d18b24",
        };
      case "Low":
        return {
          background: "rgba(38, 157, 134, 0.13)",
          color: "#269d86",
        };
      default:
        return {
          background: "rgba(224, 155, 55, 0.14)",
          color: "#d18b24",
        };
    }
  };

  return (
    <>
      <header className="topbar">
        <div className="breadcrumb">
          <span>Workspace</span>
          <span className="breadcrumb-separator">/</span>
          <strong>{currentPage}</strong>
        </div>

        <div className="topbar-actions">
          <div
            className="search-box"
            style={{ position: "relative" }}
          >
            <Search size={17} />

            <input
              placeholder="Search anything..."
              value={searchQuery}
              onChange={(event) => {
                setSearchQuery(event.target.value);
                setShowResults(true);
              }}
              onFocus={() => {
                if (searchQuery.trim()) setShowResults(true);
              }}
              onKeyDown={handleSearchKeyDown}
            />

            {searchQuery ? (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setSearchQuery("");
                  setShowResults(false);
                }}
                style={{
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  color: "inherit",
                }}
              >
                <X size={15} />
              </button>
            ) : (
              <kbd>
                <Command size={11} /> K
              </kbd>
            )}

            {showResults && searchQuery.trim() && (
              <div
                style={{
                  position: "absolute",
                  top: "calc(100% + 10px)",
                  right: 0,
                  width: "320px",
                  maxWidth: "85vw",
                  background: "var(--card, #ffffff)",
                  border: "1px solid var(--border, #e5e7eb)",
                  borderRadius: "12px",
                  boxShadow: "0 12px 30px rgba(0,0,0,0.12)",
                  padding: "10px",
                  zIndex: 100,
                  maxHeight: "360px",
                  overflowY: "auto",
                }}
              >
                {!hasResults ? (
                  <p
                    style={{
                      padding: "16px 10px",
                      textAlign: "center",
                      fontSize: "13px",
                      color: "var(--muted, #777)",
                    }}
                  >
                    No results found.
                  </p>
                ) : (
                  <>
                    {results.tasks.length > 0 && (
                      <div style={{ marginBottom: "8px" }}>
                        <p
                          style={{
                            fontSize: "11px",
                            fontWeight: 600,
                            color: "var(--muted, #888)",
                            padding: "8px",
                            textTransform: "uppercase",
                          }}
                        >
                          Tasks
                        </p>

                        {results.tasks.map((task) => {
                          const project = projects.find(
                            (item) => item.id === task.projectId
                          );

                          return (
                            <button
                              key={task.id}
                              type="button"
                              onClick={() => openResult("/tasks")}
                              style={{
                                width: "100%",
                                display: "flex",
                                alignItems: "center",
                                gap: "10px",
                                padding: "10px",
                                border: "none",
                                borderRadius: "8px",
                                background: "transparent",
                                cursor: "pointer",
                                textAlign: "left",
                                color: "inherit",
                              }}
                            >
                              <CheckSquare size={17} />
                              <span style={{ minWidth: 0 }}>
                                <span
                                  style={{
                                    display: "block",
                                    fontSize: "13px",
                                    fontWeight: 500,
                                  }}
                                >
                                  {task.title}
                                </span>
                                <span
                                  style={{
                                    display: "block",
                                    fontSize: "11px",
                                    color: "var(--muted, #888)",
                                    marginTop: "3px",
                                  }}
                                >
                                  {project?.name || "Task"}
                                </span>
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {results.projects.length > 0 && (
                      <div>
                        <p
                          style={{
                            fontSize: "11px",
                            fontWeight: 600,
                            color: "var(--muted, #888)",
                            padding: "8px",
                            textTransform: "uppercase",
                          }}
                        >
                          Projects
                        </p>

                        {results.projects.map((project) => (
                          <button
                            key={project.id}
                            type="button"
                            onClick={() => openResult("/projects")}
                            style={{
                              width: "100%",
                              display: "flex",
                              alignItems: "center",
                              gap: "10px",
                              padding: "10px",
                              border: "none",
                              borderRadius: "8px",
                              background: "transparent",
                              cursor: "pointer",
                              textAlign: "left",
                              color: "inherit",
                            }}
                          >
                            <FolderKanban size={17} />
                            <span
                              style={{
                                fontSize: "13px",
                                fontWeight: 500,
                              }}
                            >
                              {project.name}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            )}
          </div>

          <div style={{ position: "relative" }}>
            <button
              className="icon-button notification-button"
              aria-label="Notifications"
              type="button"
              onClick={() => {
                setShowNotifications((previous) => !previous);
                setShowCreateMenu(false);
              }}
              aria-expanded={showNotifications}
            >
              <Bell size={19} />

              {unreadCount > 0 && (
                <span className="notification-dot">
                  {unreadCount > 9 ? "9+" : unreadCount}
                </span>
              )}
            </button>

            {showNotifications && (
              <div
                style={{
                  position: "absolute",
                  top: "calc(100% + 12px)",
                  right: 0,
                  width: "360px",
                  maxWidth: "90vw",
                  background: "var(--surface, #ffffff)",
                  border: "1px solid var(--border, #e5e7eb)",
                  borderRadius: "14px",
                  boxShadow: "0 12px 35px rgba(0,0,0,0.14)",
                  zIndex: 120,
                  overflow: "hidden",
                  color: "var(--foreground, #252538)",
                }}
              >
                <div
                  style={{
                    padding: "16px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    borderBottom: "1px solid var(--border, #e5e7eb)",
                  }}
                >
                  <div>
                    <strong style={{ fontSize: "15px" }}>
                      Notifications
                    </strong>
                    <p
                      style={{
                        fontSize: "12px",
                        color: "var(--muted, #888)",
                        marginTop: "4px",
                      }}
                    >
                      {unreadCount} unread notifications
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowNotifications(false)}
                    aria-label="Close notifications"
                    style={{
                      border: "none",
                      background: "transparent",
                      cursor: "pointer",
                      color: "inherit",
                    }}
                  >
                    <X size={18} />
                  </button>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "10px 16px",
                    borderBottom: "1px solid var(--border, #e5e7eb)",
                    gap: "8px",
                  }}
                >
                  <div style={{ display: "flex", gap: "6px" }}>
                    <button
                      type="button"
                      onClick={() => setNotificationFilter("all")}
                      style={{
                        border: "none",
                        borderRadius: "7px",
                        padding: "7px 12px",
                        background:
                          notificationFilter === "all"
                            ? "var(--primary, #7557e8)"
                            : "transparent",
                        color:
                          notificationFilter === "all"
                            ? "#ffffff"
                            : "var(--muted, #888)",
                        fontSize: "12px",
                        fontWeight: 600,
                        cursor: "pointer",
                      }}
                    >
                      All
                    </button>

                    <button
                      type="button"
                      onClick={() => setNotificationFilter("unread")}
                      style={{
                        border: "none",
                        borderRadius: "7px",
                        padding: "7px 12px",
                        background:
                          notificationFilter === "unread"
                            ? "var(--primary, #7557e8)"
                            : "transparent",
                        color:
                          notificationFilter === "unread"
                            ? "#ffffff"
                            : "var(--muted, #888)",
                        fontSize: "12px",
                        fontWeight: 600,
                        cursor: "pointer",
                      }}
                    >
                      Unread ({unreadCount})
                    </button>
                  </div>

                  {notifications.length > 0 && (
                    <div style={{ display: "flex", gap: "10px" }}>
                      <button
                        type="button"
                        onClick={markAllAsRead}
                        disabled={unreadCount === 0}
                        title="Mark all as read"
                        style={{
                          border: "none",
                          background: "transparent",
                          color: "var(--primary, #7557e8)",
                          cursor: unreadCount === 0 ? "default" : "pointer",
                          opacity: unreadCount === 0 ? 0.5 : 1,
                          padding: "4px",
                          display: "flex",
                        }}
                      >
                        <Check size={16} />
                      </button>

                      <button
                        type="button"
                        onClick={clearNotifications}
                        title="Clear all notifications"
                        style={{
                          border: "none",
                          background: "transparent",
                          color: "#dc6262",
                          cursor: "pointer",
                          padding: "4px",
                          display: "flex",
                        }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  )}
                </div>

                <div
                  style={{
                    maxHeight: "360px",
                    overflowY: "auto",
                  }}
                >
                  {filteredNotifications.length === 0 ? (
                    <div
                      style={{
                        padding: "35px 20px",
                        textAlign: "center",
                      }}
                    >
                      <Bell
                        size={28}
                        style={{
                          color: "var(--muted, #999)",
                          marginBottom: "10px",
                        }}
                      />

                      <p style={{ fontSize: "14px", fontWeight: 600 }}>
                        {notificationFilter === "unread"
                          ? "You're all caught up!"
                          : "No notifications yet"}
                      </p>

                      <p
                        style={{
                          fontSize: "12px",
                          color: "var(--muted, #888)",
                          marginTop: "5px",
                        }}
                      >
                        {notificationFilter === "unread"
                          ? "You have no unread notifications."
                          : "Activity updates will appear here."}
                      </p>
                    </div>
                  ) : (
                    filteredNotifications.map((notification) => (
                      <div
                        key={notification.id}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          borderBottom: "1px solid var(--border, #e5e7eb)",
                          background: notification.read
                            ? "transparent"
                            : "var(--notification-unread, rgba(117,87,232,0.07))",
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            markAsRead(notification.id);
                            setShowNotifications(false);
                            router.push(
                              notification.type === "task"
                                ? "/tasks"
                                : "/projects"
                            );
                          }}
                          style={{
                            flex: 1,
                            minWidth: 0,
                            display: "flex",
                            alignItems: "flex-start",
                            gap: "12px",
                            padding: "14px 12px 14px 16px",
                            border: "none",
                            background: "transparent",
                            color: "inherit",
                            textAlign: "left",
                            cursor: "pointer",
                          }}
                        >
                          <span
                            style={{
                              width: "34px",
                              height: "34px",
                              minWidth: "34px",
                              borderRadius: "10px",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              background:
                                notification.type === "task"
                                  ? "rgba(82,134,217,0.13)"
                                  : "rgba(38,157,134,0.13)",
                              color:
                                notification.type === "task"
                                  ? "#5286d9"
                                  : "#269d86",
                            }}
                          >
                            {notification.type === "task" ? (
                              <CheckSquare size={17} />
                            ) : (
                              <FolderKanban size={17} />
                            )}
                          </span>

                          <span style={{ flex: 1, minWidth: 0 }}>
                            <span
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                gap: "8px",
                              }}
                            >
                              <strong
                                style={{
                                  fontSize: "13px",
                                  fontWeight: 600,
                                }}
                              >
                                {notification.title}
                              </strong>

                              {!notification.read && (
                                <span
                                  style={{
                                    width: "7px",
                                    height: "7px",
                                    borderRadius: "50%",
                                    background: "#7557e8",
                                    flexShrink: 0,
                                  }}
                                />
                              )}
                            </span>

                            <span
                              style={{
                                display: "block",
                                fontSize: "12px",
                                color: "var(--muted, #888)",
                                lineHeight: 1.5,
                                marginTop: "4px",
                              }}
                            >
                              {notification.message}
                            </span>

                            {notification.type === "task" && (
                              <span
                                style={{
                                  display: "inline-block",
                                  marginTop: "7px",
                                  padding: "3px 8px",
                                  borderRadius: "5px",
                                  fontSize: "10px",
                                  fontWeight: 600,
                                  ...getPriorityStyle(notification.priority),
                                }}
                              >
                                {notification.priority || "Medium"} Priority
                              </span>
                            )}

                            <span
                              style={{
                                display: "block",
                                fontSize: "10px",
                                color: "var(--muted, #999)",
                                marginTop: "6px",
                              }}
                            >
                              {formatNotificationDate(
                                notification.createdAt
                              )}
                            </span>
                          </span>
                        </button>

                        <button
                          type="button"
                          aria-label={`Delete ${notification.title}`}
                          title="Delete notification"
                          onClick={() =>
                            deleteNotification(notification.id)
                          }
                          style={{
                            border: "none",
                            background: "transparent",
                            color: "var(--muted, #999)",
                            cursor: "pointer",
                            padding: "8px",
                            marginRight: "8px",
                            borderRadius: "6px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                          }}
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          <div style={{ position: "relative" }}>
            <button
              className="create-button"
              type="button"
              onClick={() => {
                setShowCreateMenu((previous) => !previous);
                setShowNotifications(false);
              }}
              aria-expanded={showCreateMenu}
            >
              <Plus size={18} />
              <span>Create new</span>
            </button>

            {showCreateMenu && (
              <div
                className="project-dropdown"
                style={{
                  position: "absolute",
                  top: "calc(100% + 10px)",
                  right: 0,
                  width: "190px",
                  zIndex: 110,
                  padding: "6px",
                }}
              >
                <button
                  type="button"
                  onClick={() => openModal("task")}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    padding: "11px",
                    border: "none",
                    background: "transparent",
                    cursor: "pointer",
                    textAlign: "left",
                    color: "inherit",
                    borderRadius: "8px",
                  }}
                >
                  <CheckSquare size={17} />
                  New Task
                </button>

                <button
                  type="button"
                  onClick={() => openModal("project")}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    padding: "11px",
                    border: "none",
                    background: "transparent",
                    cursor: "pointer",
                    textAlign: "left",
                    color: "inherit",
                    borderRadius: "8px",
                  }}
                >
                  <FolderKanban size={17} />
                  New Project
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {activeModal === "task" && (
        <TaskModal onClose={() => setActiveModal(null)} />
      )}

      {activeModal === "project" && (
        <ProjectModal onClose={() => setActiveModal(null)} />
      )}
    </>
  );
}
