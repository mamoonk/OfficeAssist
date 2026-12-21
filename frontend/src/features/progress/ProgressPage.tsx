import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../api/client';

type Summary = {
  lessons_completed: number;
  lessons_total: number;
  completion_percent: number;
  quizzes_taken: number;
  average_score: number | null;
  domain_performance: Array<{ topic: string; correct: number; total: number; percent: number }>;
  recent_attempts: Array<{ id: string; mode: string; score_percent: number | null; correct_count: number | null; question_count: number; started_at: string | null }>;
};

export function ProgressPage() {
  const [data, setData] = useState<Summary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    (async () => {
      try { setData(await api.get<Summary>('/api/v1/progress/summary')); }
      catch (e: any) { setError(e.message || 'Failed to load progress.'); }
      finally { setLoading(false); }
    })();
  }, []);

  if (loading) return <div className="container page"><p className="muted">Loading progress...</p></div>;
  if (error) return <div className="container page"><div className="form-error">{error}</div></div>;
  if (!data) return null;

  return (
    <div className="container page">
      <div className="page-header">
        <div className="eyebrow">Progress</div>
        <h1>Your learning progress</h1>
        <p>Track lesson completion and quiz performance. Use this to decide what to review next.</p>
      </div>

      <div className="grid grid-4" style={{marginBottom:'1rem'}}>
        <div className="card stat"><div className="stat-label">Completion</div><div className="stat-value">{data.completion_percent}%</div><div className="stat-note">{data.lessons_completed} of {data.lessons_total} lessons</div></div>
        <div className="card stat"><div className="stat-label">Quizzes taken</div><div className="stat-value">{data.quizzes_taken}</div><div className="stat-note">Submitted attempts</div></div>
        <div className="card stat"><div className="stat-label">Average score</div><div className="stat-value">{data.average_score == null ? '—' : `${data.average_score}%`}</div><div className="stat-note">Recent submitted quizzes</div></div>
        <div className="card stat"><div className="stat-label">Topics tracked</div><div className="stat-value">{data.domain_performance.length}</div><div className="stat-note">With quiz data</div></div>
      </div>

      <div className="grid grid-2">
        <div className="card card-pad">
          <h2 style={{marginTop:0, color:'var(--navy)', fontSize:'1.2rem'}}>Performance by topic</h2>
          {data.domain_performance.length === 0 ? (
            <div className="empty"><h3>No quiz data yet</h3><p>Take a practice quiz to see topic performance.</p><Link to="/practice" className="btn btn-primary btn-sm">Start practice</Link></div>
          ) : (
            <div style={{display:'grid', gap:'0.85rem'}}>
              {data.domain_performance.map(d => (
                <div key={d.topic}>
                  <div style={{display:'flex', justifyContent:'space-between', gap:'1rem', fontSize:'.92rem', marginBottom:'.25rem'}}>
                    <span style={{fontWeight:600, color:'var(--navy)'}}>{d.topic}</span>
                    <span className="muted">{d.percent}% ({d.correct}/{d.total})</span>
                  </div>
                  <div className="progress"><span style={{width:`${d.percent}%`}} /></div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card card-pad">
          <h2 style={{marginTop:0, color:'var(--navy)', fontSize:'1.2rem'}}>Recent quiz attempts</h2>
          {data.recent_attempts.length === 0 ? (
            <p className="muted">No submitted quiz attempts yet.</p>
          ) : (
            <div className="table-wrap">
              <table>
                <thead><tr><th>Date</th><th>Mode</th><th>Score</th><th></th></tr></thead>
                <tbody>
                  {data.recent_attempts.map(a => (
                    <tr key={a.id}>
                      <td>{a.started_at ? new Date(a.started_at).toLocaleDateString() : '—'}</td>
                      <td style={{textTransform:'capitalize'}}>{a.mode.replace('_',' ')}</td>
                      <td>{a.score_percent != null ? `${a.score_percent}% (${a.correct_count}/${a.question_count})` : '—'}</td>
                      <td><Link to={`/quiz/${a.id}/results`}>Review</Link></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <p className="disclaimer" style={{marginTop:'1.5rem'}}>
        <strong>How to read this:</strong> Scores reflect performance on practice questions in this app. They help identify areas to review, but they do not guarantee certification exam outcomes.
      </p>
    </div>
  );
}
