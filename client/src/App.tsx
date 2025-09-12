import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import Dashboard from "@/pages/dashboard";
import Accounts from "@/pages/accounts";
import Contacts from "@/pages/contacts";
import ContactDetails from "./pages/contact-details";
import Signals from "@/pages/signals";
import Events from "@/pages/events";
import EventDetails from "./pages/event-details";
import Automations from "@/pages/automations";
import Reports from "@/pages/reports";
import LGPD from "@/pages/lgpd";
import CRM from "@/pages/crm";
import NotFound from "@/pages/not-found";
import { Search, Bell, Settings, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PreferencesModal } from "@/components/preferences-modal";
import { useState } from "react";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/accounts" component={Accounts} />
      <Route path="/accounts/:id/crm" component={CRM} />
      <Route path="/contacts" component={Contacts} />
      <Route path="/contacts/:id" component={ContactDetails} />
      <Route path="/signals" component={Signals} />
      <Route path="/events" component={Events} />
      <Route path="/events/:id" component={EventDetails} />
      <Route path="/automations" component={Automations} />
      <Route path="/reports" component={Reports} />
      <Route path="/lgpd" component={LGPD} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [showPreferences, setShowPreferences] = useState(false);

  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <SidebarProvider style={style as React.CSSProperties}>
          <div className="flex h-screen w-full">
            <AppSidebar />
            <div className="flex flex-col flex-1">
              <header className="flex items-center justify-between p-4 border-b border-border bg-card">
                <div className="flex items-center space-x-4">
                  <SidebarTrigger data-testid="button-sidebar-toggle" />
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="search"
                      placeholder="Buscar contas, contatos ou eventos..."
                      className="w-96 pl-10"
                      data-testid="input-global-search"
                    />
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Button
                    variant="ghost"
                    size="icon"
                    data-testid="button-notifications"
                  >
                    <Bell className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setShowPreferences(true)}
                    data-testid="button-preferences"
                  >
                    <Settings className="h-4 w-4" />
                  </Button>
                  <div className="flex items-center space-x-2">
                    <Avatar>
                      <AvatarImage src="/images/murilo.jpeg" />
                      <AvatarFallback>MS</AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-medium">Murilo Marchi</span>
                  </div>
                </div>
              </header>
              <main className="flex-1 overflow-auto">
                <Router />
              </main>
            </div>
          </div>
        </SidebarProvider>
        <PreferencesModal
          open={showPreferences}
          onOpenChange={setShowPreferences}
        />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
