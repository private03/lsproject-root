"use client";

import {
  Blocks,
  FilePlus2,
  HardDrive,
  House,
  Settings,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar";

// Add, remove, rename, or reorder navigation links in this one list.
// The icon property can use any icon imported from lucide-react.
const navigationItems = [
  { label: "Home / Dashboard", href: "/dashboard", icon: House },
  {
    label: "New Report",
    href: "/reports/new",
    icon: FilePlus2,
  },
  { label: "Settings", href: "/settings", icon: Settings },
  { label: "Storage", href: "/storage", icon: HardDrive },
  { label: "Trash", href: "/trash", icon: Trash2 },
];

export function AppSidebar() {
  // The current path lets the matching navigation item show as selected.
  const pathname = usePathname();

  return (
    // "icon" means the collapsed sidebar keeps only its icons visible.
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <div className="flex h-10 items-center">
          {/* This brand is hidden when collapsed, leaving room for the toggle. */}
          <Link
            href="/dashboard"
            className="flex min-w-0 items-center gap-2 px-2 font-semibold group-data-[collapsible=icon]:hidden"
          >
            <Blocks className="size-5 shrink-0" aria-hidden="true" />
            <span className="truncate">LS Project</span>
          </Link>

          {/* SidebarTrigger switches between the wide and icon-only versions. */}
          <SidebarTrigger className="ml-auto group-data-[collapsible=icon]:mx-auto" />
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map((item) => {
                const isActive =
                  pathname === item.href ||
                  (item.label === "New Report" && pathname === "/reports/new");

                return (
                  <SidebarMenuItem key={item.label}>
                    {/* The tooltip appears when the sidebar is collapsed. */}
                    <SidebarMenuButton
                      render={<Link href={item.href} />}
                      tooltip={item.label}
                      isActive={isActive}
                    >
                      <item.icon aria-hidden="true" />
                      <span>{item.label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* The thin edge can also be clicked to expand or collapse the panel. */}
      <SidebarRail />
    </Sidebar>
  );
}
