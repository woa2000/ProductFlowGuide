import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useParams, useLocation } from "wouter";
import { 
  ArrowLeft, 
  Calendar, 
  Users, 
  MapPin, 
  Clock, 
  TrendingUp, 
  Edit, 
  Settings, 
  Send, 
  Filter,
  Download,
  MoreHorizontal,
  Star,
  Target,
  Building2,
  Briefcase,
  Phone,
  Mail,
  MessageSquare
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { type Event, type EventWithInvitations, type Contact, type EventInvitation } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { ParticipantCard } from "@/components/events/participant-card";

interface MatchingCriteria {
  icpAlignment: number;
  roleRelevance: number;
  companySize: number;
  departmentFit: number;
  previousEngagement: number;
}

interface EventParticipant {
  contact: Contact & { account: { name: string; size: string; sector: string } };
  invitation: EventInvitation;
  matchingScore: number;
  matchingBreakdown: MatchingCriteria;
  lastEngagement?: Date;
}

interface EventAnalytics {
  totalInvited: number;
  totalConfirmed: number;
  totalAttended: number;
  conversionRate: number;
  npsScore: number;
  avgMatchingScore: number;
  topPerformingSegment: string;
}

export default function EventDetails() {
  const { id } = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const [selectedTab, setSelectedTab] = useState("overview");
  const [participantFilter, setParticipantFilter] = useState("all");
  const [scoreFilter, setScoreFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const { toast } = useToast();

  // Fetch event details
  const { data: event, isLoading: eventLoading } = useQuery<EventWithInvitations>({
    queryKey: ["/api/events", id],
    queryFn: async () => {
      const response = await fetch(`/api/events/${id}`);
      if (!response.ok) throw new Error("Failed to fetch event");
      return response.json();
    },
    enabled: !!id,
  });

  // Fetch event details with participants and scores
  const { data: eventDetails, isLoading: detailsLoading } = useQuery({
    queryKey: ["/api/events", id, "details"],
    queryFn: async () => {
      const response = await fetch(`/api/events/${id}/details`);
      if (!response.ok) throw new Error("Failed to fetch event details");
      return response.json();
    },
    enabled: !!id,
  });

  // Fetch event analytics
  const { data: analytics, isLoading: analyticsLoading } = useQuery<EventAnalytics>({
    queryKey: ["/api/events", id, "analytics"],
    queryFn: async () => {
      const response = await fetch(`/api/events/${id}/analytics`);
      if (!response.ok) throw new Error("Failed to fetch event analytics");
      return response.json();
    },
    enabled: !!id,
  });

  // Fetch event communications
  const { data: communications, isLoading: communicationsLoading } = useQuery({
    queryKey: ["/api/communications", "event", id],
    queryFn: async () => {
      const response = await fetch(`/api/communications?eventId=${id}`);
      if (!response.ok) throw new Error("Failed to fetch communications");
      return response.json();
    },
    enabled: !!id,
  });

  // Process participants with real data from API
  const participants: EventParticipant[] = eventDetails?.participants?.map((participant: any) => ({
    contact: {
      ...participant.contact,
      account: participant.contact?.account || {
        name: "Empresa Não Informada",
        size: "Unknown",
        sector: "Outros",
      },
    },
    invitation: participant,
    matchingScore: participant.matchingScore || 0,
    matchingBreakdown: {
      icpAlignment: Math.floor((participant.matchingScore || 0) * 0.4),
      roleRelevance: Math.floor((participant.matchingScore || 0) * 0.3),
      companySize: Math.floor((participant.matchingScore || 0) * 0.15),
      departmentFit: Math.floor((participant.matchingScore || 0) * 0.1),
      previousEngagement: Math.floor((participant.matchingScore || 0) * 0.05),
    },
    lastEngagement: participant.respondedAt ? new Date(participant.respondedAt) : undefined,
  })) || [];

  const getScoreColor = (score: number) => {
    if (score >= 80) return "bg-green-500";
    if (score >= 60) return "bg-yellow-500";
    return "bg-red-500";
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return "Alto Match";
    if (score >= 60) return "Médio Match";
    return "Baixo Match";
  };

  const getStatusBadge = (status: string) => {
    const statusMap = {
      pending: { label: "Pendente", className: "bg-gray-100 text-gray-800" },
      confirmed: { label: "Confirmado", className: "ml-yellow text-black" },
      declined: { label: "Recusado", className: "bg-red-100 text-red-800" },
      attended: { label: "Presente", className: "bg-green-100 text-green-800" },
    };
    const config = statusMap[status as keyof typeof statusMap] || statusMap.pending;
    return <Badge className={config.className}>{config.label}</Badge>;
  };

  const handleContactParticipant = (participantId: string, method: "phone" | "email" | "message") => {
    toast({
      title: "Contato iniciado",
      description: `Iniciando contato via ${method === "phone" ? "telefone" : method === "email" ? "email" : "mensagem"}`,
    });
  };

  const handleViewParticipantDetails = (participantId: string) => {
    setLocation(`/contacts/${participantId}`);
  };

  const filteredParticipants = participants.filter(participant => {
    if (participantFilter !== "all" && participant.invitation.status !== participantFilter) return false;
    if (scoreFilter === "high" && participant.matchingScore < 80) return false;
    if (scoreFilter === "medium" && (participant.matchingScore < 60 || participant.matchingScore >= 80)) return false;
    if (scoreFilter === "low" && participant.matchingScore >= 60) return false;
    if (searchTerm && !participant.contact.name.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  if (eventLoading || detailsLoading || analyticsLoading) {
    return (
      <div className="flex-1 overflow-auto p-6">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-muted rounded w-64"></div>
          <div className="h-48 bg-card rounded-lg"></div>
        </div>
      </div>
    );
  }

  if (!event || !analytics) {
    return (
      <div className="flex-1 overflow-auto p-6">
        <div className="text-center py-12">
          <h3 className="text-lg font-medium text-foreground mb-2">Evento não encontrado</h3>
          <Button onClick={() => setLocation("/events")}>
            Voltar para Eventos
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-auto p-6 space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center space-x-2">
        <Button variant="ghost" size="sm" onClick={() => setLocation("/events")}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Voltar
        </Button>
        <Separator orientation="vertical" className="h-4" />
        <span className="text-muted-foreground">Eventos</span>
        <span className="text-muted-foreground">›</span>
        <span className="font-medium">{event.name}</span>
      </div>

      {/* Event Header */}
      <Card className="ml-shadow">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-3">
                <Badge className="bg-blue-100 text-blue-800">
                  {event.type === "webinar" ? "Webinar" : event.type === "summit" ? "Summit" : "Workshop"}
                </Badge>
                <Badge className={event.status === "active" ? "ml-yellow text-black" : "bg-gray-100 text-gray-800"}>
                  {event.status === "active" ? "Ativo" : event.status === "completed" ? "Concluído" : "Rascunho"}
                </Badge>
                <Badge className="ml-yellow text-black">{event.targetIcp}</Badge>
              </div>
              <h1 className="text-2xl font-bold text-foreground mb-2">{event.name}</h1>
              {event.description && (
                <p className="text-muted-foreground mb-4">{event.description}</p>
              )}
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                {event.startDate && (
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>{format(new Date(event.startDate), "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })}</span>
                  </div>
                )}
                {event.location && (
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>{event.location}</span>
                  </div>
                )}
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <span>{analytics.totalInvited}/{event.capacity} participantes</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Target className="h-4 w-4 text-muted-foreground" />
                  <span>Score médio: {analytics.avgMatchingScore.toFixed(1)}</span>
                </div>
              </div>
            </div>
            
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">
                <Edit className="h-4 w-4 mr-2" />
                Editar
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Exportar
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem>Duplicar Evento</DropdownMenuItem>
                  <DropdownMenuItem>Configurações</DropdownMenuItem>
                  <DropdownMenuItem className="text-red-600">Cancelar Evento</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="ml-shadow">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-foreground">{analytics.totalInvited}</div>
            <p className="text-sm text-muted-foreground">Total Convidados</p>
          </CardContent>
        </Card>
        <Card className="ml-shadow">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-green-600">{analytics.totalConfirmed}</div>
            <p className="text-sm text-muted-foreground">Confirmados</p>
          </CardContent>
        </Card>
        <Card className="ml-shadow">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-blue-600">{analytics.totalAttended}</div>
            <p className="text-sm text-muted-foreground">Presentes</p>
          </CardContent>
        </Card>
        <Card className="ml-shadow">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-yellow-600">{analytics.avgMatchingScore.toFixed(1)}</div>
            <p className="text-sm text-muted-foreground">Score Médio</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Visão Geral</TabsTrigger>
          <TabsTrigger value="participants">Participantes</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="communications">Comunicações</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="ml-shadow">
              <CardHeader>
                <CardTitle>Progresso do Evento</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Taxa de Conversão</span>
                    <span>{analytics.conversionRate}%</span>
                  </div>
                  <Progress value={analytics.conversionRate} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Capacidade Utilizada</span>
                    <span>{Math.round((analytics.totalInvited / event.capacity) * 100)}%</span>
                  </div>
                  <Progress value={(analytics.totalInvited / event.capacity) * 100} className="h-2" />
                </div>
              </CardContent>
            </Card>

            <Card className="ml-shadow">
              <CardHeader>
                <CardTitle>Distribuição por Score</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span className="text-sm">Alto Match (80-100)</span>
                    </div>
                    <Badge className="bg-green-100 text-green-800">
                      {participants.filter(p => p.matchingScore >= 80).length}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <span className="text-sm">Médio Match (60-79)</span>
                    </div>
                    <Badge className="bg-yellow-100 text-yellow-800">
                      {participants.filter(p => p.matchingScore >= 60 && p.matchingScore < 80).length}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <span className="text-sm">Baixo Match (&lt;60)</span>
                    </div>
                    <Badge className="bg-red-100 text-red-800">
                      {participants.filter(p => p.matchingScore < 60).length}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Participants Tab */}
        <TabsContent value="participants" className="space-y-6">
          {/* Filters */}
          <Card className="ml-shadow">
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <Input
                    placeholder="Buscar participantes..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full"
                  />
                </div>
                <Select value={participantFilter} onValueChange={setParticipantFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos os Status</SelectItem>
                    <SelectItem value="pending">Pendente</SelectItem>
                    <SelectItem value="confirmed">Confirmado</SelectItem>
                    <SelectItem value="declined">Recusado</SelectItem>
                    <SelectItem value="attended">Presente</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={scoreFilter} onValueChange={setScoreFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Score Match" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos os Scores</SelectItem>
                    <SelectItem value="high">Alto Match (80+)</SelectItem>
                    <SelectItem value="medium">Médio Match (60-79)</SelectItem>
                    <SelectItem value="low">Baixo Match (&lt;60)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Participants List */}
          <div className="space-y-4">
            {filteredParticipants.map((participant) => (
              <ParticipantCard
                key={participant.contact.id}
                participant={{
                  ...participant,
                  contact: {
                    ...participant.contact,
                    phone: participant.contact.phone || undefined,
                  },
                  invitation: {
                    ...participant.invitation,
                    respondedAt: participant.invitation.respondedAt || undefined,
                  }
                }}
                onContactParticipant={handleContactParticipant}
                onViewDetails={handleViewParticipantDetails}
              />
            ))}

            {filteredParticipants.length === 0 && (
              <Card className="ml-shadow">
                <CardContent className="text-center py-12">
                  <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">Nenhum participante encontrado</h3>
                  <p className="text-muted-foreground mb-4">
                    Tente ajustar os filtros ou termos de busca.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="ml-shadow">
              <CardHeader>
                <CardTitle>Performance Geral</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span>Taxa de Confirmação</span>
                  <span className="font-semibold">{Math.round((analytics.totalConfirmed / analytics.totalInvited) * 100)}%</span>
                </div>
                {event.status === "completed" && (
                  <div className="flex justify-between items-center">
                    <span>Taxa de Presença</span>
                    <span className="font-semibold">{Math.round((analytics.totalAttended / analytics.totalConfirmed) * 100)}%</span>
                  </div>
                )}
                <div className="flex justify-between items-center">
                  <span>NPS do Evento</span>
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                    <span className="font-semibold text-green-600">{analytics.npsScore}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="ml-shadow">
              <CardHeader>
                <CardTitle>Melhor Segmento</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground mb-2">{analytics.topPerformingSegment}</div>
                  <p className="text-sm text-muted-foreground">Maior taxa de conversão</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Communications Tab */}
        <TabsContent value="communications" className="space-y-6">
          <Card className="ml-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Histórico de Comunicações</CardTitle>
                <Button className="ml-yellow text-black">
                  <Send className="h-4 w-4 mr-2" />
                  Nova Comunicação
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {communicationsLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="animate-pulse">
                      <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
                      <div className="h-3 bg-muted rounded w-1/2"></div>
                    </div>
                  ))}
                </div>
              ) : communications && communications.length > 0 ? (
                <div className="space-y-4">
                  {communications.map((communication: any) => (
                    <div key={communication.id} className="border-l-4 border-blue-500 pl-4 py-3">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <Badge className="bg-blue-100 text-blue-800">
                              {communication.type === "email" ? "Email" : 
                               communication.type === "sms" ? "SMS" : 
                               communication.type === "linkedin" ? "LinkedIn" : "Outro"}
                            </Badge>
                            <span className="text-sm text-muted-foreground">
                              {format(new Date(communication.sentAt), "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })}
                            </span>
                          </div>
                          <h4 className="font-medium">{communication.subject}</h4>
                          <p className="text-sm text-muted-foreground mt-1">
                            {communication.content.substring(0, 150)}
                            {communication.content.length > 150 && "..."}
                          </p>
                        </div>
                        <Badge className={
                          communication.status === "sent" ? "bg-green-100 text-green-800" :
                          communication.status === "delivered" ? "bg-blue-100 text-blue-800" :
                          communication.status === "opened" ? "bg-purple-100 text-purple-800" :
                          "bg-gray-100 text-gray-800"
                        }>
                          {communication.status === "sent" ? "Enviado" :
                           communication.status === "delivered" ? "Entregue" :
                           communication.status === "opened" ? "Aberto" : "Pendente"}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">Nenhuma comunicação ainda</h3>
                  <p className="text-muted-foreground mb-4">
                    Envie convites, lembretes e atualizações para os participantes.
                  </p>
                  <Button className="ml-yellow text-black">
                    Enviar Primeiro Convite
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}