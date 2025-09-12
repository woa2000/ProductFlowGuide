import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams, useLocation } from "wouter";
import { ArrowLeft, Mail, Phone, Linkedin, Instagram, Calendar, MapPin, Users, Edit, MessageSquare, UserPlus, Building2, GraduationCap, Briefcase, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { type ContactDetails } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";

export default function ContactDetails() {
  const { id } = useParams<{ id: string }>();
  const [, setLocation] = useLocation();

  const { data: contact, isLoading, error } = useQuery<ContactDetails>({
    queryKey: ["/api/contacts", id],
    queryFn: async () => {
      const response = await fetch(`/api/contacts/${id}`);
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("Contato não encontrado");
        }
        throw new Error("Erro ao carregar contato");
      }
      return response.json();
    },
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="flex-1 overflow-auto p-6">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-muted rounded w-64"></div>
          <div className="h-48 bg-card rounded-lg"></div>
          <div className="h-96 bg-card rounded-lg"></div>
        </div>
      </div>
    );
  }

  if (error || !contact) {
    return (
      <div className="flex-1 overflow-auto p-6">
        <div className="flex items-center space-x-2 mb-6">
          <Button variant="ghost" size="sm" onClick={() => setLocation("/contacts")}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Voltar
          </Button>
        </div>
        <div className="text-center py-12">
          <h3 className="text-lg font-medium text-foreground mb-2">Contato não encontrado</h3>
          <p className="text-muted-foreground mb-4">
            O contato que você está procurando não existe ou foi removido.
          </p>
          <Button onClick={() => setLocation("/contacts")}>
            Voltar para Contatos
          </Button>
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

  const getLgpdStatus = (lgpdConsent: any) => {
    const hasConsent = lgpdConsent?.email || lgpdConsent?.sms || lgpdConsent?.linkedin;
    return (
      <Badge className={hasConsent ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
        {hasConsent ? "Consentimento" : "Sem consentimento"}
      </Badge>
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const getEngagementTotal = (engagement: any) => {
    return (engagement.likes || 0) + (engagement.comments || 0) + (engagement.shares || 0);
  };

  return (
    <div className="flex-1 overflow-auto p-6 space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center space-x-2">
        <Button variant="ghost" size="sm" onClick={() => setLocation("/contacts")}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Voltar
        </Button>
        <Separator orientation="vertical" className="h-4" />
        <span className="text-muted-foreground">Contatos</span>
        <span className="text-muted-foreground">›</span>
        <span className="font-medium">{contact.name}</span>
      </div>

      {/* Header do Contato */}
      <Card className="ml-shadow">
        <CardContent className="p-6">
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-4">
              <Avatar className="w-20 h-20">
                <AvatarImage src={contact.profile?.profilePicture} />
                <AvatarFallback className="text-lg">
                  {contact.name.split(' ').map(word => word[0]).join('').slice(0, 2)}
                </AvatarFallback>
              </Avatar>
              <div className="space-y-2">
                <div>
                  <h1 className="text-2xl font-bold text-foreground">{contact.name}</h1>
                  <p className="text-lg text-muted-foreground">{contact.seniority}</p>
                </div>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Building2 className="h-4 w-4" />
                    <span>{contact.account.name}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{contact.currentJob?.timeInCompany}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Briefcase className="h-4 w-4" />
                    <span>{contact.currentJob?.timeInCurrentRole} no cargo atual</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {getRoleBadge(contact.role)}
                  {getLgpdStatus(contact.lgpdConsent)}
                  {contact.currentJob?.teamSize && (
                    <Badge variant="outline">
                      <Users className="h-3 w-3 mr-1" />
                      Equipe de {contact.currentJob.teamSize}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Edit className="h-4 w-4 mr-2" />
                Editar
              </Button>
              <Button variant="outline" size="sm">
                <MessageSquare className="h-4 w-4 mr-2" />
                Mensagem
              </Button>
              <Button className="ml-yellow text-black" size="sm">
                <UserPlus className="h-4 w-4 mr-2" />
                Adicionar à Sequência
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Conteúdo Principal */}
      <Tabs defaultValue="info" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="info">Informações</TabsTrigger>
          <TabsTrigger value="career">Carreira</TabsTrigger>
          <TabsTrigger value="education">Formação</TabsTrigger>
          <TabsTrigger value="social">Atividade Social</TabsTrigger>
        </TabsList>

        {/* Aba Informações */}
        <TabsContent value="info" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Informações de Contato */}
            <Card className="ml-shadow">
              <CardHeader>
                <CardTitle>Informações de Contato</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span>{contact.email}</span>
                </div>
                {contact.phone && (
                  <div className="flex items-center space-x-3">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span>{contact.phone}</span>
                  </div>
                )}
                {contact.linkedin && (
                  <div className="flex items-center space-x-3">
                    <Linkedin className="h-4 w-4 text-muted-foreground" />
                    <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                      {contact.linkedin}
                    </a>
                  </div>
                )}
                {contact.profile?.location && (
                  <div className="flex items-center space-x-3">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>{contact.profile.location}</span>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Perfil Profissional */}
            <Card className="ml-shadow">
              <CardHeader>
                <CardTitle>Perfil Profissional</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {contact.profile?.bio && (
                  <p className="text-sm text-muted-foreground">{contact.profile.bio}</p>
                )}
                {contact.profile?.skills && contact.profile.skills.length > 0 && (
                  <div>
                    <h4 className="font-medium mb-2">Competências</h4>
                    <div className="flex flex-wrap gap-2">
                      {contact.profile.skills.map((skill) => (
                        <Badge key={skill} variant="secondary">{skill}</Badge>
                      ))}
                    </div>
                  </div>
                )}
                {contact.profile?.languages && contact.profile.languages.length > 0 && (
                  <div>
                    <h4 className="font-medium mb-2">Idiomas</h4>
                    <div className="flex flex-wrap gap-2">
                      {contact.profile.languages.map((language) => (
                        <Badge key={language} variant="outline">{language}</Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Aba Carreira */}
        <TabsContent value="career" className="space-y-6">
          <Card className="ml-shadow">
            <CardHeader>
              <CardTitle>Histórico Profissional</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {contact.careerHistory?.map((job, index) => (
                  <div key={index} className="flex space-x-4">
                    <div className="flex flex-col items-center">
                      <div className={`w-3 h-3 rounded-full ${job.isCurrentJob ? 'bg-primary' : 'bg-muted-foreground'}`} />
                      {index < contact.careerHistory.length - 1 && (
                        <div className="w-px h-16 bg-border mt-2" />
                      )}
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold">{job.position}</h3>
                        {job.isCurrentJob && (
                          <Badge className="ml-yellow text-black">Atual</Badge>
                        )}
                      </div>
                      <p className="font-medium text-muted-foreground">{job.company}</p>
                      <p className="text-sm text-muted-foreground">
                        {formatDate(job.startDate)} - {job.endDate ? formatDate(job.endDate) : 'Presente'}
                      </p>
                      <p className="text-sm">{job.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Aba Formação */}
        <TabsContent value="education" className="space-y-6">
          <Card className="ml-shadow">
            <CardHeader>
              <CardTitle>Formação Acadêmica</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {contact.education?.map((edu, index) => (
                  <div key={index} className="flex items-start space-x-4 p-4 border rounded-lg">
                    <GraduationCap className="h-5 w-5 text-primary mt-1" />
                    <div className="flex-1">
                      <h3 className="font-semibold">{edu.degree} em {edu.field}</h3>
                      <p className="text-muted-foreground">{edu.institution}</p>
                      <p className="text-sm text-muted-foreground">{edu.startYear} - {edu.endYear}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Aba Atividade Social */}
        <TabsContent value="social" className="space-y-6">
          {/* LinkedIn */}
          {contact.socialActivity?.linkedin && contact.socialActivity.linkedin.length > 0 && (
            <Card className="ml-shadow">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Linkedin className="h-5 w-5 text-blue-600" />
                  <span>Atividade no LinkedIn</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {contact.socialActivity.linkedin.map((post, index) => (
                    <div key={index} className="border-l-4 border-blue-600 pl-4 space-y-2">
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className="capitalize">{post.type}</Badge>
                        <span className="text-sm text-muted-foreground">{formatDate(post.date)}</span>
                      </div>
                      <p className="text-sm">{post.content}</p>
                      <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                        <span>👍 {post.engagement.likes}</span>
                        <span>💬 {post.engagement.comments}</span>
                        {post.engagement.shares && <span>🔄 {post.engagement.shares}</span>}
                        <span className="ml-auto">Total: {getEngagementTotal(post.engagement)} interações</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Instagram */}
          {contact.socialActivity?.instagram && contact.socialActivity.instagram.length > 0 && (
            <Card className="ml-shadow">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Instagram className="h-5 w-5 text-pink-600" />
                  <span>Atividade no Instagram</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {contact.socialActivity.instagram.map((post, index) => (
                    <div key={index} className="border-l-4 border-pink-600 pl-4 space-y-2">
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className="capitalize">{post.type}</Badge>
                        <span className="text-sm text-muted-foreground">{formatDate(post.date)}</span>
                      </div>
                      <p className="text-sm">{post.content}</p>
                      <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                        <span>❤️ {post.engagement.likes}</span>
                        <span>💬 {post.engagement.comments}</span>
                        <span className="ml-auto">Total: {getEngagementTotal(post.engagement)} interações</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}