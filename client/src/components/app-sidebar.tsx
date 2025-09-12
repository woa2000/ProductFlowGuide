import { ChartLine, Building2, Users, Signal, Database, Calendar, Bot, ChartBar, Shield } from "lucide-react";
import { Link, useLocation } from "wouter";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

const items = [
  {
    title: "Dashboard",
    url: "/",
    icon: ChartLine,
  },
  {
    title: "Contas",
    url: "/accounts",
    icon: Building2,
  },
  {
    title: "Contatos",
    url: "/contacts",
    icon: Users,
  },
  {
    title: "Sinais & Movimentações",
    url: "/signals",
    icon: Signal,
  },
  // {
  //   title: "Enriquecimento",
  //   url: "/enrichment",
  //   icon: Database,
  // },
  {
    title: "Eventos",
    url: "/events",
    icon: Calendar,
  },
  {
    title: "Automações",
    url: "/automations",
    icon: Bot,
  },
  {
    title: "Relatórios",
    url: "/reports",
    icon: ChartBar,
  },
  {
    title: "LGPD",
    url: "/lgpd",
    icon: Shield,
  },
];

export function AppSidebar() {
  const [location] = useLocation();

  return (
    <Sidebar>
      <div className="p-6 border-b border-sidebar-border">
        <h1 className="text-xl font-bold text-sidebar-foreground">Mercado ADS B2B</h1>
        <p className="text-sm text-muted-foreground">Gestão de Eventos e Sinais</p>
      </div>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Aplicação</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild 
                    className={location === item.url ? "ml-yellow text-black font-medium" : ""}
                    data-testid={`nav-link-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <Link href={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
