import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Shield, Users, FileText, Settings, Eye, Edit, Trash2, Download, Plus, Check, X, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

// Mock data for LGPD compliance tracking
const consentRecords = [
  {
    id: "1",
    contactName: "João Silva",
    contactEmail: "joao.silva@techcorp.com.br",
    consentDate: new Date("2024-01-15"),
    channels: { email: true, sms: false, linkedin: true },
    source: "Formulário de evento",
    status: "active",
  },
  {
    id: "2",
    contactName: "Marina Santos",
    contactEmail: "marina.santos@techcorp.com.br",
    consentDate: new Date("2024-02-20"),
    channels: { email: true, sms: true, linkedin: true },
    source: "Website",
    status: "active",
  },
  {
    id: "3",
    contactName: "Carlos Lima",
    contactEmail: "carlos.lima@inovare.com",
    consentDate: new Date("2024-01-10"),
    channels: { email: false, sms: false, linkedin: false },
    source: "Importação CSV",
    status: "revoked",
  },
];

const auditLog = [
  {
    id: "1",
    action: "Consentimento concedido",
    user: "Sistema",
    contactEmail: "novo.contato@empresa.com",
    timestamp: new Date("2024-03-15T10:30:00"),
    details: "Email e LinkedIn autorizados",
  },
  {
    id: "2",
    action: "Consentimento revogado",
    user: "João Silva",
    contactEmail: "carlos.lima@inovare.com",
    timestamp: new Date("2024-03-14T15:45:00"),
    details: "Todos os canais desautorizados",
  },
  {
    id: "3",
    action: "Dados exportados",
    user: "Maria Admin",
    contactEmail: "joao.silva@techcorp.com.br",
    timestamp: new Date("2024-03-13T09:15:00"),
    details: "Relatório de dados pessoais",
  },
];

const dataRequests = [
  {
    id: "1",
    type: "access",
    contactName: "Ana Costa",
    contactEmail: "ana.costa@startup.com",
    requestDate: new Date("2024-03-10"),
    status: "pending",
    description: "Solicitação de acesso aos dados pessoais",
  },
  {
    id: "2",
    type: "deletion",
    contactName: "Roberto Silva",
    contactEmail: "roberto@empresa.com",
    requestDate: new Date("2024-03-08"),
    status: "completed",
    description: "Exclusão de todos os dados pessoais",
  },
  {
    id: "3",
    type: "portability",
    contactName: "Luciana Ferreira",
    contactEmail: "luciana@corp.com",
    requestDate: new Date("2024-03-12"),
    status: "in_progress",
    description: "Exportação de dados em formato estruturado",
  },
];

const policySchema = z.object({
  title: z.string().min(1, "Título é obrigatório"),
  content: z.string().min(1, "Conteúdo é obrigatório"),
  version: z.string().min(1, "Versão é obrigatória"),
  effectiveDate: z.date(),
});

type PolicyFormData = z.infer<typeof policySchema>;

export default function LGPD() {
  const [selectedTab, setSelectedTab] = useState("overview");
  const [isCreatePolicyModalOpen, setIsCreatePolicyModalOpen] = useState(false);
  const { toast } = useToast();

  const form = useForm<PolicyFormData>({
    resolver: zodResolver(policySchema),
    defaultValues: {
      title: "",
      content: "",
      version: "1.0",
      effectiveDate: new Date(),
    },
  });

  const { data: contacts } = useQuery({
    queryKey: ["/api/contacts"],
  });

  const onSubmitPolicy = (data: PolicyFormData) => {
    console.log("Creating policy:", data);
    setIsCreatePolicyModalOpen(false);
    form.reset();
    toast({
      title: "Política criada",
      description: "A política de privacidade foi criada com sucesso.",
    });
  };

  const handleExportData = (contactEmail: string) => {
    console.log(`Exporting data for ${contactEmail}`);
    toast({
      title: "Exportação iniciada",
      description: `Os dados de ${contactEmail} estão sendo preparados para download.`,
    });
  };

  const handleDeleteData = (contactEmail: string) => {
    if (confirm(`Tem certeza que deseja excluir todos os dados de ${contactEmail}?`)) {
      console.log(`Deleting data for ${contactEmail}`);
      toast({
        title: "Dados excluídos",
        description: `Todos os dados de ${contactEmail} foram excluídos permanentemente.`,
      });
    }
  };

  const getStatusBadge = (status: string) => {
    const statusMap = {
      active: { label: "Ativo", className: "bg-green-100 text-green-800" },
      revoked: { label: "Revogado", className: "bg-red-100 text-red-800" },
      pending: { label: "Pendente", className: "bg-yellow-100 text-yellow-800" },
      completed: { label: "Concluído", className: "bg-green-100 text-green-800" },
      in_progress: { label: "Em andamento", className: "bg-blue-100 text-blue-800" },
    };
    const config = statusMap[status as keyof typeof statusMap] || statusMap.pending;
    return <Badge className={config.className}>{config.label}</Badge>;
  };

  const getRequestTypeBadge = (type: string) => {
    const typeMap = {
      access: { label: "Acesso", className: "bg-blue-100 text-blue-800" },
      deletion: { label: "Exclusão", className: "bg-red-100 text-red-800" },
      portability: { label: "Portabilidade", className: "bg-purple-100 text-purple-800" },
      rectification: { label: "Retificação", className: "bg-orange-100 text-orange-800" },
    };
    const config = typeMap[type as keyof typeof typeMap] || typeMap.access;
    return <Badge className={config.className}>{config.label}</Badge>;
  };

  const getConsentChannels = (channels: any) => {
    const activeChannels = Object.entries(channels)
      .filter(([_, value]) => value)
      .map(([channel]) => channel);
    
    return activeChannels.length > 0 ? activeChannels.join(", ") : "Nenhum canal autorizado";
  };

  return (
    <div className="flex-1 overflow-auto p-6 space-y-6" data-testid="page-lgpd">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">LGPD & Compliance</h2>
          <p className="text-muted-foreground">Gestão de privacidade e proteção de dados</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" onClick={() => handleExportData("all")} data-testid="button-export-audit">
            <Download className="h-4 w-4 mr-2" />
            Exportar Auditoria
          </Button>
          <Dialog open={isCreatePolicyModalOpen} onOpenChange={setIsCreatePolicyModalOpen}>
            <DialogTrigger asChild>
              <Button className="ml-yellow text-black" data-testid="button-create-policy">
                <Plus className="h-4 w-4 mr-2" />
                Nova Política
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl" data-testid="modal-create-policy">
              <DialogHeader>
                <DialogTitle>Criar Nova Política</DialogTitle>
              </DialogHeader>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmitPolicy)} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="title"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Título</FormLabel>
                          <FormControl>
                            <Input {...field} data-testid="input-policy-title" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="version"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Versão</FormLabel>
                          <FormControl>
                            <Input {...field} data-testid="input-policy-version" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="content"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Conteúdo</FormLabel>
                        <FormControl>
                          <Textarea {...field} rows={6} data-testid="textarea-policy-content" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="effectiveDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Data de Vigência</FormLabel>
                        <FormControl>
                          <Input 
                            type="date"
                            value={field.value ? format(field.value, "yyyy-MM-dd") : ""}
                            onChange={(e) => field.onChange(new Date(e.target.value))}
                            data-testid="input-policy-date"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="flex justify-end space-x-3 pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsCreatePolicyModalOpen(false)}
                      data-testid="button-cancel-policy"
                    >
                      Cancelar
                    </Button>
                    <Button
                      type="submit"
                      className="ml-yellow text-black"
                      data-testid="button-save-policy"
                    >
                      Salvar Política
                    </Button>
                  </div>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="ml-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Consentimentos Ativos</CardTitle>
            <Check className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {consentRecords.filter(r => r.status === "active").length}
            </div>
            <p className="text-xs text-muted-foreground">
              {((consentRecords.filter(r => r.status === "active").length / consentRecords.length) * 100).toFixed(1)}% do total
            </p>
          </CardContent>
        </Card>

        <Card className="ml-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Consentimentos Revogados</CardTitle>
            <X className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {consentRecords.filter(r => r.status === "revoked").length}
            </div>
            <p className="text-xs text-muted-foreground">
              {((consentRecords.filter(r => r.status === "revoked").length / consentRecords.length) * 100).toFixed(1)}% do total
            </p>
          </CardContent>
        </Card>

        <Card className="ml-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Solicitações Pendentes</CardTitle>
            <AlertTriangle className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">
              {dataRequests.filter(r => r.status === "pending").length}
            </div>
            <p className="text-xs text-muted-foreground">
              Requerem atenção imediata
            </p>
          </CardContent>
        </Card>

        <Card className="ml-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Auditoria de Hoje</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {auditLog.filter(log => {
                const today = new Date();
                const logDate = new Date(log.timestamp);
                return logDate.toDateString() === today.toDateString();
              }).length}
            </div>
            <p className="text-xs text-muted-foreground">
              Ações registradas hoje
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview" data-testid="tab-overview">Visão Geral</TabsTrigger>
          <TabsTrigger value="consents" data-testid="tab-consents">Consentimentos</TabsTrigger>
          <TabsTrigger value="requests" data-testid="tab-requests">Solicitações</TabsTrigger>
          <TabsTrigger value="audit" data-testid="tab-audit">Auditoria</TabsTrigger>
          <TabsTrigger value="policies" data-testid="tab-policies">Políticas</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="ml-shadow">
              <CardHeader>
                <CardTitle>Status de Conformidade</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Política de Privacidade</span>
                  <Badge className="bg-green-100 text-green-800">Atualizada</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Termos de Uso</span>
                  <Badge className="bg-green-100 text-green-800">Atualizada</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Centro de Preferências</span>
                  <Badge className="bg-green-100 text-green-800">Funcional</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Relatórios de Auditoria</span>
                  <Badge className="bg-yellow-100 text-yellow-800">Pendente</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="ml-shadow">
              <CardHeader>
                <CardTitle>Métricas de Consentimento</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Taxa de Aceitação Email</span>
                    <span className="font-medium">85%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: "85%" }} />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Taxa de Aceitação SMS</span>
                    <span className="font-medium">45%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-yellow-500 h-2 rounded-full" style={{ width: "45%" }} />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Taxa de Aceitação LinkedIn</span>
                    <span className="font-medium">70%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: "70%" }} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Consents Tab */}
        <TabsContent value="consents" className="space-y-6">
          <Card className="ml-shadow">
            <CardHeader>
              <CardTitle>Registro de Consentimentos</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Contato</TableHead>
                    <TableHead>Canais Autorizados</TableHead>
                    <TableHead>Data</TableHead>
                    <TableHead>Origem</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-[140px]">Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {consentRecords.map((record) => (
                    <TableRow key={record.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{record.contactName}</p>
                          <p className="text-sm text-muted-foreground">{record.contactEmail}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">{getConsentChannels(record.channels)}</div>
                      </TableCell>
                      <TableCell>
                        {format(record.consentDate, "dd/MM/yyyy", { locale: ptBR })}
                      </TableCell>
                      <TableCell>{record.source}</TableCell>
                      <TableCell>{getStatusBadge(record.status)}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleExportData(record.contactEmail)}
                            data-testid={`button-export-${record.id}`}
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleDeleteData(record.contactEmail)}
                            data-testid={`button-delete-${record.id}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Requests Tab */}
        <TabsContent value="requests" className="space-y-6">
          <Card className="ml-shadow">
            <CardHeader>
              <CardTitle>Solicitações de Dados</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tipo</TableHead>
                    <TableHead>Contato</TableHead>
                    <TableHead>Data da Solicitação</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Descrição</TableHead>
                    <TableHead className="w-[120px]">Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {dataRequests.map((request) => (
                    <TableRow key={request.id}>
                      <TableCell>{getRequestTypeBadge(request.type)}</TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{request.contactName}</p>
                          <p className="text-sm text-muted-foreground">{request.contactEmail}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        {format(request.requestDate, "dd/MM/yyyy", { locale: ptBR })}
                      </TableCell>
                      <TableCell>{getStatusBadge(request.status)}</TableCell>
                      <TableCell className="max-w-xs truncate">{request.description}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm" data-testid={`button-process-${request.id}`}>
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Audit Tab */}
        <TabsContent value="audit" className="space-y-6">
          <Card className="ml-shadow">
            <CardHeader>
              <CardTitle>Log de Auditoria</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Ação</TableHead>
                    <TableHead>Usuário</TableHead>
                    <TableHead>Contato Afetado</TableHead>
                    <TableHead>Data/Hora</TableHead>
                    <TableHead>Detalhes</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {auditLog.map((log) => (
                    <TableRow key={log.id}>
                      <TableCell className="font-medium">{log.action}</TableCell>
                      <TableCell>{log.user}</TableCell>
                      <TableCell>{log.contactEmail}</TableCell>
                      <TableCell>
                        {format(log.timestamp, "dd/MM/yyyy HH:mm", { locale: ptBR })}
                      </TableCell>
                      <TableCell className="max-w-xs truncate">{log.details}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Policies Tab */}
        <TabsContent value="policies" className="space-y-6">
          <div className="grid grid-cols-1 gap-6">
            <Card className="ml-shadow">
              <CardHeader>
                <CardTitle>Políticas Ativas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border border-border rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium">Política de Privacidade</h4>
                    <Badge className="bg-green-100 text-green-800">v2.1</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    Define como coletamos, usamos e protegemos os dados pessoais dos usuários.
                  </p>
                  <div className="flex justify-between items-center text-xs text-muted-foreground">
                    <span>Vigente desde: 01/01/2024</span>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-1" />
                        Visualizar
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4 mr-1" />
                        Editar
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="border border-border rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium">Termos de Uso</h4>
                    <Badge className="bg-green-100 text-green-800">v1.3</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    Estabelece as condições de uso da plataforma e responsabilidades dos usuários.
                  </p>
                  <div className="flex justify-between items-center text-xs text-muted-foreground">
                    <span>Vigente desde: 15/12/2023</span>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-1" />
                        Visualizar
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4 mr-1" />
                        Editar
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="border border-border rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium">Política de Cookies</h4>
                    <Badge className="bg-green-100 text-green-800">v1.0</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    Explica o uso de cookies e tecnologias similares em nossa plataforma.
                  </p>
                  <div className="flex justify-between items-center text-xs text-muted-foreground">
                    <span>Vigente desde: 20/11/2023</span>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-1" />
                        Visualizar
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4 mr-1" />
                        Editar
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
