import { storage } from '../storage';
import { Contact, Account, EnrichmentRequest } from '@shared/schema';

// Mock enrichment providers (in production, these would be real API calls)
class EnrichmentProvider {
  constructor(
    public name: string,
    public baseCost: number,
    public successRate: number
  ) {}

  async enrichContact(contact: Contact): Promise<Partial<Contact> | null> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

    // Simulate success/failure based on success rate
    if (Math.random() > this.successRate) {
      return null; // Enrichment failed
    }

    // Generate mock enriched data
    const enrichedData: Partial<Contact> = {};

    // Enrich phone if missing
    if (!contact.phone) {
      enrichedData.phone = `+55 ${Math.floor(Math.random() * 90) + 10} ${Math.floor(Math.random() * 90000) + 10000}-${Math.floor(Math.random() * 9000) + 1000}`;
    }

    // Enrich LinkedIn if missing
    if (!contact.linkedin) {
      const firstName = contact.name.split(' ')[0].toLowerCase();
      const lastName = contact.name.split(' ').slice(1).join('').toLowerCase();
      enrichedData.linkedin = `linkedin.com/in/${firstName}${lastName}`;
    }

    // Enrich department/seniority based on role
    if (!contact.department && contact.role === 'decisor') {
      const departments = ['TI', 'Financeiro', 'Operações', 'Comercial', 'RH'];
      enrichedData.department = departments[Math.floor(Math.random() * departments.length)];
    }

    if (!contact.seniority && contact.role === 'decisor') {
      const seniorities = ['VP', 'Director', 'Manager', 'Head'];
      enrichedData.seniority = seniorities[Math.floor(Math.random() * seniorities.length)];
    }

    return Object.keys(enrichedData).length > 0 ? enrichedData : null;
  }

  async enrichAccount(account: Account): Promise<Partial<Account> | null> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 1200));

    if (Math.random() > this.successRate) {
      return null;
    }

    const enrichedData: Partial<Account> = {};

    // Enrich website if missing
    if (!account.website) {
      const domain = account.name.toLowerCase().replace(/\s+/g, '').replace(/[^a-z0-9]/g, '');
      enrichedData.website = `https://www.${domain}.com.br`;
    }

    // Enrich description if missing or basic
    if (!account.description || account.description.length < 20) {
      const descriptions = [
        'Empresa líder em soluções tecnológicas para o mercado corporativo',
        'Consultoria especializada em transformação digital e inovação',
        'Fornecedor de serviços financeiros com foco em fintech',
        'Empresa de tecnologia com atuação nacional e internacional'
      ];
      enrichedData.description = descriptions[Math.floor(Math.random() * descriptions.length)];
    }

    return Object.keys(enrichedData).length > 0 ? enrichedData : null;
  }

  getCost(): number {
    return this.baseCost;
  }
}

// Initialize enrichment providers
const clearbitProvider = new EnrichmentProvider('Clearbit', 0.05, 0.85);
const zoomInfoProvider = new EnrichmentProvider('ZoomInfo', 0.08, 0.90);
const hunterProvider = new EnrichmentProvider('Hunter.io', 0.03, 0.75);

const providers = [clearbitProvider, zoomInfoProvider, hunterProvider];

// Main enrichment service
export class EnrichmentService {
  async enrichContact(contactId: string, providerName?: string): Promise<{
    success: boolean;
    enrichedData?: Partial<Contact>;
    cost: number;
    provider: string;
    error?: string;
  }> {
    try {
      const contact = await storage.getContact(contactId);
      if (!contact) {
        return { success: false, cost: 0, provider: '', error: 'Contact not found' };
      }

      // Select provider (or use best available)
      let provider = providers[0]; // Default to first
      if (providerName) {
        const selectedProvider = providers.find(p => p.name.toLowerCase() === providerName.toLowerCase());
        if (selectedProvider) {
          provider = selectedProvider;
        }
      }

      // Create enrichment request record
      const request = await storage.createEnrichmentRequest({
        contactId,
        provider: provider.name,
        requestType: 'contact',
        status: 'pending',
      });

      // Perform enrichment
      const enrichedData = await provider.enrichContact(contact);
      const cost = provider.getCost();

      // Update request with results
      await storage.updateEnrichmentRequest(request.id, {
        status: enrichedData ? 'completed' : 'failed',
        cost,
        completedAt: new Date(),
      });

      // Update contact if enrichment successful
      if (enrichedData) {
        await storage.updateContact(contactId, enrichedData);
      }

      return {
        success: !!enrichedData,
        enrichedData: enrichedData || undefined,
        cost,
        provider: provider.name,
      };
    } catch (error) {
      console.error('Contact enrichment error:', error);
      return {
        success: false,
        cost: 0,
        provider: providerName || 'unknown',
        error: 'Enrichment service error'
      };
    }
  }

  async enrichAccount(accountId: string, providerName?: string): Promise<{
    success: boolean;
    enrichedData?: Partial<Account>;
    cost: number;
    provider: string;
    error?: string;
  }> {
    try {
      const account = await storage.getAccount(accountId);
      if (!account) {
        return { success: false, cost: 0, provider: '', error: 'Account not found' };
      }

      // Select provider
      let provider = providers[0];
      if (providerName) {
        const selectedProvider = providers.find(p => p.name.toLowerCase() === providerName.toLowerCase());
        if (selectedProvider) {
          provider = selectedProvider;
        }
      }

      // Create enrichment request record
      const request = await storage.createEnrichmentRequest({
        accountId,
        provider: provider.name,
        requestType: 'company',
        status: 'pending',
      });

      // Perform enrichment
      const enrichedData = await provider.enrichAccount(account);
      const cost = provider.getCost();

      // Update request with results
      await storage.updateEnrichmentRequest(request.id, {
        status: enrichedData ? 'completed' : 'failed',
        cost,
        completedAt: new Date(),
      });

      // Update account if enrichment successful
      if (enrichedData) {
        await storage.updateAccount(accountId, enrichedData);
      }

      return {
        success: !!enrichedData,
        enrichedData: enrichedData || undefined,
        cost,
        provider: provider.name,
      };
    } catch (error) {
      console.error('Account enrichment error:', error);
      return {
        success: false,
        cost: 0,
        provider: providerName || 'unknown',
        error: 'Enrichment service error'
      };
    }
  }

  async getEnrichmentStats(): Promise<{
    totalRequests: number;
    successfulRequests: number;
    failedRequests: number;
    totalCost: number;
    averageCost: number;
    successRate: number;
  }> {
    const requests = await storage.getEnrichmentRequests();

    const totalRequests = requests.length;
    const successfulRequests = requests.filter(r => r.status === 'completed').length;
    const failedRequests = requests.filter(r => r.status === 'failed').length;
    const totalCost = requests.reduce((sum, r) => sum + (r.cost || 0), 0);
    const averageCost = totalRequests > 0 ? totalCost / totalRequests : 0;
    const successRate = totalRequests > 0 ? (successfulRequests / totalRequests) * 100 : 0;

    return {
      totalRequests,
      successfulRequests,
      failedRequests,
      totalCost,
      averageCost,
      successRate,
    };
  }

  getAvailableProviders(): Array<{ name: string; cost: number; successRate: number }> {
    return providers.map(provider => ({
      name: provider.name,
      cost: provider.getCost(),
      successRate: provider.successRate,
    }));
  }
}

// Export singleton instance
export const enrichmentService = new EnrichmentService();