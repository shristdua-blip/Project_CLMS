export type NavGroup = {
  label: string;
  items: NavItem[];
};

export type NavItem = {
  label: string;
  href: string;
  icon: string;
  badge?: string;
};

export const NAV: NavGroup[] = [
  {
    label: "Overview",
    items: [{ label: "Dashboard", href: "/dashboard", icon: "grid" }]
  },
  {
    label: "Content",
    items: [
      { label: "Create Item", href: "/content/create", icon: "edit" },
      { label: "Content Bank", href: "/content/repository", icon: "library" },
      { label: "Review Workflow", href: "/content/review", icon: "shield", badge: "12" }
    ]
  },
  {
    label: "Curriculum",
    items: [
      { label: "Curriculum Map", href: "/curriculum", icon: "tree" },
      { label: "Themes & Masters", href: "/themes", icon: "tag" }
    ]
  },
  {
    label: "Assessments",
    items: [
      { label: "Assessment Builder", href: "/assessment-builder", icon: "stack" },
      { label: "Analytics", href: "/analytics", icon: "chart" }
    ]
  },
  {
    label: "System",
    items: [{ label: "Settings", href: "/settings", icon: "settings" }]
  }
];
