import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { 
  Briefcase, 
  Building2, 
  Phone, 
  Mail, 
  MessageSquare, 
  Clock,
  TrendingUp,
  Users,
  MapPin,
  Calendar
} from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

interface EventParticipant {
  contact: {
    id: string;
    name: string;
    email: string;
    phone?: string;
    role: string;
    account: {
      name: string;
      size: string;
      sector: string;
    };
  };
  invitation: {
    status: string;
    invitedAt: Date;
    respondedAt?: Date;
  };
  matchingScore: number;
  matchingBreakdown: {
    icpAlignment: number;
    roleRelevance: number;
    companySize: number;
    departmentFit: number;
    previousEngagement: number;
  };
  lastEngagement?: Date;
}

interface ParticipantCardProps {
  participant: EventParticipant;
  onContactParticipant?: (participantId: string, method: "phone" | "email" | "message") => void;
  onViewDetails?: (participantId: string) => void;
}

export function ParticipantCard({ 
  participant, 
  onContactParticipant, 
  onViewDetails 
}: ParticipantCardProps) {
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

  return (
    <Card className="ml-shadow hover-elevate cursor-pointer transition-all duration-200">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <Avatar className="h-12 w-12">
              <AvatarFallback className="bg-blue-100 text-blue-600">
                {participant.contact.name.split(' ').map(n => n[0]).join('').toUpperCase()}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-1">
                <h4 className="font-medium text-foreground">{participant.contact.name}</h4>
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${getScoreColor(participant.matchingScore)}`} />
                  <span className="text-sm font-medium">{participant.matchingScore}/100</span>
                  <Badge variant="outline" className="text-xs">
                    {getScoreLabel(participant.matchingScore)}
                  </Badge>
                </div>
              </div>
              
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <Briefcase className="h-3 w-3" />
                  <span>{participant.contact.role}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Building2 className="h-3 w-3" />
                  <span>{participant.contact.account.name}</span>
                </div>
                <Badge variant="outline" className="text-xs">
                  {participant.contact.account.size}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  {participant.contact.account.sector}
                </Badge>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            {getStatusBadge(participant.invitation.status)}
            <div className="flex space-x-1">
              {participant.contact.phone && (
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => onContactParticipant?.(participant.contact.id, "phone")}
                >
                  <Phone className="h-4 w-4" />
                </Button>
              )}
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => onContactParticipant?.(participant.contact.id, "email")}
              >
                <Mail className="h-4 w-4" />
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => onContactParticipant?.(participant.contact.id, "message")}
              >
                <MessageSquare className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
        
        {/* Score Breakdown */}
        <div className="bg-muted/30 rounded-lg p-4 mb-4">
          <h5 className="text-sm font-medium mb-3">Breakdown do Score de Afinidade</h5>
          <div className="grid grid-cols-5 gap-4">
            <div className="text-center">
              <div className="text-lg font-semibold text-foreground">{participant.matchingBreakdown.icpAlignment}</div>
              <div className="text-xs text-muted-foreground">ICP Match</div>
              <div className="w-full bg-border rounded-full h-1.5 mt-1">
                <div 
                  className="bg-blue-500 h-1.5 rounded-full" 
                  style={{ width: `${(participant.matchingBreakdown.icpAlignment / 30) * 100}%` }}
                />
              </div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-foreground">{participant.matchingBreakdown.roleRelevance}</div>
              <div className="text-xs text-muted-foreground">Relevância Cargo</div>
              <div className="w-full bg-border rounded-full h-1.5 mt-1">
                <div 
                  className="bg-green-500 h-1.5 rounded-full" 
                  style={{ width: `${(participant.matchingBreakdown.roleRelevance / 25) * 100}%` }}
                />
              </div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-foreground">{participant.matchingBreakdown.companySize}</div>
              <div className="text-xs text-muted-foreground">Tamanho Empresa</div>
              <div className="w-full bg-border rounded-full h-1.5 mt-1">
                <div 
                  className="bg-yellow-500 h-1.5 rounded-full" 
                  style={{ width: `${(participant.matchingBreakdown.companySize / 20) * 100}%` }}
                />
              </div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-foreground">{participant.matchingBreakdown.departmentFit}</div>
              <div className="text-xs text-muted-foreground">Fit Departamento</div>
              <div className="w-full bg-border rounded-full h-1.5 mt-1">
                <div 
                  className="bg-purple-500 h-1.5 rounded-full" 
                  style={{ width: `${(participant.matchingBreakdown.departmentFit / 15) * 100}%` }}
                />
              </div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-foreground">{participant.matchingBreakdown.previousEngagement}</div>
              <div className="text-xs text-muted-foreground">Engajamento</div>
              <div className="w-full bg-border rounded-full h-1.5 mt-1">
                <div 
                  className="bg-red-500 h-1.5 rounded-full" 
                  style={{ width: `${(participant.matchingBreakdown.previousEngagement / 10) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Activity Timeline */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-2 text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span>Convidado em {format(new Date(participant.invitation.invitedAt), "dd/MM/yyyy", { locale: ptBR })}</span>
            </div>
            {participant.invitation.respondedAt && (
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>Respondeu em {format(new Date(participant.invitation.respondedAt), "dd/MM/yyyy", { locale: ptBR })}</span>
              </div>
            )}
          </div>
          
          {participant.lastEngagement && (
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <TrendingUp className="h-4 w-4" />
              <span>Último engajamento: {format(new Date(participant.lastEngagement), "dd/MM/yyyy", { locale: ptBR })}</span>
            </div>
          )}
        </div>

        {/* Action Button */}
        <div className="flex justify-end mt-4 pt-4 border-t border-border">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => onViewDetails?.(participant.contact.id)}
          >
            Ver Perfil Completo
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}