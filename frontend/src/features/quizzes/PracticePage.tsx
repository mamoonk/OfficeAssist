import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../../api/client';

type Course = { id: string; title: string; modules: { id: string; title: string }[] };
type Attempt = { id: string; mode: string; status: string; score_percent: number | null; correct_count: number | null; question_count: number; started_at: string; };

export function PracticePage() {
  const nav = useNavigate();
  const [courses, setCourses] = useState<Course[]>([]);
  const [history, setHistory] = useState<Attempt[]>([]);
  const [moduleId, setModuleId] = useState('');
  const [mode, setMode] = useState<'practice'|'mock_exam'>('practice');
  const [count, setCount] = useState(10);
  const [timeLimit, setTimeLimit] = useState<number | ''>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const [c, h] = await Promise.all([
          api.get<Course[]>('/api/v1/courses').then(async (list) => {
            // fetch details for modules
            const details = await Promise.all(list.map(x => api.get<Course>(`/api/v1/courses/${x.slug}`)));
            return details;
          }),
          api.get<Attempt[]>('/api/v1/quizzes/history'),
        ]);
        setCourses(c);
        setHistory(h);
      } catch (e: any) {
        // non-fatal
      }
    })();
  }, []);

  async function startQuiz(e: React.FormEvent) {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      const payload: any = { mode, question_count: count };
      if (moduleId) payload.module_id = moduleId;
      if (mode === 'mock_exam') payload.time_limit_seconds = timeLimit ? Number(timeLimit) * 60 : 30 * 60;
      else if (timeLimit) payload.time_limit_seconds = Number(timeLimit) * 60;
      const res = await api.post<any>('/api/v1/quizzes/start', payload);
      nav(`/quiz/${res.attempt.id}`);
    } catch (e: any) {
      setError(e.message || 'Could not start quiz.');
    } finally {
      setLoading(false);
    }
  }

  const modules = courses.flatMap(c => c.modules.map(m => ({ ...m, courseTitle: c.title })));

  return (
    <div className="container page">
      <div className="page-header">
        <div className="eyebrow">Practice</div>
        <h1>Question bank & quizzes</h1>
        <p>Practice by topic or take a timed mock exam. Explanations are shown after submission so you can learn from every question.</p>
      </div>

      <div className="grid grid-2" style={{alignItems:'start'}}>
        <div className="card card-pad">
          <h2 style={{marginTop:0, color:'var(--navy)'}}>Start a quiz</h2>
          {error && <div className="form-error">{error}</div>}
          <form onSubmit={startQuiz}>
            <div className="field">
              <label htmlFor="mode">Mode</label>
              <select id="mode" value={mode} onChange={e => setMode(e.target.value as any)}>
                <option value="practice">Practice (learn as you go)</option>
                <option value="mock_exam">Mock exam (timed)</option>
              </select>
              <div className="field-hint">{mode === 'mock_exam' ? 'Timed practice exam. Answers and explanations are shown after submission.' : 'Practice mode. Answers and explanations are shown after you submit the quiz.'}</div>
            </div>
            <div className="field">
              <label htmlFor="module">Topic area (optional)</label>
              <select id="module" value={moduleId} onChange={e => setModuleId(e.target.value)}>
                <option value="">All topics</option>
                {modules.map(m => <option key={m.id} value={m.id}>{m.courseTitle} — {m.title}</option>)}
              </select>
            </div>
            <div className="grid grid-2">
              <div className="field">
                <label htmlFor="count">Number of questions</label>
                <select id="count" value={count} onChange={e => setCount(Number(e.target.value))}>
                  {[5,10,15,20,30].map(n => <option key={n} value={n}>{n} questions</option>)}
                </select>
              </div>
              <div className="field">
                <label htmlFor="time">Time limit (minutes, optional)</label>
                <input id="time" type="number" min={1} max={120} placeholder={mode === 'mock_exam' ? '30' : 'No limit'} value={timeLimit} onChange={e => setTimeLimit(e.target.value ? Number(e.target.value) : '')} />
              </div>
            </div>
            <button className="btn btn-primary" type="submit" disabled={loading}>{loading ? 'Starting...' : 'Start quiz'}</button>
          </form>
          <p className="small muted" style={{marginTop:'1rem', marginBottom:0}}>Mock exams are unofficial practice tools. Verify current official exam requirements before relying on any certification pathway.</p>
        </div>

        <div className="card card-pad">
          <h2 style={{marginTop:0, color:'var(--navy)'}}>Recent attempts</h2>
          {history.length === 0 ? (
            <p className="muted">No attempts yet. Start a quiz to build your history.</p>
          ) : (
            <div className="table-wrap">
              <table>
                <thead><tr><th>Date</th><th>Mode</th><th>Score</th><th></th></tr></thead>
                <tbody>
                  {history.map(a => (
                    <tr key={a.id}>
                      <td>{new Date(a.started_at).toLocaleString()}</td>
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
      </div>
    </div>
  );
}
