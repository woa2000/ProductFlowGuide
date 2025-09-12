import { type Event, type EventInvitation } from "../../../shared/schema";
import { randomUUID } from "crypto";
import { generateCompleteEventSimulation, getEventSimulationStats } from "./generate-event-simulation";
import { mockAccounts } from "./generate-accounts";
import { mockContacts } from "./generate-contacts";

/**
 * Gera eventos realistas para demonstração da plataforma
 * Agora usa o sistema de simulação completa de eventos
 */
export function generateEvents(): Event[] {
  const { events } = generateCompleteEventSimulation(mockAccounts, mockContacts);
  return events;
}

/**
 * Gera convites de eventos com matching scores realistas
 */
export function generateEventInvitations(): EventInvitation[] {
  const { invitations } = generateCompleteEventSimulation(mockAccounts, mockContacts);
  return invitations;
}

/**
 * Gera dados completos de eventos (eventos + convites)
 */
export function generateEventSimulationData() {
  const simulation = generateCompleteEventSimulation(mockAccounts, mockContacts);
  const stats = getEventSimulationStats(simulation.events, simulation.invitations);
  
  return {
    ...simulation,
    stats
  };
}

// Export dos dados gerados
export const mockEvents = generateEvents();
export const mockEventInvitations = generateEventInvitations();