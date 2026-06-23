"use client";

import { Menu } from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

import { Button } from "@/components/ui/button";

import { navigation } from "@/constants/navigation";

import { NavigationItem } from "./navigation-item";

export function MobileSidebar() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          size="icon"
          variant="ghost"
          className="md:hidden"
        >
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>

      <SheetContent
        side="left"
        className="w-72"
      >
        <div className="space-y-6 mt-6">
          {navigation.map((group) => (
            <div key={group.title}>
              <h4 className="mb-2 text-xs uppercase text-muted-foreground">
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
      </SheetContent>
    </Sheet>
  );
}