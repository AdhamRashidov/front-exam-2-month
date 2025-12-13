import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from "@/components/ui/sidebar";

import { links } from "./layout-data";

import {
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

// Menu items.
import { Logo } from "@/assets/icons/logo";
import { Link } from "react-router-dom";
import { ActiveLink } from "@/components/active-link";
import { LogoutButton } from "@/components/logoutButton";
import { ThemeToggle } from "@/components/themeToggle";

export function AppSidebar({ role }: { role: "admin" | "teacher" }) {
  return (
    <Sidebar>
      <SidebarHeader className="p-3">
        <Link to={`/app/${role}`}>
          <Logo />
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroupContent className="p-0">
          <SidebarMenu>
            {links[role].map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton asChild>
                  <ActiveLink href={item.url}>
                    <item.icon />
                    <span>{item.title}</span>
                  </ActiveLink>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarContent>
      <SidebarFooter>
        <ThemeToggle size={"icon"} variant={"secondary"} />
        <LogoutButton variant={"destructive"} size={"lg"} />
      </SidebarFooter>
    </Sidebar>
  );
}
