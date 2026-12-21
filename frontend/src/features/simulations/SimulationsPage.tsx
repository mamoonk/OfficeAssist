import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../api/client';

type Sim = { id: string; title: string; category: string; description: string };

export function SimulationsPage() {
  const [sims, setSims] = useState<Sim[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    (async () => {
      try { setSims(await api.get<Sim[]>('/api/v1/simulations')); }
      catch (e: any) { setError(e.message || 'Failed to load simulations.'); }
      finally { setLoading(false); }
    })();
  }, []);

  return (
    <div className="container page">
      <div className="page-header">
        <div className="eyebrow">Simulations</div>
        <h1>Practice real office scenarios</h1>
        <p>Work through realistic administrative situations using fictional data. Get feedback on your decisions.</p>
      </div>
      {loading && <p className="muted">Loading simulations...</p>}
      {error && <div className="form-error">{error}</div>}
      <div className="grid grid-2">
        {sims.map(s => (
          <div key={s.id} className="card course-card">
            <div className="course-meta"><span className="badge badge-teal">{s.category}</span></div>
            <div>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </div>
            <div className="course-footer">
              <Link to={`/simulations/${s.id}`} className="btn btn-primary btn-sm">Start simulation</Link>
            </div>
          </div>
        ))}
        {!loading && sims.length === 0 && <div className="empty" style={{gridColumn:'1/-1'}}><h3>No simulations available yet</h3><p>Published simulations will appear here.</p></div>}
      </div>
      <p className="disclaimer"><strong>Note:</strong> All scenarios use fictional people and data. Follow your real workplace policies and training for actual patient situations.</p>
    </div>
  );
}
