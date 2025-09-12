import WebSocket, { WebSocketServer } from 'ws';
import { IncomingMessage } from 'http';
import { storage } from '../storage';
import { Signal, Contact, Account } from '@shared/schema';

interface WebSocketClient {
  ws: WebSocket;
  userId?: string;
  subscribedEvents: string[];
}

interface NotificationMessage {
  type: 'signal' | 'event' | 'communication' | 'enrichment' | 'system';
  title: string;
  message: string;
  data?: any;
  timestamp: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
}

class NotificationService {
  private clients: Map<string, WebSocketClient> = new Map();
  private wss: WebSocketServer | null = null;

  initialize(server: any) {
    this.wss = new WebSocketServer({ server });

    if (this.wss) {
      this.wss.on('connection', (ws: WebSocket, request: IncomingMessage) => {
        const clientId = this.generateClientId();
      const client: WebSocketClient = {
        ws,
        subscribedEvents: ['all'] // Default subscription
      };

      this.clients.set(clientId, client);

      console.log(`[WebSocket] Client connected: ${clientId}`);

      // Send welcome message
      this.sendToClient(clientId, {
        type: 'system',
        title: 'Conectado',
        message: 'Conexão estabelecida com sucesso',
        timestamp: new Date().toISOString(),
        priority: 'low'
      });

      ws.on('message', (data: Buffer) => {
        try {
          const message = JSON.parse(data.toString());

          if (message.type === 'subscribe') {
            client.subscribedEvents = message.events || ['all'];
            console.log(`[WebSocket] Client ${clientId} subscribed to:`, client.subscribedEvents);
          }

          if (message.type === 'ping') {
            ws.send(JSON.stringify({ type: 'pong', timestamp: new Date().toISOString() }));
          }
        } catch (error) {
          console.error('[WebSocket] Error parsing message:', error);
        }
      });

      ws.on('close', () => {
        console.log(`[WebSocket] Client disconnected: ${clientId}`);
        this.clients.delete(clientId);
      });

        ws.on('error', (error) => {
          console.error(`[WebSocket] Client error ${clientId}:`, error);
          this.clients.delete(clientId);
        });
      });

      // Start monitoring for new signals
      this.startSignalMonitoring();
      console.log('[WebSocket] Notification service initialized');
    }
  }  private generateClientId(): string {
    return `client_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private sendToClient(clientId: string, message: NotificationMessage) {
    const client = this.clients.get(clientId);
    if (client && client.ws.readyState === WebSocket.OPEN) {
      try {
        client.ws.send(JSON.stringify(message));
      } catch (error) {
        console.error(`[WebSocket] Error sending to client ${clientId}:`, error);
        this.clients.delete(clientId);
      }
    }
  }

  private broadcast(message: NotificationMessage, eventType: string = 'all') {
    let sentCount = 0;
    Array.from(this.clients.entries()).forEach(([clientId, client]) => {
      if (client.subscribedEvents.includes('all') || client.subscribedEvents.includes(eventType)) {
        this.sendToClient(clientId, message);
        sentCount++;
      }
    });
    console.log(`[WebSocket] Broadcasted ${eventType} notification to ${sentCount} clients`);
  }

  // Signal monitoring
  private startSignalMonitoring() {
    setInterval(async () => {
      try {
        const signals = await storage.getSignals();
        const recentSignals = signals.filter(signal =>
          signal.createdAt > new Date(Date.now() - 60000) // Last minute
        );

        for (const signal of recentSignals) {
          if (signal.isProcessed) continue; // Skip if already processed

          const contact = signal.contactId ? await storage.getContact(signal.contactId) : null;
          const account = signal.accountId ? await storage.getAccount(signal.accountId) : null;

          const notification: NotificationMessage = {
            type: 'signal',
            title: `Novo Sinal: ${signal.type}`,
            message: signal.description,
            data: {
              signalId: signal.id,
              contact: contact,
              account: account,
              priority: signal.priority
            },
            timestamp: signal.createdAt.toISOString(),
            priority: signal.priority as 'low' | 'medium' | 'high' | 'urgent'
          };

          this.broadcast(notification, 'signal');
        }
      } catch (error) {
        console.error('[WebSocket] Error monitoring signals:', error);
      }
    }, 30000); // Check every 30 seconds
  }

  // Public methods for sending notifications
  notifyNewSignal(signal: Signal, contact?: Contact, account?: Account) {
    const notification: NotificationMessage = {
      type: 'signal',
      title: `Novo Sinal: ${signal.type}`,
      message: signal.description,
      data: {
        signalId: signal.id,
        contact,
        account,
        priority: signal.priority
      },
      timestamp: signal.createdAt.toISOString(),
      priority: signal.priority as 'low' | 'medium' | 'high' | 'urgent'
    };

    this.broadcast(notification, 'signal');
  }

  notifyEventUpdate(eventName: string, updateType: string, data?: any) {
    const notification: NotificationMessage = {
      type: 'event',
      title: `Evento Atualizado: ${eventName}`,
      message: `Atualização: ${updateType}`,
      data,
      timestamp: new Date().toISOString(),
      priority: 'medium'
    };

    this.broadcast(notification, 'event');
  }

  notifyCommunication(contactName: string, type: string, subject?: string) {
    const notification: NotificationMessage = {
      type: 'communication',
      title: `Nova Comunicação`,
      message: `${type} com ${contactName}${subject ? `: ${subject}` : ''}`,
      data: { contactName, type, subject },
      timestamp: new Date().toISOString(),
      priority: 'low'
    };

    this.broadcast(notification, 'communication');
  }

  notifyEnrichmentComplete(targetName: string, success: boolean, enrichedFields: string[]) {
    const notification: NotificationMessage = {
      type: 'enrichment',
      title: success ? 'Enriquecimento Concluído' : 'Enriquecimento Falhou',
      message: `${targetName}: ${enrichedFields.join(', ')}`,
      data: { targetName, success, enrichedFields },
      timestamp: new Date().toISOString(),
      priority: success ? 'medium' : 'high'
    };

    this.broadcast(notification, 'enrichment');
  }

  notifySystemAlert(title: string, message: string, priority: 'low' | 'medium' | 'high' | 'urgent' = 'medium') {
    const notification: NotificationMessage = {
      type: 'system',
      title,
      message,
      timestamp: new Date().toISOString(),
      priority
    };

    this.broadcast(notification, 'system');
  }

  // Get connection stats
  getStats() {
    return {
      totalConnections: this.clients.size,
      activeConnections: Array.from(this.clients.values()).filter(client =>
        client.ws.readyState === WebSocket.OPEN
      ).length
    };
  }
}

// Export singleton instance
export const notificationService = new NotificationService();