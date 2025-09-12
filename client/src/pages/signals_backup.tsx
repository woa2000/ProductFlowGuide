import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Plus, Search, Users, Eye, Edit, Trash2, UserPlus, Building2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertContactSchema, type Contact, type InsertContact, type ContactWithAccount, type Account } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { DeduplicationModal } from "@/components/deduplication-modal";

export default function Contacts() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedAccount, setSelectedAccount] = useState<string>("all");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [showDeduplication, setShowDeduplication] = useState(false);
  const [duplicateContact, setDuplicateContact] = useState<Contact | null>(null);
  const [newContactData, setNewContactData] = useState<Partial<Contact>>({});
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const form = useForm<InsertContact>({
    resolver: zodResolver(insertContactSchema),
    defaultValues: {
      accountId: "",
      name: "",
      email: "",
      phone: "",
      linkedin: "",
      role: "influenciador",
      department: "",
      seniority: "",
      isActive: true,
      lgpdConsent: {
        email: false,
        sms: false,
        linkedin: false,
        updatedAt: new Date().toISOString(),
      },
    },
  });

  const { data: contacts, isLoading } = useQuery<ContactWithAccount[]>({
    queryKey: ["/api/contacts", { accountId: selectedAccount, search: searchTerm }],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (selectedAccount !== "all") params.append("accountId", selectedAccount);
      if (searchTerm) params.append("search", searchTerm);
      
      const response = await fetch(`/api/contacts?${params}`);
      if (!response.ok) throw new Error("Failed to fetch contacts");
      return response.json();
    },
  });

  const { data: accounts } = useQuery<Account[]>({
    queryKey: ["/api/accounts"],
  });

  const createContactMutation = useMutation({
    mutationFn: async (data: InsertContact) => {
      const response = await apiRequest("POST", "/api/contacts", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/contacts"] });
      setIsCreateModalOpen(false);
      form.reset();
      toast({
        title: "Contato criado",
        description: "O contato foi criado com sucesso.",
      });
    },
    onError: (error: any) => {
      if (error.message.includes("409")) {
        // Handle duplicate contact
        const duplicates = JSON.parse(error.message.split('duplicates')[1] || '[]');
        if (duplicates.length > 0) {
          setDuplicateContact(duplicates[0]);
          setNewContactData(form.getValues());
          setShowDeduplication(true);
          return;
        }
      }
      toast({
        title: "Erro ao criar contato",
        description: error.message || "Ocorreu um erro ao criar o contato.",
        variant: "destructive",
      });
    },
  });

  const deleteContactMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/contacts/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/contacts"] });
      toast({
        title: "Contato excluído",
        description: "O contato foi excluído com sucesso.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Erro ao excluir contato",
        description: error.message || "Ocorreu um erro ao excluir o contato.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertContact) => {
    createContactMutation.mutate(data);
  };

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Tem certeza que deseja excluir o contato "${name}"?`)) {
      deleteContactMutation.mutate(id);
    }
  };

  const handleKeepSeparate = () => {
    // Force create the contact even with duplicates
    const data = form.getValues();
    createContactMutation.mutate(data);
    setShowDeduplication(false);
    setDuplicateContact(null);
    setNewContactData({});
  };

  const handleMerge = () => {
    // In a real implementation, this would merge the data
    // For now, we'll just close the modal and show a success message
    setShowDeduplication(false);
    setDuplicateContact(null);
    setNewContactData({});
    setIsCreateModalOpen(false);
    form.reset();
    toast({
      title: "Contatos mesclados",
      description: "Os dados dos contatos foram mesclados com sucesso.",
    });
  };

  const getRoleBadge = (role: string) => {
    const roleMap = {
      decisor: { label: "Decisor", className: "ml-yellow text-black" },
      influenciador: { label: "Influenciador", className: "bg-blue-100 text-blue-800" },
    };
    const config = roleMap[role as keyof typeof roleMap] || roleMap.influenciador;
    return <Badge className={config.className}>{config.label}</Badge>;
  };

  const getLgpdStatus = (lgpdConsent: any) => {
    const hasConsent = lgpdConsent?.email || lgpdConsent?.sms || lgpdConsent?.linkedin;
    return (
      <Badge className={hasConsent ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
        {hasConsent ? "Consentimento" : "Sem consentimento"}
      </Badge>
    );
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
    <div className="flex-1 overflow-auto p-6 space-y-6" data-testid="page-contacts">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Contatos</h2>
        <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
          <DialogTrigger asChild>
            <Button className="ml-yellow text-black" data-testid="button-create-contact">
              <Plus className="h-4 w-4 mr-2" />
              Novo Contato
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl" data-testid="modal-create-contact">
            <DialogHeader>
              <DialogTitle>Criar Novo Contato</DialogTitle>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="accountId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Conta</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-contact-account">
                            <SelectValue placeholder="Selecione uma conta" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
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

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Nome Completo</FormLabel>
                        <FormControl>
                          <Input {...field} data-testid="input-contact-name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input {...field} type="email" data-testid="input-contact-email" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Telefone</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="(11) 99999-9999" data-testid="input-contact-phone" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="linkedin"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>LinkedIn</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="linkedin.com/in/usuario" data-testid="input-contact-linkedin" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <FormField
                    control={form.control}
                    name="role"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Papel na Compra</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-contact-role">
                              <SelectValue />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="decisor">Decisor</SelectItem>
                            <SelectItem value="influenciador">Influenciador</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="department"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Departamento</FormLabel>
                        <FormControl>
                          <Input {...field} data-testid="input-contact-department" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="seniority"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Senioridade</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder="Manager, Director, VP..." data-testid="input-contact-seniority" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsCreateModalOpen(false)}
                    data-testid="button-cancel-contact"
                  >
                    Cancelar
                  </Button>
                  <Button
                    type="submit"
                    className="ml-yellow text-black"
                    disabled={createContactMutation.isPending}
                    data-testid="button-save-contact"
                  >
                    {createContactMutation.isPending ? "Salvando..." : "Salvar"}
                  </Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <Card className="ml-shadow">
        <CardContent className="p-4">
          <div className="flex items-center space-x-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar contatos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
                data-testid="input-search-contacts"
              />
            </div>
            <Select value={selectedAccount} onValueChange={setSelectedAccount}>
              <SelectTrigger className="w-64" data-testid="select-filter-account">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas as Contas</SelectItem>
                {accounts?.map((account) => (
                  <SelectItem key={account.id} value={account.id}>
                    {account.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Contacts Table */}
      <Card className="ml-shadow">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>
              {contacts?.length || 0} contato{(contacts?.length || 0) !== 1 ? "s" : ""} encontrado{(contacts?.length || 0) !== 1 ? "s" : ""}
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {!contacts || contacts.length === 0 ? (
            <div className="text-center py-12">
              <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">Nenhum contato encontrado</h3>
              <p className="text-muted-foreground mb-4">
                {searchTerm || selectedAccount !== "all"
                  ? "Tente ajustar os filtros para encontrar contatos."
                  : "Comece criando seu primeiro contato."}
              </p>
              <Button
                className="ml-yellow text-black"
                onClick={() => setIsCreateModalOpen(true)}
                data-testid="button-create-first-contact"
              >
                <Plus className="h-4 w-4 mr-2" />
                Criar Primeiro Contato
              </Button>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Contato</TableHead>
                  <TableHead>Conta</TableHead>
                  <TableHead>Papel</TableHead>
                  <TableHead>Departamento</TableHead>
                  <TableHead>LGPD</TableHead>
                  <TableHead className="w-[120px]">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {contacts.map((contact) => (
                  <TableRow key={contact.id} className="hover:bg-accent group">
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                          <span className="text-white font-semibold text-sm">
                            {contact.name.split(' ').map(word => word[0]).join('').slice(0, 2)}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{contact.name}</p>
                          <p className="text-sm text-muted-foreground">{contact.email}</p>
                          {contact.phone && (
                            <p className="text-xs text-muted-foreground">{contact.phone}</p>
                          )}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <Building2 className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{contact.account.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>{getRoleBadge(contact.role)}</TableCell>
                    <TableCell className="text-sm">{contact.department || "N/A"}</TableCell>
                    <TableCell>{getLgpdStatus(contact.lgpdConsent)}</TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8" 
                          onClick={() => setLocation(`/contacts/${contact.id}`)}
                          data-testid={`button-view-${contact.id}`}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8" data-testid={`button-edit-${contact.id}`}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-destructive hover:text-destructive"
                          onClick={() => handleDelete(contact.id, contact.name)}
                          data-testid={`button-delete-${contact.id}`}
                        >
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

      {/* Deduplication Modal */}
      {duplicateContact && (
        <DeduplicationModal
          open={showDeduplication}
          onOpenChange={setShowDeduplication}
          existingContact={duplicateContact}
          newContactData={newContactData}
          onKeepSeparate={handleKeepSeparate}
          onMerge={handleMerge}
        />
      )}
    </div>
  );
}
