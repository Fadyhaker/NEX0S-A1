import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Sparkles,
  Cpu,
  ShieldCheck,
  Rocket,
  Brain,
  Hexagon,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";

const items = [
  { title: "Dashboard",    url: "/dashboard",    icon: LayoutDashboard },
  { title: "Consultation", url: "/consultation", icon: Sparkles },
  { title: "Synthesis",    url: "/synthesis",    icon: Cpu },
  { title: "Security",     url: "/security",     icon: ShieldCheck },
  { title: "Deployment",   url: "/deployment",   icon: Rocket },
  { title: "AI Brain",     url: "/admin",        icon: Brain },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const path = useRouterState({ select: (r) => r.location.pathname });

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border">
      <SidebarHeader className="border-b border-sidebar-border">
        <Link to="/" className="flex items-center gap-2 px-2 py-3">
          <div className="relative">
            <Hexagon className="h-7 w-7 text-primary" strokeWidth={1.5} />
            <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-primary">N</div>
          </div>
          {!collapsed && (
            <div className="leading-tight">
              <div className="text-sm font-bold tracking-widest text-foreground">NEX0S</div>
              <div className="text-[10px] font-mono text-muted-foreground">A1 · v1.0</div>
            </div>
          )}
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Workspace</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => {
                const active = path === item.url;
                return (
                  <SidebarMenuItem key={item.url}>
                    <SidebarMenuButton asChild isActive={active}>
                      <Link
                        to={item.url}
                        className={
                          active
                            ? "bg-sidebar-accent text-primary border-l-2 border-primary"
                            : "hover:bg-sidebar-accent/60"
                        }
                      >
                        <item.icon className="h-4 w-4" />
                        {!collapsed && <span>{item.title}</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border">
        {!collapsed && (
          <div className="px-2 py-2 text-[10px] font-mono text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-success pulse-glow" />
              <span>SYSTEM NOMINAL</span>
            </div>
            <div className="mt-1 opacity-70">uptime 99.998%</div>
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
