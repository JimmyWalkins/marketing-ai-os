'use client';

import { useState } from 'react';

const sampleLead = {
  id: '1',
  name: 'John Smith',
  business: 'Bakersfield Plumbing Co',
  industry: 'Plumbing',
  location: 'Bakersfield, CA',
  phone: '+16615551234',
  email: 'john@bakersfieldplumbing.com',
  status: 'new' as const,
};

export default function Dashboard() {
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  async function runAction(action: string, extra?: any) {
    setLoading(true);
    try {
      const res = await fetch('/api/workflow', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, lead: sampleLead, ...extra }),
      });
      const data = await res.json();
      setResult(data);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-5xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-2">Marketing AI OS</h1>
      <p className="text-slate-400 mb-8">Automated agency for Launch Local 661</p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <button
          onClick={() => runAction('cold_outreach')}
          className="bg-blue-600 hover:bg-blue-700 px-4 py-3 rounded-lg font-medium"
        >
          Start Cold Outreach
        </button>
        <button
          onClick={() => runAction('generate_preview')}
          className="bg-purple-600 hover:bg-purple-700 px-4 py-3 rounded-lg font-medium"
        >
          Generate Preview
        </button>
        <button
          onClick={() => runAction('convert_to_paid')}
          className="bg-green-600 hover:bg-green-700 px-4 py-3 rounded-lg font-medium"
        >
          Convert to Paid
        </button>
        <button
          onClick={() => runAction('handle_reply', { message: 'Yes, send me the preview' })}
          className="bg-orange-600 hover:bg-orange-700 px-4 py-3 rounded-lg font-medium"
        >
          Simulate Reply
        </button>
      </div>

      {loading && <p className="text-yellow-400">Running AI agents...</p>}

      {result && (
        <pre className="bg-slate-900 p-6 rounded-lg overflow-auto text-sm">
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}
