"use client";

import { navigation } from "@/constants/navigation";

import { NavigationItem } from "./navigation-item";

import {
  ScrollArea,
} from "@/components/ui/scroll-area";

export function AppSidebar() {
  return (
    <aside
      className="
      hidden
      md:flex
      w-72
      border-r
      flex-col
      "
    >
      <div className="h-16 border-b flex items-center px-6">
        <span className="font-bold">
          TimeTrack Pro
        </span>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4 space-y-6">
          {navigation.map((group) => (
            <div
              key={group.title}
              className="space-y-2"
            >
              <h4
                className="
                text-xs
                uppercase
                text-muted-foreground
                "
              >
                {group.title}
              </h4>

              {group.href && (
                <NavigationItem
                  title={group.title}
                  href={group.href}
                  icon={group.icon}
                />
              )}

              {group.children?.map(
                (item) => (
                  <NavigationItem
                    key={item.href}
                    title={item.title}
                    href={item.href!}
                    icon={item.icon}
                  />
                )
              )}
            </div>
          ))}
        </div>
      </ScrollArea>
    </aside>
  );
}