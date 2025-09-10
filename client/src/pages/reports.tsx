import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import { Download, Filter, Calendar, TrendingUp, Users, Target, Award, Activity } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

// Mock data for charts - in a real app this would come from the API
const funnelData = [
  { stage: "Leads", value: 1000, percentage: 100 },
  { stage: "Qualificados", value: 750, percentage: 75 },
  { stage: "Oportunidades", value: 400, percentage: 40 },
  { stage: "Propostas", value: 200, percentage: 20 },
  { stage: "Fechados", value: 80, percentage: 8 },
];

const eventPerformanceData = [
  { month: "Jan", eventos: 12, participantes: 1200, conversoes: 240 },
  { month: "Fev", eventos: 8, participantes: 800, conversoes: 180 },
  { month: "Mar", eventos: 15, participantes: 1500, conversoes: 320 },
  { month: "Abr", eventos: 10, participantes: 1000, conversoes: 210 },
  { month: "Mai", eventos: 18, participantes: 1800, conversoes: 390 },
  { month: "Jun", eventos: 14, participantes: 1400, conversoes: 280 },
];

const icpDistributionData = [
  { name: "Enterprise", value: 45, color: "#FFE900" },
  { name: "Mid-Market", value: 35, color: "#38547E" },
  { name: "SMB", value: 20, color: "#FEF179" },
];

const npsData = [
  { month: "Jan", nps: 7.2 },
  { month: "Fev", nps: 7.8 },
  { month: "Mar", nps: 8.1 },
  { month: "Abr", nps: 7.9 },
  { month: "Mai", nps: 8.4 },
  { month: "Jun", nps: 8.7 },
];

const roiData = [
  { evento: "Tech Summit", investimento: 50000, retorno: 200000, roi: 300 },
  { evento: "FinTech Day", investimento: 30000, retorno: 150000, roi: 400 },
  { evento: "Innovation Week", investimento: 40000, retorno: 180000, roi: 350 },
  { evento: "Digital Transform", investimento: 25000, retorno: 125000, roi: 400 },
];

export default function Reports() {
  const [selectedPeriod, setSelectedPeriod] = useState("90d");
  const [selectedIcp, setSelectedIcp] = useState("all");

  const { data: stats, isLoading } = useQuery({
    queryKey: ["/api/dashboard/stats"],
  });

  const { data: accounts } = useQuery({
    queryKey: ["/api/accounts"],
  });

  const { data: events } = useQuery({
    queryKey: ["/api/events"],
  });

  const handleExport = (reportType: string) => {
    // Mock export functionality
    console.log(`Exporting ${reportType} report...`);
  };

  if (isLoading) {
    return (
      <div className="flex-1 overflow-auto p-6">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-muted rounded w-64"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-32 bg-card rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-auto p-6 space-y-6" data-testid="page-reports">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Relatórios</h2>
        <div className="flex items-center space-x-2">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-32" data-testid="select-period">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="30d">30 dias</SelectItem>
              <SelectItem value="90d">90 dias</SelectItem>
              <SelectItem value="6m">6 meses</SelectItem>
              <SelectItem value="1y">1 ano</SelectItem>
            </SelectContent>
          </Select>
          <Select value={selectedIcp} onValueChange={setSelectedIcp}>
            <SelectTrigger className="w-40" data-testid="select-icp-filter">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos ICPs</SelectItem>
              <SelectItem value="Enterprise">Enterprise</SelectItem>
              <SelectItem value="Mid-Market">Mid-Market</SelectItem>
              <SelectItem value="SMB">SMB</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={() => handleExport("comprehensive")} data-testid="button-export-report">
            <Download className="h-4 w-4 mr-2" />
            Exportar
          </Button>
        </div>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="ml-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Contas</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{accounts?.length || 0}</div>
            <p className="text-xs text-muted-foreground">
              +12% desde o período anterior
            </p>
          </CardContent>
        </Card>

        <Card className="ml-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Eventos Realizados</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{events?.length || 0}</div>
            <p className="text-xs text-muted-foreground">
              +8% desde o período anterior
            </p>
          </CardContent>
        </Card>

        <Card className="ml-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">ROI Médio</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">425%</div>
            <p className="text-xs text-muted-foreground">
              +15% desde o período anterior
            </p>
          </CardContent>
        </Card>

        <Card className="ml-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">NPS Médio</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8.7</div>
            <p className="text-xs text-muted-foreground">
              +0.3 desde o período anterior
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="performance" className="space-y-6">
        <TabsList>
          <TabsTrigger value="performance" data-testid="tab-performance">Performance</TabsTrigger>
          <TabsTrigger value="funnel" data-testid="tab-funnel">Funil</TabsTrigger>
          <TabsTrigger value="events" data-testid="tab-events">Eventos</TabsTrigger>
          <TabsTrigger value="roi" data-testid="tab-roi">ROI</TabsTrigger>
        </TabsList>

        {/* Performance Tab */}
        <TabsContent value="performance" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* NPS Evolution */}
            <Card className="ml-shadow">
              <CardHeader>
                <CardTitle>Evolução do NPS</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={npsData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis domain={[0, 10]} />
                    <Tooltip />
                    <Line 
                      type="monotone" 
                      dataKey="nps" 
                      stroke="hsl(var(--accent-blue-700))" 
                      strokeWidth={3}
                      dot={{ fill: "hsl(var(--accent-blue-700))" }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* ICP Distribution */}
            <Card className="ml-shadow">
              <CardHeader>
                <CardTitle>Distribuição por ICP</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={icpDistributionData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {icpDistributionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Event Performance Chart */}
          <Card className="ml-shadow">
            <CardHeader>
              <CardTitle>Performance de Eventos por Mês</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={eventPerformanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="eventos" fill="hsl(var(--brand-yellow-600))" name="Eventos" />
                  <Bar dataKey="participantes" fill="hsl(var(--accent-blue-700))" name="Participantes" />
                  <Bar dataKey="conversoes" fill="hsl(var(--accent-yellow-200))" name="Conversões" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Funnel Tab */}
        <TabsContent value="funnel" className="space-y-6">
          <Card className="ml-shadow">
            <CardHeader>
              <CardTitle>Funil de Conversão</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {funnelData.map((stage, index) => (
                  <div key={stage.stage} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{stage.stage}</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-muted-foreground">{stage.value.toLocaleString()}</span>
                        <Badge variant="outline">{stage.percentage}%</Badge>
                      </div>
                    </div>
                    <div className="w-full bg-muted rounded-full h-3">
                      <div
                        className="h-3 rounded-full transition-all duration-500"
                        style={{
                          width: `${stage.percentage}%`,
                          backgroundColor: index === 0 ? "hsl(var(--brand-yellow-600))" : "hsl(var(--accent-blue-700))",
                        }}
                      />
                    </div>
                    {index < funnelData.length - 1 && (
                      <div className="text-xs text-muted-foreground text-right">
                        Taxa de conversão: {((funnelData[index + 1].value / stage.value) * 100).toFixed(1)}%
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Events Tab */}
        <TabsContent value="events" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="ml-shadow">
              <CardHeader>
                <CardTitle>Status dos Eventos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Eventos Ativos</span>
                    <Badge className="ml-yellow text-black">
                      {events?.filter(e => e.status === "active").length || 0}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Eventos Concluídos</span>
                    <Badge className="bg-green-100 text-green-800">
                      {events?.filter(e => e.status === "completed").length || 0}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Rascunhos</span>
                    <Badge variant="outline">
                      {events?.filter(e => e.status === "draft").length || 0}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="ml-shadow">
              <CardHeader>
                <CardTitle>Tipos de Evento</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Webinars</span>
                    <Badge className="bg-blue-100 text-blue-800">
                      {events?.filter(e => e.type === "webinar").length || 0}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Summits</span>
                    <Badge className="bg-purple-100 text-purple-800">
                      {events?.filter(e => e.type === "summit").length || 0}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Workshops</span>
                    <Badge className="bg-orange-100 text-orange-800">
                      {events?.filter(e => e.type === "workshop").length || 0}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* ROI Tab */}
        <TabsContent value="roi" className="space-y-6">
          <Card className="ml-shadow">
            <CardHeader>
              <CardTitle>ROI por Evento</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {roiData.map((event) => (
                  <div key={event.evento} className="border border-border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-3">
                      <h4 className="font-medium">{event.evento}</h4>
                      <Badge className={event.roi >= 400 ? "ml-yellow text-black" : "bg-green-100 text-green-800"}>
                        {event.roi}% ROI
                      </Badge>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Investimento</p>
                        <p className="font-semibold">R$ {event.investimento.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Retorno</p>
                        <p className="font-semibold">R$ {event.retorno.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Lucro</p>
                        <p className="font-semibold text-green-600">
                          R$ {(event.retorno - event.investimento).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
