
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FolderKanban,
  CheckSquare,
  Users,
  CalendarDays,
  Settings,
  HelpCircle,
  Zap,
  ChevronDown,
} from "lucide-react";

const navigation = [
  { label: "Overview", href: "/", icon: LayoutDashboard },
  { label: "Projects", href: "/projects", icon: FolderKanban },
  { label: "My Tasks", href: "/tasks", icon: CheckSquare },
  { label: "Team", href: "/team", icon: Users },
  { label: "Calendar", href: "/calendar", icon: CalendarDays },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <Link href="/" className="brand">
        <span className="brand-icon">
          <Zap size={21} fill="currentColor" />
        </span>
        <span>taskflow</span>
      </Link>

      <div className="workspace">
        <div className="workspace-avatar">A</div>

        <div className="workspace-info">
          <strong>Acme Studio</strong>
          <span>Free workspace</span>
        </div>

        <ChevronDown size={16} className="muted-icon" />
      </div>

      <div className="nav-section">
        <span className="nav-label">WORKSPACE</span>

        {navigation.map((item) => {
          const Icon = item.icon;

          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname === item.href ||
                pathname.startsWith(`${item.href}/`);

          return (
            <Link
              href={item.href}
              key={item.href}
              className={`nav-item ${active ? "active" : ""}`}
            >
              <Icon size={19} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>

      <div className="sidebar-bottom">
        <Link
          href="/settings"
          className={`nav-item ${
            pathname.startsWith("/settings") ? "active" : ""
          }`}
        >
          <Settings size={19} />
          <span>Settings</span>
        </Link>

        <Link href="/settings" className="nav-item">
          <HelpCircle size={19} />
          <span>Help & Support</span>
        </Link>

        <div className="upgrade-card">
          <div className="upgrade-icon">
            <Zap size={17} />
          </div>

          <strong>Upgrade your plan</strong>
          <p>Get unlimited projects and more features.</p>
          <button>Explore plans</button>
        </div>

        <div className="profile">
          <div className="profile-avatar">ED</div>

          <div className="profile-info">
            <strong>Eden Taddese</strong>
            <span>Free account</span>
          </div>

          <ChevronDown size={16} className="muted-icon" />
        </div>
      </div>
    </aside>
  );
}
