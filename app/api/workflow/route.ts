import { NextRequest, NextResponse } from 'next/server';
import { agency } from '@/lib/workflows/agency';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { action, lead, message } = body;

  try {
    let result;
    switch (action) {
      case 'cold_outreach':
        result = await agency.startColdOutreach(lead);
        break;
      case 'handle_reply':
        result = await agency.handleReply(lead, message);
        break;
      case 'generate_preview':
        result = await agency.generateAndSendPreview(lead);
        break;
      case 'convert_to_paid':
        result = await agency.convertToPaid(lead);
        break;
      default:
        return NextResponse.json({ error: 'Unknown action' }, { status: 400 });
    }
    return NextResponse.json({ success: true, result });
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
