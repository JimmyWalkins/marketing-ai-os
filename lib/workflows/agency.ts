import { Lead, OutreachAgent } from './agents/outreach';
import { PreviewAgent } from './agents/preview';
import { WebsiteBuilderAgent, AdsAgent, LocalSEOAgent } from './agents/autopilot';

const outreach = new OutreachAgent();
const preview = new PreviewAgent();
const websiteBuilder = new WebsiteBuilderAgent();
const adsAgent = new AdsAgent();
const seoAgent = new LocalSEOAgent();

export class AgencyWorkflow {
  async startColdOutreach(lead: Lead) {
    const email = await outreach.generateColdEmail(lead);
    const sms = await outreach.generateColdSMS(lead);

    // TODO: Send via Twilio + Resend
    console.log('Sending email:', email);
    console.log('Sending SMS:', sms);

    return { email, sms, status: 'sent' };
  }

  async handleReply(lead: Lead, message: string) {
    const reply = await outreach.generateReply(lead, message);
    // Send reply via same channel
    return { reply, nextAction: 'send_preview' };
  }

  async generateAndSendPreview(lead: Lead) {
    const website = await preview.generateWebsitePreview(lead);
    const ads = await preview.generateAdPreviews(lead);

    // TODO: Generate actual images via Grok Imagine or DALL-E
    // TODO: Email/SMS the preview links

    return { website, ads, sent: true };
  }

  async convertToPaid(lead: Lead) {
    console.log(`🚀 Converting ${lead.business} to paid customer — starting autopilot...`);

    const [site, googleAds, fbAds, seo] = await Promise.all([
      websiteBuilder.generateFullWebsite(lead),
      adsAgent.generateGoogleAdsCampaign(lead),
      adsAgent.generateFacebookAdsCampaign(lead),
      seoAgent.generateSEOPlan(lead),
    ]);

    // TODO: Deploy site to Vercel
    // TODO: Create ads via APIs
    // TODO: Schedule SEO tasks

    return {
      website: site,
      googleAds,
      facebookAds: fbAds,
      localSEO: seo,
      status: 'autopilot_activated',
    };
  }
}

export const agency = new AgencyWorkflow();
