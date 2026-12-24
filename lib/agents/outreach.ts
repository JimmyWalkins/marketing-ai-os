import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.GROK_API_KEY || process.env.OPENAI_API_KEY,
  baseURL: process.env.GROK_API_KEY ? 'https://api.x.ai/v1' : undefined,
});

export interface Lead {
  id: string;
  name: string;
  business: string;
  industry: string;
  location: string;
  phone?: string;
  email?: string;
  website?: string;
  status: 'new' | 'contacted' | 'engaged' | 'preview' | 'paid' | 'active';
  notes?: string;
}

export class OutreachAgent {
  async generateColdEmail(lead: Lead): Promise<{ subject: string; body: string }> {
    const prompt = `You are a top local marketing closer. Write a short, personalized cold email to ${lead.name} at ${lead.business} in ${lead.location} (${lead.industry}).

Goal: Get them to reply so we can send a free website + ads preview.

Keep it under 100 words. Casual, specific, value-first. No fluff.

Return JSON: { "subject": "...", "body": "..." }`;

    const res = await openai.chat.completions.create({
      model: 'grok-beta',
      messages: [{ role: 'user', content: prompt }],
      response_format: { type: 'json_object' },
    });

    return JSON.parse(res.choices[0].message.content || '{}');
  }

  async generateColdSMS(lead: Lead): Promise<string> {
    const prompt = `Write a 1-2 sentence cold SMS to ${lead.name} of ${lead.business} in ${lead.location}. Casual, specific, ask if they want a free website preview. Under 160 chars.`;

    const res = await openai.chat.completions.create({
      model: 'grok-beta',
      messages: [{ role: 'user', content: prompt }],
    });

    return res.choices[0].message.content?.trim() || '';
  }

  async generateReply(lead: Lead, theirMessage: string): Promise<string> {
    const prompt = `You are an AI sales closer for a local marketing agency. The lead ${lead.name} from ${lead.business} just said: "${theirMessage}".

Respond naturally. If interested, offer to send a free website + Google/Facebook ads preview. If they ask questions, answer helpfully. Keep it short and conversational.`;

    const res = await openai.chat.completions.create({
      model: 'grok-beta',
      messages: [{ role: 'user', content: prompt }],
    });

    return res.choices[0].message.content?.trim() || '';
  }
}
