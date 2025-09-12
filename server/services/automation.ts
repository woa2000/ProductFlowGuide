import nodemailer from 'nodemailer';
import { storage } from '../storage';
import { Template, Contact, AutomationSequence } from '@shared/schema';

// Email service configuration
const emailTransporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// SMS service (mock implementation - replace with actual provider like Twilio)
class SMSService {
  async sendSMS(to: string, message: string): Promise<boolean> {
    console.log(`[SMS] Sending to ${to}: ${message}`);
    // Mock implementation - in production, integrate with Twilio, AWS SNS, etc.
    return true;
  }
}

const smsService = new SMSService();

// Template variable replacement
function replaceTemplateVariables(template: string, variables: Record<string, string>): string {
  let result = template;
  Object.entries(variables).forEach(([key, value]) => {
    result = result.replace(new RegExp(`{{${key}}}`, 'g'), value);
  });
  return result;
}

// Send email
export async function sendEmail(
  to: string,
  subject: string,
  html: string,
  templateId?: string
): Promise<boolean> {
  try {
    const mailOptions = {
      from: process.env.SMTP_FROM || 'noreply@yourcompany.com',
      to,
      subject,
      html,
    };

    await emailTransporter.sendMail(mailOptions);

    // Log communication
    await storage.createCommunication({
      contactId: null, // We'll need to resolve this from email
      accountId: null,
      type: 'email',
      direction: 'outbound',
      subject,
      content: html,
      status: 'sent',
    });

    return true;
  } catch (error) {
    console.error('Email send error:', error);
    return false;
  }
}

// Send SMS
export async function sendSMS(
  to: string,
  message: string,
  templateId?: string
): Promise<boolean> {
  try {
    const success = await smsService.sendSMS(to, message);

    if (success) {
      // Log communication
      await storage.createCommunication({
        contactId: null, // We'll need to resolve this from phone
        accountId: null,
        type: 'sms',
        direction: 'outbound',
        content: message,
        status: 'sent',
        // metadata removed for now to avoid type issues
      });
    }

    return success;
  } catch (error) {
    console.error('SMS send error:', error);
    return false;
  }
}

// Send automated message using template
export async function sendAutomatedMessage(
  contact: Contact,
  template: Template,
  variables: Record<string, string> = {}
): Promise<boolean> {
  try {
    // Check consent based on channel
    if (template.type === 'email' && !contact.lgpdConsent?.email) {
      console.log(`Skipping email to ${contact.email} - no consent`);
      return false;
    }

    if (template.type === 'sms' && !contact.lgpdConsent?.sms) {
      console.log(`Skipping SMS to ${contact.phone} - no consent`);
      return false;
    }

    // Replace variables in subject and content
    const subject = template.subject ? replaceTemplateVariables(template.subject, variables) : '';
    const content = replaceTemplateVariables(template.content, variables);

    // Add default variables
    const defaultVars = {
      nome: contact.name,
      email: contact.email,
      empresa: contact.accountId ? (await storage.getAccount(contact.accountId))?.name || '' : '',
      ...variables,
    };

    const finalSubject = replaceTemplateVariables(subject, defaultVars);
    const finalContent = replaceTemplateVariables(content, defaultVars);

    if (template.type === 'email' && contact.email) {
      return await sendEmail(contact.email, finalSubject, finalContent, template.id);
    } else if (template.type === 'sms' && contact.phone) {
      return await sendSMS(contact.phone, finalContent, template.id);
    }

    return false;
  } catch (error) {
    console.error('Automated message error:', error);
    return false;
  }
}

// Execute automation sequence step
export async function executeAutomationStep(
  sequence: AutomationSequence,
  contact: Contact,
  stepIndex: number = 0
): Promise<void> {
  if (!sequence.steps || stepIndex >= sequence.steps.length) {
    return; // Sequence completed
  }

  const step = sequence.steps[stepIndex];

  if (step.type === 'wait') {
    // Schedule next step after delay
    const delayMs = (step.delay || 0) * 60 * 60 * 1000; // Convert hours to ms
    setTimeout(() => {
      executeAutomationStep(sequence, contact, stepIndex + 1);
    }, delayMs);
    return;
  }

  if (step.type === 'email' || step.type === 'sms') {
    if (step.templateId) {
      const template = await storage.getTemplate(step.templateId);
      if (template) {
        await sendAutomatedMessage(contact, template);
      }
    }
  }

  // Move to next step immediately
  executeAutomationStep(sequence, contact, stepIndex + 1);
}

// Trigger automation sequence
export async function triggerAutomationSequence(
  sequenceId: string,
  contactId: string
): Promise<void> {
  try {
    const sequence = await storage.getAutomationSequence(sequenceId);
    const contact = await storage.getContact(contactId);

    if (!sequence || !contact || !sequence.isActive) {
      return;
    }

    // Start executing the sequence
    executeAutomationStep(sequence, contact);
  } catch (error) {
    console.error('Automation sequence error:', error);
  }
}

// Initialize automation triggers (called on startup)
export function initializeAutomationTriggers(): void {
  // Set up signal-based triggers
  setInterval(async () => {
    const signals = await storage.getSignals();

    for (const signal of signals) {
      // Only process unprocessed signals
      if (signal.isProcessed) continue;

      // Find automation sequences that trigger on this signal type
      const sequences = await storage.getAutomationSequences();

      for (const sequence of sequences) {
        if (sequence.trigger === signal.type && sequence.isActive) {
          if (signal.contactId) {
            await triggerAutomationSequence(sequence.id, signal.contactId);
          }
        }
      }

      // Mark signal as processed
      await storage.updateSignal(signal.id, { isProcessed: true });
    }
  }, 60000); // Check every minute
}