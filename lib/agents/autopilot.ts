import OpenAI from 'openai';
import { Lead } from './outreach';

const openai = new OpenAI({
  apiKey: process.env.GROK_API_KEY || process.env.OPENAI_API_KEY,
  baseURL: process.env.GROK_API_KEY ? 'https://api.x.ai/v1' : undefined,
});

export class WebsiteBuilderAgent {
  async generateFullWebsite(lead: Lead): Promise<{
    pages: { path: string; content: string }[];
    vercelConfig: object;
  }> {
    const prompt = `Generate a complete multi-page website for ${lead.business}, a ${lead.industry} company in ${lead.location}.

Include: Home, Services, About, Contact, and any industry-specific pages.

Return JSON with array of pages (each with path and full HTML content using Tailwind) and a vercel.json config.`;

    const res = await openai.chat.completions.create({
      model: 'grok-beta',
      messages: [{ role: 'user', content: prompt }],
      response_format: { type: 'json_object' },
    });

    return JSON.parse(res.choices[0].message.content || '{}');
  }
}

export class AdsAgent {
  async generateGoogleAdsCampaign(lead: Lead) {
    const prompt = `Create a Google Ads campaign structure for ${lead.business} (${lead.industry}, ${lead.location}).

Return JSON with campaign name, budget recommendation, ad groups, keywords, and responsive search ad assets.`;

    const res = await openai.chat.completions.create({
      model: 'grok-beta',
      messages: [{ role: 'user', content: prompt }],
      response_format: { type: 'json_object' },
    });

    return JSON.parse(res.choices[0].message.content || '{}');
  }

  async generateFacebookAdsCampaign(lead: Lead) {
    const prompt = `Create a Meta Ads campaign for ${lead.business}. Include targeting (location, interests), ad sets, and creative copy.`;

    const res = await openai.chat.completions.create({
      model: 'grok-beta',
      messages: [{ role: 'user', content: prompt }],
      response_format: { type: 'json_object' },
    });

    return JSON.parse(res.choices[0].message.content || '{}');
  }
}

export class LocalSEOAgent {
  async generateSEOPlan(lead: Lead) {
    const prompt = `Create a complete local SEO action plan for ${lead.business} in ${lead.location}.

Include: Google Business Profile optimization checklist, citation list, schema markup, content calendar (30 days), review generation strategy.`;

    const res = await openai.chat.completions.create({
      model: 'grok-beta',
      messages: [{ role: 'user', content: prompt }],
      response_format: { type: 'json_object' },
    });

    return JSON.parse(res.choices[0].message.content || '{}');
  }
}
