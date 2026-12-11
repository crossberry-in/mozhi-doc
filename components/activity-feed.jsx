'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight, GitCommit, RefreshCw } from 'lucide-react';

function ago(value) {
  if (!value) return 'நேரம் தெரியவில்லை';
  const seconds = Math.max(0, Math.floor((Date.now() - new Date(value).getTime()) / 1000));
  if (seconds < 60) return 'இப்போது';
  if (seconds < 3600) return `${Math.floor(seconds / 60)} நிமிடங்களுக்கு முன்`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)} மணி நேரத்திற்கு முன்`;
  return `${Math.floor(seconds / 86400)} நாட்களுக்கு முன்`;
}

export default function ActivityFeed() {
  const [feed, setFeed] = useState(null);
  const [health, setHealth] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const base = window.location.pathname.startsWith('/mozhi-doc') ? '/mozhi-doc' : '';
    async function refresh() {
      try {
        const [feedResponse, healthResponse] = await Promise.all([
          fetch(`${base}/api/activity.json`, { cache: 'no-store' }),
          fetch(`${base}/api/health.json`, { cache: 'no-store' }),
        ]);
        if (!feedResponse.ok || !healthResponse.ok) throw new Error('API unavailable');
        const [nextFeed, nextHealth] = await Promise.all([feedResponse.json(), healthResponse.json()]);
        if (active) { setFeed(nextFeed); setHealth(nextHealth); }
      } catch {
        if (active) setHealth(null);
      } finally {
        if (active) setLoading(false);
      }
    }
    refresh();
    const timer = window.setInterval(refresh, 60_000);
    return () => { active = false; window.clearInterval(timer); };
  }, []);

  return (
    <section className="activity-feed" aria-labelledby="activity-title">
      <div className="activity-head">
        <div>
          <span className="activity-kicker">PROJECT PULSE</span>
          <h2 id="activity-title">Mozhi திட்டத்தின் சமீபத்திய மாற்றங்கள்</h2>
          <p>குறியீடு மற்றும் ஆவணங்களில் செய்யப்பட்ட commit பதிவுகள்.</p>
        </div>
        <span className={health?.ok ? 'activity-health' : 'activity-health is-limited'}>
          <i />{loading ? 'பதிவுகள் ஏற்றப்படுகின்றன' : health?.ok ? 'இரு களஞ்சியங்களும் ஒத்திசைக்கப்பட்டுள்ளன' : health?.partial ? 'சில பதிவுகள் மட்டும் கிடைக்கின்றன' : 'API நிலையைச் சரிபார்க்கவும்'}
        </span>
      </div>
      <div className="activity-items">
        {feed?.items?.length ? feed.items.slice(0, 10).map(item => (
          <article className="activity-entry" key={item.repository + item.sha}>
            <span className="activity-entry-icon"><GitCommit size={16} /></span>
            <div className="activity-entry-body">
              <a href={item.url} target="_blank" rel="noreferrer">{item.message}<ArrowUpRight size={13} /></a>
              <div className="activity-entry-meta">
                <span>{item.repository}</span><span>{item.author}</span>
                <time dateTime={item.committed_at || undefined}>{ago(item.committed_at)}</time>
                <code>{item.short_sha}</code>
              </div>
            </div>
          </article>
        )) : <p className="activity-empty">{loading ? 'சமீபத்திய பதிவுகள் ஏற்றப்படுகின்றன…' : 'பதிவுகள் தற்போது கிடைக்கவில்லை.'}</p>}
      </div>
      <div className="activity-bottom">
        <span><RefreshCw size={12} /> ஒவ்வொரு 5 நிமிடத்திற்கும் Python பின்னணி புதுப்பிப்பு</span>
        <a href="https://github.com/crossberry-in/mozhi-doc/commits/main" target="_blank" rel="noreferrer">ஆவண commit-கள் <ArrowUpRight size={12} /></a>
      </div>
    </section>
  );
}
