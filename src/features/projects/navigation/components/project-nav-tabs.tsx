"use client";

import { usePathname } from "next/navigation";

import { projectNavigation } from "../lib/project-navigation";
import { ProjectNavItem } from "./project-nav-item";

export function ProjectNavTabs() {
  const pathname = usePathname();

  return (
    <div className="mb-6 flex flex-wrap gap-2 border-b pb-4">
      {projectNavigation.map((item) => (
        <ProjectNavItem
          key={item.href}
          item={item}
          active={pathname === item.href}
        />
      ))}
    </div>
  );
}
