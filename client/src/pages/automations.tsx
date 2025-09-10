import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Plus, Search, Bot, Mail, MessageSquare, Clock, Play, Pause, Edit, Trash2, FileText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertTemplateSchema, insertAutomationSequenceSchema, type Template, type InsertTemplate, type AutomationSequence, type InsertAutomationSequence } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Automations() {
  const [isCreateTemplateModalOpen, setIsCreateTemplateModalOpen] = useState(false);
  const [isCreateSequenceModalOpen, setIsCreateSequenceModalOpen] = useState(false);
  const { toast } = useToast();

  const templateForm = useForm<InsertTemplate>({
    resolver: zodResolver(insertTemplateSchema),
    defaultValues: {
      name: "",
      type: "email",
      subject: "",
      content: "",
      variables: [],
      isActive: true,
    },
  });

  const sequenceForm = useForm<InsertAutomationSequence>({
    resolver: zodResolver(insertAutomationSequenceSchema),
    defaultValues: {
      name: "",
      description: "",
      trigger: "manual",
      steps: [],
      isActive: true,
    },
  });

  const { data: templates, isLoading: templatesLoading } = useQuery<Template[]>({
    queryKey: ["/api/templates"],
  });

  const { data: sequences, isLoading: sequencesLoading } = useQuery<AutomationSequence[]>({
    queryKey: ["/api/automation-sequences"],
  });

  const createTemplateMutation = useMutation({
    mutationFn: async (data: InsertTemplate) => {
      const response = await apiRequest("POST", "/api/templates", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/templates"] });
      setIsCreateTemplateModalOpen(false);
      templateForm.reset();
      toast({
        title: "Template criado",
        description: "O template foi criado com sucesso.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Erro ao criar template",
        description: error.message || "Ocorreu um erro ao criar o template.",
        variant: "destructive",
      });
    },
  });

  const createSequenceMutation = useMutation({
    mutationFn: async (data: InsertAutomationSequence) => {
      const response = await apiRequest("POST", "/api/automation-sequences", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/automation-sequences"] });
      setIsCreateSequenceModalOpen(false);
      sequenceForm.reset();
      toast({
        title: "Sequência criada",
        description: "A sequência de automação foi criada com sucesso.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Erro ao criar sequência",
        description: error.message || "Ocorreu um erro ao criar a sequência.",
        variant: "destructive",
      });
    },
  });

  const onSubmitTemplate = (data: InsertTemplate) => {
    // Extract variables from content
    const variables = data.content.match(/\{\{(\w+)\}\}/g)?.map(match => match.replace(/\{\{|\}\}/g, '')) || [];
    const templateData = { ...data, variables };
    createTemplateMutation.mutate(templateData);
  };

  const onSubmitSequence = (data: InsertAutomationSequence) => {
    createSequenceMutation.mutate(data);
  };

  const getTypeBadge = (type: string) => {
    const typeMap = {
      email: { label: "Email", className: "bg-blue-100 text-blue-800", icon: Mail },
      sms: { label: "SMS", className: "bg-green-100 text-green-800", icon: MessageSquare },
      linkedin: { label: "LinkedIn", className: "bg-purple-100 text-purple-800", icon: MessageSquare },
    };
    const config = typeMap[type as keyof typeof typeMap] || typeMap.email;
    const Icon = config.icon;
    return (
      <Badge className={config.className}>
        <Icon className="h-3 w-3 mr-1" />
        {config.label}
      </Badge>
    );
  };

  const getTriggerBadge = (trigger: string) => {
    const triggerMap = {
      manual: { label: "Manual", className: "bg-gray-100 text-gray-800" },
      signal_type: { label: "Sinal", className: "bg-yellow-100 text-yellow-800" },
      event: { label: "Evento", className: "ml-yellow text-black" },
    };
    const config = triggerMap[trigger as keyof typeof triggerMap] || triggerMap.manual;
    return <Badge className={config.className}>{config.label}</Badge>;
  };

  if (templatesLoading || sequencesLoading) {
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
    <div className="flex-1 overflow-auto p-6 space-y-6" data-testid="page-automations">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Automações</h2>
      </div>

      <Tabs defaultValue="templates" className="space-y-6">
        <TabsList>
          <TabsTrigger value="templates" data-testid="tab-templates">Templates</TabsTrigger>
          <TabsTrigger value="sequences" data-testid="tab-sequences">Sequências</TabsTrigger>
        </TabsList>

        {/* Templates Tab */}
        <TabsContent value="templates" className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground">Templates de Mensagens</h3>
            <Dialog open={isCreateTemplateModalOpen} onOpenChange={setIsCreateTemplateModalOpen}>
              <DialogTrigger asChild>
                <Button className="ml-yellow text-black" data-testid="button-create-template">
                  <Plus className="h-4 w-4 mr-2" />
                  Novo Template
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl" data-testid="modal-create-template">
                <DialogHeader>
                  <DialogTitle>Criar Novo Template</DialogTitle>
                </DialogHeader>
                <Form {...templateForm}>
                  <form onSubmit={templateForm.handleSubmit(onSubmitTemplate)} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={templateForm.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Nome do Template</FormLabel>
                            <FormControl>
                              <Input {...field} data-testid="input-template-name" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={templateForm.control}
                        name="type"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Tipo</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger data-testid="select-template-type">
                                  <SelectValue />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="email">Email</SelectItem>
                                <SelectItem value="sms">SMS</SelectItem>
                                <SelectItem value="linkedin">LinkedIn</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    {templateForm.watch("type") === "email" && (
                      <FormField
                        control={templateForm.control}
                        name="subject"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Assunto</FormLabel>
                            <FormControl>
                              <Input {...field} data-testid="input-template-subject" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    )}

                    <FormField
                      control={templateForm.control}
                      name="content"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Conteúdo</FormLabel>
                          <FormControl>
                            <Textarea 
                              {...field} 
                              rows={8} 
                              placeholder="Use {{nome}}, {{empresa}}, {{evento}} para variáveis dinâmicas"
                              data-testid="textarea-template-content" 
                            />
                          </FormControl>
                          <FormMessage />
                          <p className="text-sm text-muted-foreground">
                            Use duplas chaves para variáveis: {`{{nome}}`}, {`{{empresa}}`}, {`{{evento}}`}
                          </p>
                        </FormItem>
                      )}
                    />

                    <div className="flex justify-end space-x-3 pt-4">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setIsCreateTemplateModalOpen(false)}
                        data-testid="button-cancel-template"
                      >
                        Cancelar
                      </Button>
                      <Button
                        type="submit"
                        className="ml-yellow text-black"
                        disabled={createTemplateMutation.isPending}
                        data-testid="button-save-template"
                      >
                        {createTemplateMutation.isPending ? "Salvando..." : "Salvar"}
                      </Button>
                    </div>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>
          </div>

          <Card className="ml-shadow">
            <CardContent className="p-0">
              {!templates || templates.length === 0 ? (
                <div className="text-center py-12">
                  <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">Nenhum template encontrado</h3>
                  <p className="text-muted-foreground mb-4">
                    Comece criando seu primeiro template de mensagem.
                  </p>
                  <Button
                    className="ml-yellow text-black"
                    onClick={() => setIsCreateTemplateModalOpen(true)}
                    data-testid="button-create-first-template"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Criar Primeiro Template
                  </Button>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nome</TableHead>
                      <TableHead>Tipo</TableHead>
                      <TableHead>Variáveis</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="w-[120px]">Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {templates.map((template) => (
                      <TableRow key={template.id} className="hover:bg-accent group">
                        <TableCell>
                          <div>
                            <p className="font-medium text-foreground">{template.name}</p>
                            {template.subject && (
                              <p className="text-sm text-muted-foreground">{template.subject}</p>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>{getTypeBadge(template.type)}</TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1">
                            {template.variables.slice(0, 3).map((variable) => (
                              <Badge key={variable} variant="outline" className="text-xs">
                                {`{{${variable}}}`}
                              </Badge>
                            ))}
                            {template.variables.length > 3 && (
                              <Badge variant="outline" className="text-xs">
                                +{template.variables.length - 3}
                              </Badge>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={template.isActive ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"}>
                            {template.isActive ? "Ativo" : "Inativo"}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button variant="ghost" size="icon" className="h-8 w-8" data-testid={`button-edit-template-${template.id}`}>
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive" data-testid={`button-delete-template-${template.id}`}>
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Sequences Tab */}
        <TabsContent value="sequences" className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground">Sequências de Automação</h3>
            <Dialog open={isCreateSequenceModalOpen} onOpenChange={setIsCreateSequenceModalOpen}>
              <DialogTrigger asChild>
                <Button className="ml-yellow text-black" data-testid="button-create-sequence">
                  <Plus className="h-4 w-4 mr-2" />
                  Nova Sequência
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl" data-testid="modal-create-sequence">
                <DialogHeader>
                  <DialogTitle>Criar Nova Sequência</DialogTitle>
                </DialogHeader>
                <Form {...sequenceForm}>
                  <form onSubmit={sequenceForm.handleSubmit(onSubmitSequence)} className="space-y-4">
                    <FormField
                      control={sequenceForm.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nome da Sequência</FormLabel>
                          <FormControl>
                            <Input {...field} data-testid="input-sequence-name" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={sequenceForm.control}
                      name="description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Descrição</FormLabel>
                          <FormControl>
                            <Textarea {...field} rows={3} data-testid="textarea-sequence-description" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={sequenceForm.control}
                      name="trigger"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Gatilho</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-sequence-trigger">
                                <SelectValue />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="manual">Manual</SelectItem>
                              <SelectItem value="signal_type">Tipo de Sinal</SelectItem>
                              <SelectItem value="event">Evento</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="bg-muted/50 rounded-lg p-4">
                      <h4 className="font-medium text-foreground mb-2">Configuração de Etapas</h4>
                      <p className="text-sm text-muted-foreground">
                        As etapas da sequência serão configuradas após a criação usando o editor visual.
                      </p>
                    </div>

                    <div className="flex justify-end space-x-3 pt-4">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setIsCreateSequenceModalOpen(false)}
                        data-testid="button-cancel-sequence"
                      >
                        Cancelar
                      </Button>
                      <Button
                        type="submit"
                        className="ml-yellow text-black"
                        disabled={createSequenceMutation.isPending}
                        data-testid="button-save-sequence"
                      >
                        {createSequenceMutation.isPending ? "Salvando..." : "Salvar"}
                      </Button>
                    </div>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>
          </div>

          <Card className="ml-shadow">
            <CardContent className="p-0">
              {!sequences || sequences.length === 0 ? (
                <div className="text-center py-12">
                  <Bot className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">Nenhuma sequência encontrada</h3>
                  <p className="text-muted-foreground mb-4">
                    Comece criando sua primeira sequência de automação.
                  </p>
                  <Button
                    className="ml-yellow text-black"
                    onClick={() => setIsCreateSequenceModalOpen(true)}
                    data-testid="button-create-first-sequence"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Criar Primeira Sequência
                  </Button>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nome</TableHead>
                      <TableHead>Gatilho</TableHead>
                      <TableHead>Etapas</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="w-[140px]">Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {sequences.map((sequence) => (
                      <TableRow key={sequence.id} className="hover:bg-accent group">
                        <TableCell>
                          <div>
                            <p className="font-medium text-foreground">{sequence.name}</p>
                            {sequence.description && (
                              <p className="text-sm text-muted-foreground">{sequence.description}</p>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>{getTriggerBadge(sequence.trigger)}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <span className="text-sm">{sequence.steps.length} etapa{sequence.steps.length !== 1 ? "s" : ""}</span>
                            {sequence.steps.length > 0 && (
                              <div className="flex space-x-1">
                                {sequence.steps.slice(0, 3).map((step, index) => {
                                  const Icon = step.type === "email" ? Mail : 
                                             step.type === "sms" ? MessageSquare : 
                                             step.type === "linkedin" ? MessageSquare : Clock;
                                  return (
                                    <div key={index} className="w-6 h-6 rounded-full bg-muted flex items-center justify-center">
                                      <Icon className="h-3 w-3" />
                                    </div>
                                  );
                                })}
                                {sequence.steps.length > 3 && (
                                  <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center">
                                    <span className="text-xs">+{sequence.steps.length - 3}</span>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={sequence.isActive ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"}>
                            {sequence.isActive ? "Ativa" : "Inativa"}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button variant="ghost" size="icon" className="h-8 w-8" data-testid={`button-edit-sequence-${sequence.id}`}>
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="h-8 w-8"
                              data-testid={`button-toggle-sequence-${sequence.id}`}
                            >
                              {sequence.isActive ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive" data-testid={`button-delete-sequence-${sequence.id}`}>
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
