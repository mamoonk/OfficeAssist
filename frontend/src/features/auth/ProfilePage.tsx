import React, { useEffect, useState } from 'react';
import { api } from '../../api/client';
import { useAuth } from './AuthContext';

type JurisdictionConfig = {
  default_state?: string;
  states: Record<string, { name: string; disclaimer?: string; resources?: {title:string;url:string;note?:string}[]; localities?: Record<string, { name: string; notes?: string[]; resources?: {title:string;url:string;note?:string}[] }> }>;
};

export function ProfilePage() {
  const { user, refreshMe } = useAuth();
  const [displayName, setDisplayName] = useState(user?.display_name || '');
  const [goal, setGoal] = useState(user?.profile?.goal || 'fundamentals');
  const [experience, setExperience] = useState(user?.profile?.experience_level || 'beginner');
  const [dailyGoal, setDailyGoal] = useState(String(user?.profile?.daily_goal_minutes || 20));
  const [pathway, setPathway] = useState(user?.profile?.certification_pathway || 'NHA CMAA (verify blueprint)');
  const [stateCode, setStateCode] = useState(user?.profile?.state || 'NC');
  const [locality, setLocality] = useState(user?.profile?.locality || 'Wake County');
  const [jurisdictions, setJurisdictions] = useState<JurisdictionConfig | null>(null);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setDisplayName(user.display_name || '');
      setGoal(user.profile?.goal || 'fundamentals');
      setExperience(user.profile?.experience_level || 'beginner');
      setDailyGoal(String(user.profile?.daily_goal_minutes || 20));
      setPathway(user.profile?.certification_pathway || 'NHA CMAA (verify blueprint)');
      setStateCode(user.profile?.state || 'NC');
      setLocality(user.profile?.locality || 'Wake County');
    }
  }, [user]);

  useEffect(() => {
    (async () => {
      try { setJurisdictions(await api.get<JurisdictionConfig>('/api/v1/settings/jurisdictions')); } catch {}
    })();
  }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMsg(''); setErr(''); setSaving(true);
    try {
      await api.patch('/api/v1/auth/profile', {
        display_name: displayName,
        goal,
        experience_level: experience,
        daily_goal_minutes: Number(dailyGoal) || 20,
        certification_pathway: pathway,
        state: stateCode || null,
        locality: locality || null,
      });
      await refreshMe();
      setMsg('Profile saved.');
    } catch (e: any) {
      setErr(e.message || 'Could not save profile.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="container page">
      <div className="page-header">
        <div className="eyebrow">Account</div>
        <h1>Profile & learning goals</h1>
        <p>Set your goals so recommendations and study planning stay relevant.</p>
      </div>
      <div className="card card-pad" style={{maxWidth: 760}}>
        {msg && <div className="form-success">{msg}</div>}
        {err && <div className="form-error">{err}</div>}
        <form onSubmit={onSubmit}>
          <div className="field">
            <label htmlFor="name">Display name</label>
            <input id="name" value={displayName} onChange={e => setDisplayName(e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" value={user?.email || ''} disabled />
            <div className="field-hint">Email is used for sign-in.</div>
          </div>
          <div className="grid grid-2">
            <div className="field">
              <label htmlFor="goal">Learning goal</label>
              <select id="goal" value={goal} onChange={e => setGoal(e.target.value)}>
                <option value="fundamentals">Learn fundamentals</option>
                <option value="certification">Certification preparation</option>
                <option value="career">Career readiness</option>
                <option value="mixed">Mixed</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="exp">Experience level</label>
              <select id="exp" value={experience} onChange={e => setExperience(e.target.value)}>
                <option value="beginner">Beginner</option>
                <option value="some_coursework">Some coursework</option>
                <option value="working_experience">Working experience</option>
              </select>
            </div>
          </div>
          <div className="grid grid-2">
            <div className="field">
              <label htmlFor="pathway">Certification pathway (optional)</label>
              <input id="pathway" value={pathway} onChange={e => setPathway(e.target.value)} placeholder="e.g., NHA CMAA" />
              <div className="field-hint">Informational only. Verify current official exam requirements before relying on any pathway.</div>
            </div>
            <div className="field">
              <label htmlFor="daily">Daily study goal (minutes)</label>
              <input id="daily" type="number" min={5} max={600} value={dailyGoal} onChange={e => setDailyGoal(e.target.value)} />
            </div>
          </div>

          <div className="grid grid-2">
            <div className="field">
              <label htmlFor="state">State (for local guidance/resources)</label>
              <select id="state" value={stateCode} onChange={e => { setStateCode(e.target.value); setLocality(''); }}>
                <option value="">Select a state</option>
                {Object.entries(jurisdictions?.states || {}).map(([code, s]) => (
                  <option key={code} value={code}>{s.name} ({code})</option>
                ))}
              </select>
              <div className="field-hint">Used to show state/local resource notes. You can add any state in <code>backend/app/content/jurisdictions.json</code>.</div>
            </div>
            <div className="field">
              <label htmlFor="locality">County / locality (optional)</label>
              <select id="locality" value={locality} onChange={e => setLocality(e.target.value)}>
                <option value="">Select a locality</option>
                {Object.keys(jurisdictions?.states?.[stateCode]?.localities || {}).map(loc => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
              <div className="field-hint">Optional. Example: Wake County.</div>
            </div>
          </div>
          <button className="btn btn-primary" type="submit" disabled={saving}>{saving ? 'Saving...' : 'Save profile'}</button>
        </form>
      </div>

      <div className="card card-pad" style={{maxWidth: 760, marginTop: '1rem'}}>
        <h3 style={{marginTop:0, color:'var(--navy)'}}>Privacy & data</h3>
        <p className="muted" style={{marginBottom:0}}>This workspace demo stores your learning data locally in the app database. Do not enter real patient information. For production, use the account export/delete workflow described in the plan and privacy policy.</p>
      </div>

      {(() => {
        const st = jurisdictions?.states?.[stateCode];
        const loc = st?.localities?.[locality];
        if (!st) return null;
        return (
          <div className="card card-pad" style={{maxWidth: 760, marginTop: '1rem'}}>
            <h3 style={{marginTop:0, color:'var(--navy)'}}>Local guidance ({loc?.name || st.name})</h3>
            <p className="small muted" style={{marginTop:0}}>{st.disclaimer}</p>
            {loc?.notes?.length ? (
              <>
                <div style={{fontWeight:700, color:'var(--navy)', marginBottom:'.35rem'}}>Local notes to verify</div>
                <ul style={{marginTop:0, color:'#44586a'}}>
                  {loc.notes.map((n, i) => <li key={i}>{n}</li>)}
                </ul>
              </>
            ) : null}
            <div style={{fontWeight:700, color:'var(--navy)', marginBottom:'.35rem'}}>Resources (verify current)</div>
            <ul style={{marginTop:0, color:'#44586a'}}>
              {(loc?.resources || st.resources || []).map((r, i) => (
                <li key={i}><a href={r.url} target="_blank" rel="noreferrer">{r.title}</a>{r.note ? <span className="muted"> — {r.note}</span> : null}</li>
              ))}
            </ul>
            <p className="small muted" style={{marginBottom:0}}>
              <strong>Compliance note:</strong> This app does not guarantee compliance with Wake County, North Carolina, or any other state/local regulations. Always verify current requirements with official sources and qualified professionals.
            </p>
          </div>
        );
      })()}
    </div>
  );
}
