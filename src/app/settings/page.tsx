
"use client";

import { useEffect, useState } from "react";
import {
  UserRound,
  Building2,
  Bell,
  Palette,
  Save,
} from "lucide-react";

import Sidebar from "@/components/layout/sidebar";
import Topbar from "@/components/layout/topbar";

const STORAGE_KEY = "taskflow-settings";

const defaultSettings = {
  name: "Eden Taddese",
  email: "eden@example.com",
  workspace: "Acme Studio",
  description: "A workspace for managing projects and teamwork.",
  emailNotifications: true,
  taskNotifications: true,
  projectNotifications: false,
  darkMode: false,
};

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("Profile");
  const [hydrated, setHydrated] = useState(false);

  const [name, setName] = useState(defaultSettings.name);
  const [email, setEmail] = useState(defaultSettings.email);
  const [workspace, setWorkspace] = useState(defaultSettings.workspace);
  const [description, setDescription] = useState(
    defaultSettings.description
  );

  const [emailNotifications, setEmailNotifications] = useState(true);
  const [taskNotifications, setTaskNotifications] = useState(true);
  const [projectNotifications, setProjectNotifications] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    try {
      const savedSettings = localStorage.getItem(STORAGE_KEY);

      if (savedSettings) {
        const settings = {
          ...defaultSettings,
          ...JSON.parse(savedSettings),
        };

        setName(settings.name);
        setEmail(settings.email);
        setWorkspace(settings.workspace);
        setDescription(settings.description);
        setEmailNotifications(settings.emailNotifications);
        setTaskNotifications(settings.taskNotifications);
        setProjectNotifications(settings.projectNotifications);
        setDarkMode(settings.darkMode);
      }
    } catch {
      console.error("Unable to load saved settings.");
    }

    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;

    document.documentElement.setAttribute(
      "data-theme",
      darkMode ? "dark" : "light"
    );
  }, [darkMode, hydrated]);

  const tabs = [
    { label: "Profile", icon: UserRound },
    { label: "Workspace", icon: Building2 },
    { label: "Notifications", icon: Bell },
    { label: "Appearance", icon: Palette },
  ];

  const handleSave = () => {
    const settings = {
      name,
      email,
      workspace,
      description,
      emailNotifications,
      taskNotifications,
      projectNotifications,
      darkMode,
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
      alert("Settings saved successfully!");
    } catch {
      alert("Unable to save settings. Please try again.");
    }
  };

  if (!hydrated) {
    return null;
  }

  return (
    <div className="app-shell">
      <Sidebar />

      <main className="main-content">
        <Topbar />

        <div className="dashboard-content">
          <section className="welcome-section">
            <div>
              <h1>Settings</h1>
              <p>Manage your account and workspace preferences.</p>
            </div>
          </section>

          <div className="settings-layout">
            <aside className="settings-tabs">
              {tabs.map((tab) => {
                const Icon = tab.icon;

                return (
                  <button
                    key={tab.label}
                    className={`settings-tab ${
                      activeTab === tab.label ? "active" : ""
                    }`}
                    onClick={() => setActiveTab(tab.label)}
                  >
                    <Icon size={18} />
                    {tab.label}
                  </button>
                );
              })}
            </aside>

            <section className="settings-panel">
              {activeTab === "Profile" && (
                <>
                  <div className="settings-heading">
                    <h2>Profile information</h2>
                    <p>Update your personal account details.</p>
                  </div>

                  <div className="settings-avatar">
                    <div>ED</div>
                    <span>
                      <strong>{name}</strong>
                      <small>Profile account</small>
                    </span>
                  </div>

                  <div className="form-group">
                    <label htmlFor="profile-name">Full name</label>
                    <input
                      id="profile-name"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="profile-email">Email address</label>
                    <input
                      id="profile-email"
                      type="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                    />
                  </div>
                </>
              )}

              {activeTab === "Workspace" && (
                <>
                  <div className="settings-heading">
                    <h2>Workspace settings</h2>
                    <p>Manage your workspace information.</p>
                  </div>

                  <div className="form-group">
                    <label htmlFor="workspace-name">Workspace name</label>
                    <input
                      id="workspace-name"
                      value={workspace}
                      onChange={(event) =>
                        setWorkspace(event.target.value)
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="workspace-description">
                      Description
                    </label>
                    <textarea
                      id="workspace-description"
                      rows={4}
                      value={description}
                      onChange={(event) =>
                        setDescription(event.target.value)
                      }
                    />
                  </div>
                </>
              )}

              {activeTab === "Notifications" && (
                <>
                  <div className="settings-heading">
                    <h2>Notification preferences</h2>
                    <p>Choose which notifications you want to receive.</p>
                  </div>

                  <div className="settings-options">
                    <label className="settings-option">
                      <span>
                        <strong>Email notifications</strong>
                        <small>Receive updates through email.</small>
                      </span>
                      <input
                        type="checkbox"
                        checked={emailNotifications}
                        onChange={(event) =>
                          setEmailNotifications(event.target.checked)
                        }
                      />
                    </label>

                    <label className="settings-option">
                      <span>
                        <strong>Task notifications</strong>
                        <small>Get notified about task updates.</small>
                      </span>
                      <input
                        type="checkbox"
                        checked={taskNotifications}
                        onChange={(event) =>
                          setTaskNotifications(event.target.checked)
                        }
                      />
                    </label>

                    <label className="settings-option">
                      <span>
                        <strong>Project notifications</strong>
                        <small>Get notified about project changes.</small>
                      </span>
                      <input
                        type="checkbox"
                        checked={projectNotifications}
                        onChange={(event) =>
                          setProjectNotifications(event.target.checked)
                        }
                      />
                    </label>
                  </div>
                </>
              )}

              {activeTab === "Appearance" && (
                <>
                  <div className="settings-heading">
                    <h2>Appearance</h2>
                    <p>Customize how your workspace looks.</p>
                  </div>

                  <div className="settings-options">
                    <label className="settings-option">
                      <span>
                        <strong>Dark mode</strong>
                        <small>Enable a darker interface.</small>
                      </span>
                      <input
                        type="checkbox"
                        checked={darkMode}
                        onChange={(event) =>
                          setDarkMode(event.target.checked)
                        }
                      />
                    </label>
                  </div>
                </>
              )}

              <div className="settings-footer">
                <button className="primary-button" onClick={handleSave}>
                  <Save size={17} />
                  Save changes
                </button>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
