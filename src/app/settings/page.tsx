"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shell/PageHeader";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Tabs } from "@/components/ui/Tabs";
import { Icon } from "@/components/ui/Icon";
import { toast } from "@/components/ui/Toast";

const TAB_OPTIONS = [
  { value: "profile", label: "Profile" },
  { value: "workspace", label: "Workspace" },
  { value: "roles", label: "Roles" },
  { value: "integrations", label: "Integrations" },
  { value: "notifications", label: "Notifications" },
  { value: "appearance", label: "Appearance" }
];

const ROLES = [
  {
    name: "Content Creator",
    desc: "Authors questions and saves drafts",
    color: "bg-info-soft text-info",
    count: 14
  },
  {
    name: "Reviewer",
    desc: "Approves, rejects, returns items",
    color: "bg-warning-soft text-warning",
    count: 8
  },
  {
    name: "Curriculum Admin",
    desc: "Governs taxonomy and master data",
    color: "bg-primary-50 text-primary",
    count: 3
  },
  {
    name: "Content Curator",
    desc: "Builds assessments from approved bank",
    color: "bg-success-soft text-success",
    count: 5
  },
  {
    name: "Super Admin",
    desc: "Full system access and audit",
    color: "bg-danger-soft text-danger",
    count: 1
  }
];

const INTEGRATIONS = [
  { name: "DIKSHA", desc: "Push approved items to DIKSHA bank", on: true, icon: "globe" },
  { name: "Google Drive", desc: "Sync source artefacts", on: true, icon: "upload" },
  { name: "SSO (DigiLocker)", desc: "Single sign-on for state portals", on: false, icon: "shield" },
  { name: "Slack", desc: "Reviewer notifications", on: true, icon: "comment" },
  { name: "Webhooks", desc: "Outbound events to LMS", on: false, icon: "send" }
];

export default function SettingsPage() {
  const [tab, setTab] = useState("profile");
  const [theme, setTheme] = useState("system");

  return (
    <div>
      <PageHeader
        title="Settings"
        description="Workspace configuration, role administration and integrations."
        crumbs={[{ label: "Settings" }]}
      />

      <div className="mb-4">
        <Tabs tabs={TAB_OPTIONS} value={tab} onChange={setTab} variant="pill" />
      </div>

      {tab === "profile" && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader title="Profile" description="Visible to teammates" />
            <CardBody className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className="form-label">Full Name</label>
                <input className="form-input" defaultValue="Srishti Dua" />
              </div>
              <div>
                <label className="form-label">Email</label>
                <input className="form-input" defaultValue="srishti.dua@convegenius.ai" />
              </div>
              <div>
                <label className="form-label">Role</label>
                <select className="form-select">
                  <option>Curriculum Admin</option>
                  <option>Content Creator</option>
                  <option>Reviewer</option>
                </select>
              </div>
              <div>
                <label className="form-label">Time zone</label>
                <select className="form-select">
                  <option>Asia/Kolkata (IST)</option>
                  <option>UTC</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="form-label">Signature</label>
                <textarea className="form-textarea" defaultValue="Reviewed by S. Dua · Curriculum Admin" />
              </div>
              <div className="md:col-span-2 flex justify-end gap-2">
                <button className="btn-outline btn-sm">Cancel</button>
                <button
                  className="btn-primary btn-sm"
                  onClick={() =>
                    toast({
                      tone: "success",
                      title: "Profile updated",
                      description: "Your changes have been saved."
                    })
                  }
                >
                  Save changes
                </button>
              </div>
            </CardBody>
          </Card>
          <Card>
            <CardHeader title="Avatar" description="Government-grade headshot" />
            <CardBody className="flex flex-col items-center text-center">
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary text-2xl font-semibold text-white">
                SD
              </div>
              <p className="mt-3 text-xs text-ink-muted">
                Upload a square image (min 256×256px).
              </p>
              <button className="btn-outline btn-sm mt-3">
                <Icon name="upload" size={14} /> Upload
              </button>
            </CardBody>
          </Card>
        </div>
      )}

      {tab === "workspace" && (
        <Card>
          <CardHeader title="Workspace" description="Organisation-wide settings" />
          <CardBody className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="form-label">Workspace name</label>
              <input className="form-input" defaultValue="ConveGenius CLMS" />
            </div>
            <div>
              <label className="form-label">Default board</label>
              <select className="form-select">
                <option>CBSE</option>
                <option>ICSE</option>
                <option>State</option>
              </select>
            </div>
            <div>
              <label className="form-label">Default review SLA</label>
              <select className="form-select">
                <option>2 working days</option>
                <option>3 working days</option>
                <option>5 working days</option>
              </select>
            </div>
            <div>
              <label className="form-label">Item ID format</label>
              <input className="form-input font-mono" defaultValue="Q-{0000}" />
            </div>
          </CardBody>
        </Card>
      )}

      {tab === "roles" && (
        <Card>
          <CardHeader title="Roles & Permissions" description="Who can do what across CLMS" />
          <CardBody className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
            {ROLES.map((r) => (
              <div
                key={r.name}
                className="rounded-xl border border-surface-border p-4"
              >
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold text-ink">{r.name}</div>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${r.color}`}>
                    {r.count} members
                  </span>
                </div>
                <p className="mt-1 text-xs text-ink-muted">{r.desc}</p>
                <div className="mt-3 flex justify-end gap-1">
                  <button className="btn-outline btn-sm">
                    <Icon name="users" size={12} /> Manage
                  </button>
                </div>
              </div>
            ))}
          </CardBody>
        </Card>
      )}

      {tab === "integrations" && (
        <Card>
          <CardHeader title="Integrations" description="Connect CLMS to your stack" />
          <CardBody className="space-y-2">
            {INTEGRATIONS.map((i) => (
              <div
                key={i.name}
                className="flex items-center justify-between rounded-lg border border-surface-border p-3"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-50 text-primary">
                    <Icon name={i.icon as any} size={16} />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-ink">{i.name}</div>
                    <div className="text-xs text-ink-muted">{i.desc}</div>
                  </div>
                </div>
                <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-ink-muted">
                  <span
                    className={
                      "relative h-5 w-9 rounded-full transition-colors " +
                      (i.on ? "bg-primary" : "bg-surface-border")
                    }
                  >
                    <span
                      className={
                        "absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all " +
                        (i.on ? "left-4" : "left-0.5")
                      }
                    />
                  </span>
                  {i.on ? "Connected" : "Disconnected"}
                </label>
              </div>
            ))}
          </CardBody>
        </Card>
      )}

      {tab === "notifications" && (
        <Card>
          <CardHeader title="Notifications" description="Stay in the loop" />
          <CardBody className="space-y-2">
            {[
              "When an item I authored is approved",
              "When an item I authored is rejected",
              "When a reviewer comments on my item",
              "Daily review summary",
              "Weekly quality digest"
            ].map((label) => (
              <label
                key={label}
                className="flex items-center justify-between rounded-lg border border-surface-border p-3 text-sm"
              >
                <span>{label}</span>
                <input
                  type="checkbox"
                  className="h-4 w-4 accent-primary"
                  defaultChecked
                />
              </label>
            ))}
          </CardBody>
        </Card>
      )}

      {tab === "appearance" && (
        <Card>
          <CardHeader title="Appearance" description="Visual preferences" />
          <CardBody className="space-y-3">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {["light", "system", "dark"].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setTheme(opt)}
                  className={
                    "rounded-xl border p-4 text-left transition-colors " +
                    (theme === opt
                      ? "border-primary bg-primary-50"
                      : "border-surface-border bg-white hover:bg-surface-alt")
                  }
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold capitalize text-ink">
                      {opt}
                    </span>
                    {theme === opt && (
                      <span className="rounded-full bg-primary p-0.5 text-white">
                        <Icon name="check" size={12} />
                      </span>
                    )}
                  </div>
                  <div className="mt-3 h-16 rounded-lg border border-surface-border bg-surface-alt" />
                </button>
              ))}
            </div>
            <p className="text-xs text-ink-muted">
              Theme switching is wired up to your preference; the demo uses a light
              UX4G-aligned palette.
            </p>
          </CardBody>
        </Card>
      )}
    </div>
  );
}
