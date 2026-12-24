import twilio from 'twilio';
import { Resend } from 'resend';

const twilioClient = process.env.TWILIO_ACCOUNT_SID
  ? twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN)
  : null;

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function sendSMS(to: string, body: string) {
  if (!twilioClient) {
    console.log('[SMS MOCK]', to, body);
    return { sid: 'mock' };
  }
  return twilioClient.messages.create({
    body,
    from: process.env.TWILIO_PHONE!,
    to,
  });
}

export async function sendEmail(to: string, subject: string, html: string) {
  if (!resend) {
    console.log('[EMAIL MOCK]', to, subject);
    return { id: 'mock' };
  }
  return resend.emails.send({
    from: 'Agency <noreply@yourdomain.com>',
    to,
    subject,
    html,
  });
}
