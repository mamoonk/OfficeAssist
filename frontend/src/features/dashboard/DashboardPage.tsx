import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Brain, CheckCircle2, Clock, Target } from 'lucide-react';
import { api } from '../../api/client';
import { useAuth } from '../auth/AuthContext';

type DashboardData = {
  stats: {
    lessons_completed: number;
    lessons_in_progress: number;
    lessons_total: number;
    completion_percent: number;
    quizzes_taken: number;
    average_score: number | null;
    due_flashcards: number;
  };
  continue_learning: { lesson_id: string; lesson_title: string; module_title?: string; course_title?: string; course_slug?: string } | null;
  recent_attempts: Array<{ id: string; mode: string; status: string; score_percent: number | null; correct_count: number | null; question_count: number; started_at: string }>;
  domain_performance: Array<{ topic: string; correct: number; total: number; percent: number }>;
  recommendations: Array<{ type: string; title: string; reason: string; lesson_id?: string; topic?: string }>;
};

export function DashboardPage() {
  const { user } = useAuth();
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const d = await api.get<DashboardData>('/api/v1/dashboard');
        setData(d);
      } catch (e: any) {
        setError(e.message || 'Failed to load dashboard.');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <div className="container page"><p className="muted">Loading your dashboard...</p></div>;
  if (error) return <div className="container page"><div className="form-error">{error}</div></div>;
  if (!data) return null;

  const s = data.stats;
  return (
    <div className="container page">
      <div className="welcome">
        <div>
          <div className="eyebrow">Dashboard</div>
          <h1>Welcome back{user?.display_name ? `, ${user.display_name.split(' ')[0]}` : ''}</h1>
          <p>Keep building your medical office skills. Here’s what to do next.</p>
        </div>
        <Link to="/courses" className="btn btn-secondary">Browse courses</Link>
      </div>

      <div className="grid grid-4" style={{marginBottom: '1rem'}}>
        <div className="card stat">
          <div className="stat-label">Lessons completed</div>
          <div className="stat-value">{s.lessons_completed}<span style={{fontSize:'1rem', color:'var(--muted)', fontWeight:600}}>/{s.lessons_total}</span></div>
          <div className="stat-note">{s.completion_percent}% complete</div>
        </div>
        <div className="card stat">
          <div className="stat-label">Average quiz score</div>
          <div className="stat-value">{s.average_score == null ? '—' : `${s.average_score}%`}</div>
          <div className="stat-note">{s.quizzes_taken} quiz attempt{s.quizzes_taken === 1 ? '' : 's'}</div>
        </div>
        <div className="card stat">
          <div className="stat-label">Flashcards due</div>
          <div className="stat-value">{s.due_flashcards}</div>
          <div className="stat-note">Ready for review now</div>
        </div>
        <div className="card stat">
          <div className="stat-label">In progress</div>
          <div className="stat-value">{s.lessons_in_progress}</div>
          <div className="stat-note">Lessons started</div>
        </div>
      </div>

      <div className="grid grid-2" style={{marginBottom:'1rem'}}>
        <div className="card card-pad">
          <div style={{display:'flex', justifyContent:'space-between', gap:'1rem', alignItems:'start', marginBottom:'0.75rem'}}>
            <div>
              <div className="eyebrow">Continue learning</div>
              <h2 style={{margin:'0 0 0.25rem', color:'var(--navy)', fontSize:'1.3rem'}}>Pick up where you left off</h2>
            </div>
            <BookOpen size={20} color="var(--teal)" />
          </div>
          {data.continue_learning ? (
            <div>
              <p className="muted" style={{marginTop:0}}>{data.continue_learning.course_title}{data.continue_learning.module_title ? ` · ${data.continue_learning.module_title}` : ''}</p>
              <div style={{fontWeight:700, color:'var(--navy)', marginBottom:'1rem', fontSize:'1.05rem'}}>{data.continue_learning.lesson_title}</div>
              <Link to={`/lessons/${data.continue_learning.lesson_id}`} className="btn btn-primary">Continue lesson <ArrowRight size={16} /></Link>
            </div>
          ) : (
            <div className="empty">
              <h3>Start your first lesson</h3>
              <p>Explore the course catalog and begin with Healthcare Foundations.</p>
              <Link to="/courses" className="btn btn-primary">Go to courses</Link>
            </div>
          )}
        </div>

        <div className="card card-pad">
          <div style={{display:'flex', justifyContent:'space-between', gap:'1rem', alignItems:'start', marginBottom:'0.75rem'}}>
            <div>
              <div className="eyebrow">Recommended next step</div>
              <h2 style={{margin:'0 0 0.25rem', color:'var(--navy)', fontSize:'1.3rem'}}>Study smarter</h2>
            </div>
            <Target size={20} color="var(--teal)" />
          </div>
          {data.recommendations.length === 0 ? (
            <p className="muted">Complete a lesson or quiz to get personalized recommendations.</p>
          ) : (
            <ul className="list-clean">
              {data.recommendations.map((r, i) => (
                <li key={i} style={{padding:'0.75rem 0'}}>
                  <div style={{fontWeight:600, color:'var(--navy)'}}>{r.title}</div>
                  <div className="small muted">{r.reason}</div>
                  {r.type === 'lesson' && r.lesson_id && <Link to={`/lessons/${r.lesson_id}`} className="small" style={{fontWeight:600}}>Open lesson →</Link>}
                  {r.type === 'flashcards' && <Link to="/flashcards" className="small" style={{fontWeight:600}}>Review flashcards →</Link>}
                  {r.type === 'review_topic' && <Link to="/practice" className="small" style={{fontWeight:600}}>Practice this topic →</Link>}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="grid grid-2">
        <div className="card card-pad">
          <h2 style={{margin:'0 0 0.75rem', color:'var(--navy)', fontSize:'1.2rem'}}>Recent quiz attempts</h2>
          {data.recent_attempts.length === 0 ? (
            <div className="empty">
              <h3>No quizzes yet</h3>
              <p>Test your knowledge with a practice quiz.</p>
              <Link to="/practice" className="btn btn-secondary">Start practice</Link>
            </div>
          ) : (
            <div className="table-wrap">
              <table>
                <thead><tr><th>Date</th><th>Mode</th><th>Score</th><th></th></tr></thead>
                <tbody>
                  {data.recent_attempts.map(a => (
                    <tr key={a.id}>
                      <td>{new Date(a.started_at).toLocaleDateString()}</td>
                      <td style={{textTransform:'capitalize'}}>{a.mode.replace('_',' ')}</td>
                      <td>{a.status === 'submitted' ? `${a.score_percent}% (${a.correct_count}/${a.question_count})` : <span className="badge badge-warn">In progress</span>}</td>
                      <td>{a.status === 'submitted' ? <Link to={`/quiz/${a.id}/results`}>Review</Link> : <Link to={`/quiz/${a.id}`}>Continue</Link>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="card card-pad">
          <h2 style={{margin:'0 0 0.75rem', color:'var(--navy)', fontSize:'1.2rem'}}>Topic performance</h2>
          {data.domain_performance.length === 0 ? (
            <p className="muted">Take a quiz to see topic-level performance.</p>
          ) : (
            <div style={{display:'grid', gap:'0.75rem'}}>
              {data.domain_performance.map(d => (
                <div key={d.topic}>
                  <div style={{display:'flex', justifyContent:'space-between', gap:'1rem', fontSize:'.92rem', marginBottom:'0.25rem'}}>
                    <span style={{color:'var(--navy)', fontWeight:600}}>{d.topic}</span>
                    <span className="muted">{d.percent}% ({d.correct}/{d.total})</span>
                  </div>
                  <div className="progress" aria-label={`${d.topic} ${d.percent}%`}><span style={{width:`${d.percent}%`}} /></div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <p className="disclaimer" style={{marginTop:'1.5rem'}}>
        <strong>Note:</strong> Progress and scores are study indicators to guide learning. They do not guarantee certification exam results.
      </p>
    </div>
  );
}
