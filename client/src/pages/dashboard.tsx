import { useQuery } from "@tanstack/react-query";
import { ChartLine, TrendingUp, Heart, Clock, Plus, Upload, CalendarPlus, Building2, Users, Eye, Edit, MoreVertical } from "lucide-react";
import { KPICard } from "@/components/kpi-card";
import { TimelineItem } from "@/components/timeline-item";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

interface DashboardStats {
  roi: number;
  roiChange: number;
  nps: number;
  npsChange: number;
  engagement: number;
  engagementChange: number;
  timeToD1: string;
  timeToD1Change: number;
  totalAccounts: number;
  activeAccounts: number;
  totalContacts: number;
  recentSignals: Array<{
    id: string;
    type: string;
    description: string;
    priority: string;
    createdAt: string;
    contact?: { name: string };
    account?: { name: string };
  }>;
  activeEvents: Array<{
    id: string;
    name: string;
    status: string;
    capacity: number;
    startDate: string;
  }>;
}

export default function Dashboard() {
  const { data: stats, isLoading } = useQuery<DashboardStats>({
    queryKey: ["/api/dashboard/stats"],
  });

  const { data: accounts, isLoading: accountsLoading } = useQuery({
    queryKey: ["/api/accounts"],
  });

  if (isLoading || accountsLoading) {
    return (
      <div className="flex-1 overflow-auto p-6 space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-muted rounded w-64 mb-6"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-32 bg-card rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const formatSignalTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return "há menos de 1 hora";
    if (diffInHours === 1) return "há 1 hora";
    return `há ${diffInHours} horas`;
  };

  const getSignalIcon = (type: string) => {
    switch (type) {
      case "hiring": return Plus;
      case "promotion": return TrendingUp;
      case "departure": return Users;
      default: return Building2;
    }
  };

  return (
    <div className="flex-1 overflow-auto p-6 space-y-6" data-testid="page-dashboard">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Dashboard</h2>
        <div className="flex space-x-2">
          <Button variant="secondary" size="sm">7 dias</Button>
          <Button variant="ghost" size="sm">30 dias</Button>
          <Button variant="ghost" size="sm">90 dias</Button>
        </div>
      </div>

      {/* KPI Cards */}
      <section>
        <h3 className="text-lg font-semibold text-foreground mb-4">Indicadores Principais</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <KPICard
            title="ROI por Evento"
            value={`${stats?.roi}%`}
            change={stats?.roiChange || 0}
            icon={ChartLine}
            primary
          />
          <KPICard
            title="NPS Médio"
            value={stats?.nps?.toString() || "0"}
            change={stats?.npsChange || 0}
            icon={TrendingUp}
          />
          <KPICard
            title="Engajamento"
            value={`${stats?.engagement}%`}
            change={stats?.engagementChange || 0}
            icon={Heart}
          />
          <KPICard
            title="Tempo p/ D+1"
            value={stats?.timeToD1 || "0h"}
            change={stats?.timeToD1Change || 0}
            icon={Clock}
          />
        </div>
      </section>

      {/* Quick Actions */}
      <section>
        <h3 className="text-lg font-semibold text-foreground mb-4">Ações Rápidas</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Button
            variant="outline"
            className="h-auto p-4 hover-elevate justify-start"
            data-testid="button-create-account"
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 ml-yellow rounded-lg flex items-center justify-center">
                <Plus className="h-5 w-5 text-black" />
              </div>
              <div className="text-left">
                <p className="font-medium">Cadastrar Conta</p>
                <p className="text-sm text-muted-foreground">Nova conta target</p>
              </div>
            </div>
          </Button>

          <Button
            variant="outline"
            className="h-auto p-4 hover-elevate justify-start"
            data-testid="button-import-signals"
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 ml-blue-bg rounded-lg flex items-center justify-center">
                <Upload className="h-5 w-5 text-white" />
              </div>
              <div className="text-left">
                <p className="font-medium">Importar Sinais</p>
                <p className="text-sm text-muted-foreground">Upload CSV/API</p>
              </div>
            </div>
          </Button>

          <Button
            variant="outline"
            className="h-auto p-4 hover-elevate justify-start"
            data-testid="button-create-event"
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 ml-blue-bg rounded-lg flex items-center justify-center">
                <CalendarPlus className="h-5 w-5 text-white" />
              </div>
              <div className="text-left">
                <p className="font-medium">Criar Evento</p>
                <p className="text-sm text-muted-foreground">Novo evento ABM</p>
              </div>
            </div>
          </Button>
        </div>
      </section>

      {/* Recent Activity & Stats Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Signals Timeline */}
        <Card className="ml-shadow">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Sinais Recentes</CardTitle>
              <Button variant="ghost" size="sm">Ver todos</Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {stats?.recentSignals?.slice(0, 3).map((signal) => (
                <TimelineItem
                  key={signal.id}
                  title={signal.description}
                  description={`${signal.contact?.name || signal.account?.name || "Contato desconhecido"}`}
                  time={formatSignalTime(signal.createdAt)}
                  priority={signal.priority as "high" | "medium" | "low"}
                  icon={getSignalIcon(signal.type)}
                />
              ))}
              {(!stats?.recentSignals || stats.recentSignals.length === 0) && (
                <div className="text-center py-8 text-muted-foreground">
                  <p>Nenhum sinal recente encontrado</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Event Performance */}
        <Card className="ml-shadow">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Performance de Eventos</CardTitle>
              <Button variant="ghost" size="sm">Detalhes</Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="border border-border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-foreground">Tech Summit 2024</h4>
                  <Badge className="ml-yellow text-black">Ativo</Badge>
                </div>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Convidados</p>
                    <p className="font-semibold">156/200</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Confirmados</p>
                    <p className="font-semibold">89</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Presentes</p>
                    <p className="font-semibold">73</p>
                  </div>
                </div>
                <div className="mt-3">
                  <div className="flex justify-between text-xs text-muted-foreground mb-1">
                    <span>Taxa de conversão</span>
                    <span>82%</span>
                  </div>
                  <Progress value={82} className="h-2" />
                </div>
              </div>

              <div className="border border-border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-foreground">FinTech Innovation Day</h4>
                  <Badge variant="secondary">Concluído</Badge>
                </div>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Convidados</p>
                    <p className="font-semibold">120/120</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Confirmados</p>
                    <p className="font-semibold">98</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Presentes</p>
                    <p className="font-semibold">87</p>
                  </div>
                </div>
                <div className="mt-3">
                  <div className="flex justify-between text-xs text-muted-foreground mb-1">
                    <span>NPS Evento</span>
                    <span>9.2</span>
                  </div>
                  <Progress value={92} className="h-2" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Accounts Table */}
      <Card className="ml-shadow">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Contas Prioritárias</CardTitle>
            <div className="flex items-center space-x-2">
              <Select defaultValue="all">
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filtrar por ICP" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os ICPs</SelectItem>
                  <SelectItem value="Enterprise">Enterprise</SelectItem>
                  <SelectItem value="Mid-Market">Mid-Market</SelectItem>
                  <SelectItem value="SMB">SMB</SelectItem>
                </SelectContent>
              </Select>
              <Button className="ml-yellow text-black" data-testid="button-new-account">
                <Plus className="h-4 w-4 mr-2" />
                Nova Conta
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Empresa</TableHead>
                <TableHead>ICP</TableHead>
                <TableHead>Setor</TableHead>
                <TableHead>Decisores</TableHead>
                <TableHead>Potencial</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-[100px]">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {accounts?.slice(0, 3).map((account: any) => (
                <TableRow key={account.id} className="hover:bg-accent group">
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                        <span className="text-white font-semibold text-sm">
                          {account.name.split(' ').map((word: string) => word[0]).join('').slice(0, 2)}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{account.name}</p>
                        <p className="text-sm text-muted-foreground">{account.cnpj}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={
                      account.icp === "Enterprise" ? "ml-yellow text-black" :
                      account.icp === "Mid-Market" ? "bg-blue-100 text-blue-800" :
                      "bg-purple-100 text-purple-800"
                    }>
                      {account.icp}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm">{account.sector}</TableCell>
                  <TableCell>
                    <div className="flex -space-x-2">
                      <Avatar className="w-6 h-6 border-2 border-white">
                        <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e" />
                        <AvatarFallback>U1</AvatarFallback>
                      </Avatar>
                      <Avatar className="w-6 h-6 border-2 border-white">
                        <AvatarImage src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d" />
                        <AvatarFallback>U2</AvatarFallback>
                      </Avatar>
                      <div className="w-6 h-6 bg-gray-300 rounded-full border-2 border-white flex items-center justify-center">
                        <span className="text-xs text-gray-600">+2</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={
                      account.potential === "A" ? "bg-green-100 text-green-800" :
                      account.potential === "B" ? "bg-yellow-100 text-yellow-800" :
                      "bg-red-100 text-red-800"
                    }>
                      {account.potential}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={
                      account.status === "active" ? "bg-blue-100 text-blue-800" :
                      account.status === "prospect" ? "bg-orange-100 text-orange-800" :
                      "bg-gray-100 text-gray-800"
                    }>
                      {account.status === "active" ? "Engajada" : 
                       account.status === "prospect" ? "Prospecção" : "Inativa"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>Ver detalhes</DropdownMenuItem>
                          <DropdownMenuItem>Editar</DropdownMenuItem>
                          <DropdownMenuItem>Arquivar</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <div className="p-4 border-t border-border flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Mostrando 3 de {accounts?.length || 0} contas
            </p>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" disabled>
                Anterior
              </Button>
              <Button variant="outline" size="sm" className="bg-primary text-primary-foreground">
                1
              </Button>
              <Button variant="outline" size="sm">
                2
              </Button>
              <Button variant="outline" size="sm">
                Próximo
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
