
"use client";

import { useEffect, useState } from "react";
import {
  Users,
  Plus,
  Search,
  Mail,
  Pencil,
  Trash2,
  X,
} from "lucide-react";

import Sidebar from "@/components/layout/sidebar";
import Topbar from "@/components/layout/topbar";
import { TeamMember } from "@/types/team";

const STORAGE_KEY = "taskflow-team-members";

const initialMembers: TeamMember[] = [
  {
    id: "1",
    name: "Eden Taddese",
    email: "eden@example.com",
    role: "Admin",
    department: "Management",
    avatar: "ED",
  },
  {
    id: "2",
    name: "Sarah Johnson",
    email: "sarah@example.com",
    role: "Designer",
    department: "Design",
    avatar: "SJ",
  },
  {
    id: "3",
    name: "Michael Brown",
    email: "michael@example.com",
    role: "Developer",
    department: "Engineering",
    avatar: "MB",
  },
  {
    id: "4",
    name: "Daniel Wilson",
    email: "daniel@example.com",
    role: "Project Manager",
    department: "Management",
    avatar: "DW",
  },
];

export default function TeamPage() {
  const [members, setMembers] = useState<TeamMember[]>(initialMembers);
  const [hydrated, setHydrated] = useState(false);

  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Developer");
  const [department, setDepartment] = useState("Engineering");

  useEffect(() => {
    try {
      const savedMembers = localStorage.getItem(STORAGE_KEY);

      if (savedMembers) {
        setMembers(JSON.parse(savedMembers));
      }
    } catch {
      console.error("Unable to load saved team members.");
    }

    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(members));
    } catch {
      console.error("Unable to save team members.");
    }
  }, [members, hydrated]);

  const filteredMembers = members.filter((member) =>
    `${member.name} ${member.email} ${member.role}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const resetForm = () => {
    setName("");
    setEmail("");
    setRole("Developer");
    setDepartment("Engineering");
    setEditingMember(null);
    setShowModal(false);
  };

  const openAddModal = () => {
    resetForm();
    setShowModal(true);
  };

  const openEditModal = (member: TeamMember) => {
    setEditingMember(member);
    setName(member.name);
    setEmail(member.email);
    setRole(member.role);
    setDepartment(member.department);
    setShowModal(true);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const avatar = name
      .trim()
      .split(/\s+/)
      .map((part) => part[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);

    if (editingMember) {
      setMembers((previous) =>
        previous.map((member) =>
          member.id === editingMember.id
            ? {
                ...member,
                name,
                email,
                role,
                department,
                avatar,
              }
            : member
        )
      );
    } else {
      setMembers((previous) => [
        ...previous,
        {
          id: crypto.randomUUID(),
          name,
          email,
          role,
          department,
          avatar,
        },
      ]);
    }

    resetForm();
  };

  const deleteMember = (id: string) => {
    const member = members.find((item) => item.id === id);

    if (
      member &&
      window.confirm(`Remove ${member.name} from the team?`)
    ) {
      setMembers((previous) =>
        previous.filter((item) => item.id !== id)
      );
    }
  };

  return (
    <div className="app-shell">
      <Sidebar />

      <main className="main-content">
        <Topbar />

        <div className="dashboard-content">
          <section className="welcome-section">
            <div>
              <h1>Team</h1>
              <p>Manage your workspace members and their roles.</p>
            </div>

            <button className="primary-button" onClick={openAddModal}>
              <Plus size={18} />
              Add member
            </button>
          </section>

          <section className="stats-grid">
            <div className="stat-card">
              <div className="stat-card-top">
                <span>Total Members</span>
                <Users size={20} />
              </div>
              <h2>{members.length}</h2>
              <p>Workspace members</p>
            </div>

            <div className="stat-card">
              <div className="stat-card-top">
                <span>Developers</span>
                <Users size={20} />
              </div>
              <h2>
                {members.filter((member) => member.role === "Developer").length}
              </h2>
              <p>Engineering team</p>
            </div>

            <div className="stat-card">
              <div className="stat-card-top">
                <span>Designers</span>
                <Users size={20} />
              </div>
              <h2>
                {members.filter((member) => member.role === "Designer").length}
              </h2>
              <p>Design team</p>
            </div>

            <div className="stat-card">
              <div className="stat-card-top">
                <span>Managers</span>
                <Users size={20} />
              </div>
              <h2>
                {members.filter((member) =>
                  member.role.toLowerCase().includes("manager")
                ).length}
              </h2>
              <p>Management team</p>
            </div>
          </section>

          <section className="section-block">
            <div className="section-heading">
              <div>
                <h2>All Members</h2>
                <p>People working in your workspace.</p>
              </div>

              <div className="team-search">
                <Search size={17} />
                <input
                  type="text"
                  placeholder="Search members..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </div>
            </div>

            {filteredMembers.length === 0 ? (
              <div className="empty-tasks">
                <Users size={28} />
                <h3>No members found</h3>
                <p>Try another search or add a new member.</p>
              </div>
            ) : (
              <div className="team-grid">
                {filteredMembers.map((member) => (
                  <div className="team-card" key={member.id}>
                    <div className="team-card-top">
                      <div className="team-avatar">
                        {member.avatar}
                      </div>

                      <div className="team-actions">
                        <button
                          className="task-action-button"
                          onClick={() => openEditModal(member)}
                          aria-label={`Edit ${member.name}`}
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          className="task-action-button delete"
                          onClick={() => deleteMember(member.id)}
                          aria-label={`Remove ${member.name}`}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>

                    <h3>{member.name}</h3>
                    <span className="team-role">{member.role}</span>

                    <div className="team-member-meta">
                      <span>
                        <Mail size={14} />
                        {member.email}
                      </span>
                      <span>{member.department}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      {showModal && (
        <div className="modal-overlay" onClick={resetForm}>
          <div
            className="project-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <h2>{editingMember ? "Edit member" : "Add team member"}</h2>
                <p>
                  {editingMember
                    ? "Update team member information."
                    : "Add someone to your workspace."}
                </p>
              </div>

              <button
                type="button"
                className="modal-close"
                onClick={resetForm}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="member-name">Full name</label>
                <input
                  id="member-name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Enter full name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="member-email">Email address</label>
                <input
                  id="member-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="name@example.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="member-role">Role</label>
                <select
                  id="member-role"
                  value={role}
                  onChange={(event) => setRole(event.target.value)}
                >
                  <option>Developer</option>
                  <option>Designer</option>
                  <option>Project Manager</option>
                  <option>Admin</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="member-department">Department</label>
                <select
                  id="member-department"
                  value={department}
                  onChange={(event) => setDepartment(event.target.value)}
                >
                  <option>Engineering</option>
                  <option>Design</option>
                  <option>Management</option>
                  <option>Marketing</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={resetForm}
                >
                  Cancel
                </button>

                <button type="submit" className="primary-button">
                  {editingMember ? "Save changes" : "Add member"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
