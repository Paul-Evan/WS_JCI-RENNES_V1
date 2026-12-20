import { Resend } from 'resend';
import { emailConfigured, env } from '../config/env.js';
import type { Inquiry } from '../config/validation.js';
export async function sendInquiry(kind: 'contact' | 'join', input: Inquiry) {
  if (!emailConfigured) return { configured: false as const };
  const resend = new Resend(env.RESEND_API_KEY);
  const result = await resend.emails.send({
    from: env.CONTACT_FROM!,
    to: env.CONTACT_TO!,
    replyTo: input.email,
    subject: `[JCE ${kind === 'join' ? 'Nous rejoindre' : 'Contact'}] ${input.subject.replace(/[\r\n]/g, ' ')}`,
    text: `Nom : ${input.name}\nEmail : ${input.email}\n\n${input.message}`,
  });
  if (result.error) throw new Error('EMAIL_PROVIDER_ERROR');
  return { configured: true as const };
}
