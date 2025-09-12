import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Plus, Search, Signal, UserPlus, TrendingUp, UserX, Upload, FileText, Filter, Play, Pause } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertSignalSchema, type Signal as SignalType, type InsertSignal, type SignalWithDetails, type Account, type Contact } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { TimelineItem } from "@/components/timeline-item";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { useSignalSimulation } from "@/hooks/use-signal-simulation";

export default function Signals() {
  const [selectedType, setSelectedType] = useState<string>("all");
  const [selectedPriority, setSelectedPriority] = useState<string>("all");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const { toast } = useToast();

  // Signal simulation hook
  const { 
    isActive: isRunning, 
    isStarting, 
    isStopping, 
    toggleSimulation,
    autoStartSimulation,
    progress,
    statusText,
    signalsGenerated,
    maxSignals
  } = useSignalSimulation();
  
  const simulationLoading = isStarting || isStopping;

  const form = useForm<InsertSignal>({
    resolver: zodResolver(insertSignalSchema),
    defaultValues: {
      type: "hiring",
      description: "",
      source: "Manual",
      priority: "medium",
      isProcessed: false,
      metadata: {},
    },
  });

  const { data: signals, isLoading } = useQuery<SignalWithDetails[]>({
    queryKey: ["/api/signals", { type: selectedType, priority: selectedPriority }],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (selectedType !== "all") params.append("type", selectedType);
      if (selectedPriority !== "all") params.append("priority", selectedPriority);
      
      const response = await fetch(`/api/signals?${params}`);
      if (!response.ok) throw new Error("Failed to fetch signals");
      return response.json();
    },
  });

  const { data: accounts } = useQuery<Account[]>({
    queryKey: ["/api/accounts"],
  });

  const { data: contacts } = useQuery<Contact[]>({
    queryKey: ["/api/contacts"],
  });

  const createSignalMutation = useMutation({
    mutationFn: async (data: InsertSignal) => {
      const response = await apiRequest("POST", "/api/signals", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/signals"] });
      setIsCreateModalOpen(false);
      form.reset();
      toast({
        title: "Sinal criado",
        description: "O sinal foi criado com sucesso.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Erro ao criar sinal",
        description: error.message || "Ocorreu um erro ao criar o sinal.",
        variant: "destructive",
      });
    },
  });

  const markAsProcessedMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await apiRequest("PUT", `/api/signals/${id}`, { isProcessed: true });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/signals"] });
      toast({
        title: "Sinal processado",
        description: "O sinal foi marcado como processado.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Erro ao processar sinal",
        description: error.message || "Ocorreu um erro ao processar o sinal.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertSignal) => {
    createSignalMutation.mutate(data);
  };

  const handleImportCSV = () => {
    // Mock CSV import functionality
    toast({
      title: "Import simulado",
      description: "Funcionalidade de import CSV será implementada em breve.",
    });
    setIsImportModalOpen(false);
  };

  const getSignalIcon = (type: string) => {
    switch (type) {
      case "hiring": return UserPlus;
      case "promotion": return TrendingUp;
      case "departure": return UserX;
      case "company_move": return Signal;
      default: return Signal;
    }
  };

  const getSignalTypeLabel = (type: string) => {
    const typeMap = {
      hiring: "Contratação",
      promotion: "Promoção",
      departure: "Desligamento",
      company_move: "Mudança de Empresa",
    };
    return typeMap[type as keyof typeof typeMap] || type;
  };

  const getPriorityBadge = (priority: string) => {
    const priorityMap = {
      high: { label: "Alta", className: "bg-green-100 text-green-800" },
      medium: { label: "Média", className: "bg-yellow-100 text-yellow-800" },
      low: { label: "Baixa", className: "bg-gray-100 text-gray-800" },
    };
    const config = priorityMap[priority as keyof typeof priorityMap] || priorityMap.medium;
    return <Badge className={config.className}>{config.label}</Badge>;
  };

  const getSourceBadge = (source: string) => {
    const sourceMap = {
      LinkedIn: "bg-blue-100 text-blue-800",
      API: "bg-purple-100 text-purple-800",
      Manual: "bg-gray-100 text-gray-800",
      Simulação: "ml-yellow text-black",
    };
    return <Badge className={sourceMap[source as keyof typeof sourceMap] || "bg-gray-100 text-gray-800"}>{source}</Badge>;
  };

  const formatSignalTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return "há menos de 1 hora";
    if (diffInHours === 1) return "há 1 hora";
    if (diffInHours < 24) return `há ${diffInHours} horas`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays === 1) return "há 1 dia";
    if (diffInDays < 7) return `há ${diffInDays} dias`;
    
    return format(date, "dd/MM/yyyy", { locale: ptBR });
  };

  if (isLoading) {
    return (
      <div className="flex-1 overflow-auto p-6">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-muted rounded w-64"></div>
          <div className="h-32 bg-card rounded-lg"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-auto p-6 space-y-6" data-testid="page-signals">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Sinais & Movimentações</h2>
        <div className="flex space-x-2">
          {/* Simulation Controls */}
          <div className="flex items-center space-x-2 border border-border rounded-lg p-2">
            <Badge variant="outline" className="text-xs">
              {isRunning ? "Simulação Ativa" : "Simulação Parada"}
            </Badge>
            <Button
              size="sm"
              variant="outline"
              onClick={toggleSimulation}
              disabled={simulationLoading}
              data-testid={isRunning ? "button-stop-simulation" : "button-start-simulation"}
            >
              {isRunning ? (
                <>
                  <Pause className="h-4 w-4 mr-1" />
                  Parar
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 mr-1" />
                  Iniciar
                </>
              )}
            </Button>
            <Badge variant="secondary" className="text-xs">
              {signalsGenerated}/{maxSignals} sinais
            </Badge>
          </div>

          <Dialog open={isImportModalOpen} onOpenChange={setIsImportModalOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" data-testid="button-import-csv">
                <Upload className="h-4 w-4 mr-2" />
                Importar CSV
              </Button>
            </DialogTrigger>
            <DialogContent data-testid="modal-import-csv">
              <DialogHeader>
                <DialogTitle>Importar Sinais via CSV</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                  <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground mb-2">Arraste um arquivo CSV ou clique para selecionar</p>
                  <Button variant="outline">Selecionar Arquivo</Button>
                </div>
                <div className="text-sm text-muted-foreground">
                  <p className="font-medium mb-2">Formato esperado:</p>
                  <code className="bg-muted p-2 rounded block">
                    tipo,descrição,origem,prioridade,contato_id,conta_id
                  </code>
                </div>
                <div className="flex justify-end space-x-3">
                  <Button variant="outline" onClick={() => setIsImportModalOpen(false)}>
                    Cancelar
                  </Button>
                  <Button onClick={handleImportCSV} className="ml-yellow text-black">
                    Importar
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
            <DialogTrigger asChild>
              <Button className="ml-yellow text-black" data-testid="button-create-signal">
                <Plus className="h-4 w-4 mr-2" />
                Novo Sinal
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl" data-testid="modal-create-signal">
              <DialogHeader>
                <DialogTitle>Criar Novo Sinal</DialogTitle>
              </DialogHeader>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="type"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Tipo de Sinal</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-signal-type">
                                <SelectValue />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="hiring">Contratação</SelectItem>
                              <SelectItem value="promotion">Promoção</SelectItem>
                              <SelectItem value="departure">Desligamento</SelectItem>
                              <SelectItem value="company_move">Mudança de Empresa</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="priority"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Prioridade</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-signal-priority">
                                <SelectValue />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="high">Alta</SelectItem>
                              <SelectItem value="medium">Média</SelectItem>
                              <SelectItem value="low">Baixa</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Descrição</FormLabel>
                        <FormControl>
                          <Textarea {...field} rows={3} data-testid="textarea-signal-description" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="contactId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Contato (Opcional)</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value || ""}>
                            <FormControl>
                              <SelectTrigger data-testid="select-signal-contact">
                                <SelectValue placeholder="Selecione um contato" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="">Nenhum contato</SelectItem>
                              {contacts?.map((contact) => (
                                <SelectItem key={contact.id} value={contact.id}>
                                  {contact.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="accountId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Conta (Opcional)</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value || ""}>
                            <FormControl>
                              <SelectTrigger data-testid="select-signal-account">
                                <SelectValue placeholder="Selecione uma conta" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="">Nenhuma conta</SelectItem>
                              {accounts?.map((account) => (
                                <SelectItem key={account.id} value={account.id}>
                                  {account.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="source"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Origem</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-signal-source">
                              <SelectValue />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="LinkedIn">LinkedIn</SelectItem>
                            <SelectItem value="API">API</SelectItem>
                            <SelectItem value="Manual">Manual</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="flex justify-end space-x-3 pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsCreateModalOpen(false)}
                      data-testid="button-cancel-signal"
                    >
                      Cancelar
                    </Button>
                    <Button
                      type="submit"
                      className="ml-yellow text-black"
                      disabled={createSignalMutation.isPending}
                      data-testid="button-save-signal"
                    >
                      {createSignalMutation.isPending ? "Salvando..." : "Salvar"}
                    </Button>
                  </div>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Filters */}
      <Card className="ml-shadow">
        <CardContent className="p-4">
          <div className="flex items-center space-x-4">
            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger className="w-64" data-testid="select-filter-type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os Tipos</SelectItem>
                <SelectItem value="hiring">Contratação</SelectItem>
                <SelectItem value="promotion">Promoção</SelectItem>
                <SelectItem value="departure">Desligamento</SelectItem>
                <SelectItem value="company_move">Mudança de Empresa</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedPriority} onValueChange={setSelectedPriority}>
              <SelectTrigger className="w-48" data-testid="select-filter-priority">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas as Prioridades</SelectItem>
                <SelectItem value="high">Alta</SelectItem>
                <SelectItem value="medium">Média</SelectItem>
                <SelectItem value="low">Baixa</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Signals Timeline */}
      <Card className="ml-shadow">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>
              {signals?.length || 0} sinal{(signals?.length || 0) !== 1 ? "is" : ""} encontrado{(signals?.length || 0) !== 1 ? "s" : ""}
            </CardTitle>
            <div className="flex items-center space-x-2">
              <Badge variant="outline">
                {signals?.filter(s => !s.isProcessed).length || 0} não processados
              </Badge>
              {isRunning && (
                <Badge className="ml-yellow text-black animate-pulse">
                  Gerando sinais...
                </Badge>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {!signals || signals.length === 0 ? (
            <div className="text-center py-12">
              <Signal className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">Nenhum sinal encontrado</h3>
              <p className="text-muted-foreground mb-4">
                {selectedType !== "all" || selectedPriority !== "all"
                  ? "Tente ajustar os filtros para encontrar sinais."
                  : "Comece importando sinais, criando manualmente ou ativando a simulação em tempo real."}
              </p>
              <div className="flex justify-center space-x-2">
                <Button
                  variant="outline"
                  onClick={() => setIsImportModalOpen(true)}
                  data-testid="button-import-first-signals"
                >
                  <Upload className="h-4 w-4 mr-2" />
                  Importar Sinais
                </Button>
                <Button
                  className="ml-yellow text-black"
                  onClick={() => setIsCreateModalOpen(true)}
                  data-testid="button-create-first-signal"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Criar Sinal
                </Button>
                <Button
                  variant="outline"
                  onClick={autoStartSimulation}
                  disabled={simulationLoading}
                  data-testid="button-start-simulation-empty"
                >
                  <Play className="h-4 w-4 mr-2" />
                  Iniciar Simulação
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {signals.map((signal) => (
                <div key={signal.id} className="border border-border rounded-lg p-4 hover:bg-accent transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3 flex-1">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        signal.priority === "high" ? "ml-yellow" :
                        signal.priority === "medium" ? "bg-blue-500" : "bg-red-500"
                      }`}>
                        {(() => {
                          const Icon = getSignalIcon(signal.type);
                          return <Icon className={`h-5 w-5 ${signal.priority === "high" ? "text-black" : "text-white"}`} />;
                        })()}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <Badge variant="outline">{getSignalTypeLabel(signal.type)}</Badge>
                          {getPriorityBadge(signal.priority)}
                          {getSourceBadge(signal.source)}
                          {signal.isProcessed && (
                            <Badge className="bg-green-100 text-green-800">Processado</Badge>
                          )}
                        </div>
                        <p className="font-medium text-foreground mb-1">{signal.description}</p>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          {signal.contact && (
                            <span>👤 {signal.contact.name}</span>
                          )}
                          {signal.account && (
                            <span>🏢 {signal.account.name}</span>
                          )}
                          <span>⏰ {formatSignalTime(signal.createdAt.toString())}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {!signal.isProcessed && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => markAsProcessedMutation.mutate(signal.id)}
                          data-testid={`button-process-${signal.id}`}
                        >
                          Marcar como Processado
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
