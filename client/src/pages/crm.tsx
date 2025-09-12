import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { ArrowLeft, Users, Newspaper, Image, MessageSquare, Building2, Mail, Phone, Calendar, ExternalLink } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { type AccountWithContacts, type News, type Media, type Communication } from "@shared/schema";

export default function CRM() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState("overview");

  const { data: account, isLoading: accountLoading } = useQuery<AccountWithContacts>({
    queryKey: ["/api/accounts", id],
    queryFn: async () => {
      const response = await fetch(`/api/accounts/${id}`);
      if (!response.ok) throw new Error("Failed to fetch account");
      return response.json();
    },
    enabled: !!id,
  });

  const { data: news } = useQuery<News[]>({
    queryKey: ["/api/news", { accountId: id }],
    queryFn: async () => {
      const response = await fetch(`/api/news?accountId=${id}`);
      if (!response.ok) throw new Error("Failed to fetch news");
      return response.json();
    },
    enabled: !!id,
  });

  const { data: media } = useQuery<Media[]>({
    queryKey: ["/api/media", { accountId: id }],
    queryFn: async () => {
      const response = await fetch(`/api/media?accountId=${id}`);
      if (!response.ok) throw new Error("Failed to fetch media");
      return response.json();
    },
    enabled: !!id,
  });

  const { data: communications } = useQuery<Communication[]>({
    queryKey: ["/api/communications", { accountId: id }],
    queryFn: async () => {
      const response = await fetch(`/api/communications?accountId=${id}`);
      if (!response.ok) throw new Error("Failed to fetch communications");
      return response.json();
    },
    enabled: !!id,
  });

  if (accountLoading) {
    return (
      <div className="flex-1 overflow-auto p-6">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-muted rounded w-64"></div>
          <div className="h-32 bg-card rounded-lg"></div>
        </div>
      </div>
    );
  }

  if (!account) {
    return (
      <div className="flex-1 overflow-auto p-6">
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-foreground mb-2">Conta não encontrada</h2>
          <p className="text-muted-foreground mb-4">A conta solicitada não existe ou foi removida.</p>
          <Link href="/accounts">
            <Button>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Voltar para Contas
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const getRoleBadge = (role: string) => {
    const roleMap = {
      decisor: { label: "Decisor", className: "ml-yellow text-black" },
      influenciador: { label: "Influenciador", className: "bg-blue-100 text-blue-800" },
    };
    const config = roleMap[role as keyof typeof roleMap] || roleMap.influenciador;
    return <Badge className={config.className}>{config.label}</Badge>;
  };

  const getCommunicationIcon = (type: string) => {
    switch (type) {
      case "email":
        return <Mail className="h-4 w-4" />;
      case "call":
        return <Phone className="h-4 w-4" />;
      case "meeting":
        return <Calendar className="h-4 w-4" />;
      default:
        return <MessageSquare className="h-4 w-4" />;
    }
  };

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case "linkedin":
        return "💼";
      case "twitter":
        return "🐦";
      case "facebook":
        return "📘";
      case "youtube":
        return "📺";
      case "blog":
        return "📝";
      default:
        return "🌐";
    }
  };

  return (
    <div className="flex-1 overflow-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link href="/accounts">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-semibold text-lg">
                {account.name.split(' ').map(word => word[0]).join('').slice(0, 2)}
              </span>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">{account.name}</h1>
              <p className="text-muted-foreground">{account.cnpj} • {account.sector}</p>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Badge className="bg-green-100 text-green-800">{account.status}</Badge>
          <Badge className="bg-blue-100 text-blue-800">{account.icp}</Badge>
          <Badge className="bg-purple-100 text-purple-800">{account.potential}</Badge>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview" className="flex items-center space-x-2">
            <Building2 className="h-4 w-4" />
            <span>Visão Geral</span>
          </TabsTrigger>
          <TabsTrigger value="news" className="flex items-center space-x-2">
            <Newspaper className="h-4 w-4" />
            <span>Notícias</span>
          </TabsTrigger>
          <TabsTrigger value="media" className="flex items-center space-x-2">
            <Image className="h-4 w-4" />
            <span>Mídia</span>
          </TabsTrigger>
          <TabsTrigger value="communications" className="flex items-center space-x-2">
            <MessageSquare className="h-4 w-4" />
            <span>Comunicações</span>
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Contacts Section */}
            <Card className="ml-shadow">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="h-5 w-5" />
                  <span>Contatos ({account.contacts?.length || 0})</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {account.contacts && account.contacts.length > 0 ? (
                  account.contacts.map((contact) => (
                    <div key={contact.id} className="flex items-center space-x-3 p-3 rounded-lg border">
                      <Avatar>
                        <AvatarFallback>
                          {contact.name.split(' ').map(word => word[0]).join('').slice(0, 2)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="font-medium">{contact.name}</p>
                        <p className="text-sm text-muted-foreground">{contact.email}</p>
                        <div className="flex items-center space-x-2 mt-1">
                          {getRoleBadge(contact.role)}
                          {contact.department && (
                            <Badge variant="outline">{contact.department}</Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-muted-foreground text-center py-4">Nenhum contato encontrado</p>
                )}
              </CardContent>
            </Card>

            {/* Account Details */}
            <Card className="ml-shadow">
              <CardHeader>
                <CardTitle>Detalhes da Conta</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Setor</label>
                  <p>{account.sector}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Porte</label>
                  <p>{account.size}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Website</label>
                  <p>
                    {account.website ? (
                      <a href={account.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                        {account.website}
                      </a>
                    ) : (
                      "Não informado"
                    )}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Descrição</label>
                  <p>{account.description || "Não informado"}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* News Tab */}
        <TabsContent value="news" className="space-y-6">
          <Card className="ml-shadow">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Newspaper className="h-5 w-5" />
                <span>Notícias ({news?.length || 0})</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {news && news.length > 0 ? (
                <div className="space-y-4">
                  {news.map((item) => (
                    <div key={item.id} className="p-4 border rounded-lg">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold">{item.title}</h3>
                          <p className="text-sm text-muted-foreground mt-1">{item.content}</p>
                          <div className="flex items-center space-x-2 mt-2">
                            <Badge variant="outline">{item.source}</Badge>
                            <Badge variant="outline">{item.type}</Badge>
                            {item.publishedAt && (
                              <span className="text-xs text-muted-foreground">
                                {new Date(item.publishedAt).toLocaleDateString()}
                              </span>
                            )}
                          </div>
                        </div>
                        {item.url && (
                          <Button variant="ghost" size="icon" asChild>
                            <a href={item.url} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="h-4 w-4" />
                            </a>
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground text-center py-8">Nenhuma notícia encontrada</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Media Tab */}
        <TabsContent value="media" className="space-y-6">
          <Card className="ml-shadow">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Image className="h-5 w-5" />
                <span>Mídia ({media?.length || 0})</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {media && media.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {media.map((item) => (
                    <div key={item.id} className="p-4 border rounded-lg">
                      <div className="aspect-video bg-muted rounded-lg mb-3 flex items-center justify-center">
                        <span className="text-2xl">{getPlatformIcon(item.platform)}</span>
                      </div>
                      <h3 className="font-semibold text-sm">{item.title}</h3>
                      <p className="text-xs text-muted-foreground mt-1">{item.description}</p>
                      <div className="flex items-center justify-between mt-2">
                        <Badge variant="outline">{item.platform}</Badge>
                        <Badge variant="outline">{item.type}</Badge>
                      </div>
                      {item.url && (
                        <Button variant="ghost" size="sm" className="w-full mt-2" asChild>
                          <a href={item.url} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="h-3 w-3 mr-1" />
                            Ver
                          </a>
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground text-center py-8">Nenhum conteúdo de mídia encontrado</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Communications Tab */}
        <TabsContent value="communications" className="space-y-6">
          <Card className="ml-shadow">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MessageSquare className="h-5 w-5" />
                <span>Histórico de Comunicações ({communications?.length || 0})</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {communications && communications.length > 0 ? (
                <div className="space-y-4">
                  {communications.map((item) => (
                    <div key={item.id} className="p-4 border rounded-lg">
                      <div className="flex items-start space-x-3">
                        <div className="p-2 bg-muted rounded-lg">
                          {getCommunicationIcon(item.type)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2">
                            <Badge variant="outline">{item.type}</Badge>
                            <Badge variant="outline">{item.direction}</Badge>
                            <Badge variant="outline">{item.status}</Badge>
                          </div>
                          {item.subject && (
                            <h3 className="font-semibold mt-1">{item.subject}</h3>
                          )}
                          {item.content && (
                            <p className="text-sm text-muted-foreground mt-1">{item.content}</p>
                          )}
                          <p className="text-xs text-muted-foreground mt-2">
                            {new Date(item.createdAt).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground text-center py-8">Nenhuma comunicação encontrada</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}