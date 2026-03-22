'use client';
import { useState } from 'react';
import { generateHashtags } from '@/lib/api';

export default function Home() {
  const [form, setForm] = useState({
    postContent: '',
    platform: 'Instagram',
    goal: 'reach',
    competitorHashtags: '',
    numberOfHashtags: '15',
  });
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const result = await generateHashtags(form);
      setOutput(result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
            Hashtag Generator
          </h1>
          <p className="text-slate-400 text-lg">Generate optimized hashtag strategies with reach estimates</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-6 backdrop-blur-sm">
            <h2 className="text-xl font-semibold mb-5 text-slate-200">Post Details</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Post Content/Topic</label>
                <textarea required rows={3} className="w-full bg-slate-800/70 border border-slate-600 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500 resize-none" placeholder="e.g. Launching our new eco-friendly water bottle" value={form.postContent} onChange={(e) => setForm({ ...form, postContent: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Platform</label>
                <select className="w-full bg-slate-800/70 border border-slate-600 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500" value={form.platform} onChange={(e) => setForm({ ...form, platform: e.target.value })}>
                  <option>Instagram</option>
                  <option>Twitter/X</option>
                  <option>LinkedIn</option>
                  <option>TikTok</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Post Goal</label>
                <select className="w-full bg-slate-800/70 border border-slate-600 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500" value={form.goal} onChange={(e) => setForm({ ...form, goal: e.target.value })}>
                  <option value="reach">Reach / Brand Awareness</option>
                  <option value="engagement">Engagement</option>
                  <option value="niche">Niche Community</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Competitor Hashtags</label>
                <input type="text" className="w-full bg-slate-800/70 border border-slate-600 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500" placeholder="e.g. #sustainability #ecofriendly" value={form.competitorHashtags} onChange={(e) => setForm({ ...form, competitorHashtags: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Number of Hashtags</label>
                <select className="w-full bg-slate-800/70 border border-slate-600 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500" value={form.numberOfHashtags} onChange={(e) => setForm({ ...form, numberOfHashtags: e.target.value })}>
                  <option value="5">5 (minimum)</option>
                  <option value="10">10 (recommended)</option>
                  <option value="15">15 (maximum)</option>
                </select>
              </div>
              <button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-all duration-200 mt-2">
                {loading ? 'Generating...' : 'Generate Hashtags'}
              </button>
              {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
            </form>
          </div>
          <div className="bg-slate-900/40 border border-slate-700/40 rounded-2xl p-6 backdrop-blur-sm">
            <h2 className="text-xl font-semibold mb-5 text-slate-200">Generated Hashtags</h2>
            {output ? (
              <div className="prose prose-invert prose-sm max-w-none text-slate-300"><div dangerouslySetInnerHTML={{ __html: output.replace(/\n/g, '<br/>') }} /></div>
            ) : (
              <p className="text-slate-500 italic">Your hashtags will appear here...</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
