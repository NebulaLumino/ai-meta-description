'use client';
import { useState } from 'react';
import ReactMarkdown from 'react-markdown';

export default function MetaDescriptionPage() {
  const [form, setForm] = useState({
    topic: '',
    keyword: '',
    url: '',
    charLimit: '160',
  });
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput('');
    const res = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt: `You are an expert SEO copywriter. Generate SEO-optimized meta descriptions and title tags based on:

**Page Topic:** ${form.topic}
**Target Keyword:** ${form.keyword}
**Page URL:** ${form.url}
**Character Limit:** ${form.charLimit}

Provide:
1. 5 title tag options (under 60 characters) with keyword placement noted
2. 5 meta description options (under ${form.charLimit} characters) with keyword placement noted
3. CTR prediction for each option (Low/Medium/High) with reasoning
4. Notes on what makes each option effective
5. Recommended final title + meta description pairing`,
      }),
    });
    const data = await res.json();
    setOutput(data.result || 'Error generating meta descriptions.');
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-amber-950 text-white p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
            AI Meta Description Generator
          </h1>
          <p className="text-slate-400 mt-2">Generate SEO-optimized title tags and meta descriptions with CTR predictions</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-slate-800/60 backdrop-blur rounded-xl p-6 border border-slate-700">
            <h2 className="text-lg font-semibold mb-4 text-amber-300">Page Inputs</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-slate-300 mb-1">Page Topic</label>
                <input
                  className="w-full bg-slate-900/80 border border-slate-600 rounded-lg p-3 text-white text-sm"
                  placeholder="e.g., Best CRM software for small businesses"
                  value={form.topic}
                  onChange={e => setForm({ ...form, topic: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Target Keyword</label>
                <input
                  className="w-full bg-slate-900/80 border border-slate-600 rounded-lg p-3 text-white text-sm"
                  placeholder="e.g., crm software small business"
                  value={form.keyword}
                  onChange={e => setForm({ ...form, keyword: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Page URL</label>
                <input
                  className="w-full bg-slate-900/80 border border-slate-600 rounded-lg p-3 text-white text-sm"
                  placeholder="e.g., /crm-software-small-business"
                  value={form.url}
                  onChange={e => setForm({ ...form, url: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Meta Description Character Limit</label>
                <select
                  className="w-full bg-slate-900/80 border border-slate-600 rounded-lg p-3 text-white text-sm"
                  value={form.charLimit}
                  onChange={e => setForm({ ...form, charLimit: e.target.value })}
                >
                  <option value="150">150 characters</option>
                  <option value="155">155 characters</option>
                  <option value="160">160 characters</option>
                  <option value="170">170 characters</option>
                </select>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 disabled:opacity-50 text-white font-semibold py-3 rounded-lg transition-all"
              >
                {loading ? 'Generating Meta Tags...' : 'Generate Meta Tags'}
              </button>
            </form>
          </div>
          <div className="bg-slate-800/60 backdrop-blur rounded-xl p-6 border border-slate-700">
            <h2 className="text-lg font-semibold mb-4 text-amber-300">Generated Meta Tags</h2>
            <div className="prose prose-invert prose-sm max-w-none h-[500px] overflow-y-auto">
              {output ? (
                <div className="text-slate-200 leading-relaxed">
                  <ReactMarkdown>{output}</ReactMarkdown>
                </div>
              ) : (
                <p className="text-slate-500 italic">Your meta tags will appear here...</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
