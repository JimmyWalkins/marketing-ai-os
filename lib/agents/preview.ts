import OpenAI from 'openai';
import { Lead } from './outreach';

const openai = new OpenAI({
  apiKey: process.env.GROK_API_KEY || process.env.OPENAI_API_KEY,
  baseURL: process.env.GROK_API_KEY ? 'https://api.x.ai/v1' : undefined,
});

export class PreviewAgent {
  async generateWebsitePreview(lead: Lead): Promise<{
    headline: string;
    description: string;
    services: string[];
    mockupPrompt: string;
    htmlPreview: string;
  }> {
    const prompt = `Create a high-converting website preview for ${lead.business}, a ${lead.industry} in ${lead.location}.

Return JSON with:
- headline
- description (2 sentences)
- services (array of 4-6)
- mockupPrompt (detailed prompt for AI image generator of the homepage)
- htmlPreview (simple Tailwind HTML of a hero section)`;

    const res = await openai.chat.completions.create({
      model: 'grok-beta',
      messages: [{ role: 'user', content: prompt }],
      response_format: { type: 'json_object' },
    });

    return JSON.parse(res.choices[0].message.content || '{}');
  }

  async generateAdPreviews(lead: Lead): Promise<{
    googleAds: { headlines: string[]; descriptions: string[] };
    facebookAds: { primaryText: string; headline: string; description: string }[];
  }> {
    const prompt = `Generate ad creatives for ${lead.business} (${lead.industry} in ${lead.location}).

Return JSON:
{
  "googleAds": { "headlines": ["...", "..."], "descriptions": ["..."] },
  "facebookAds": [{ "primaryText": "...", "headline": "...", "description": "..." }]
}`;

    const res = await openai.chat.completions.create({
      model: 'grok-beta',
      messages: [{ role: 'user', content: prompt }],
      response_format: { type: 'json_object' },
    });

    return JSON.parse(res.choices[0].message.content || '{}');
  }
}
