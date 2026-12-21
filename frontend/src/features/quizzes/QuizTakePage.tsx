import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../../api/client';

type Question = { id: string; module_id: string; topic: string; difficulty: string; stem: string; options: { option_key: string; option_text: string }[] };
type Item = { response_id: string; question: Question; selected_option_key: string | null; marked_for_review: boolean };
type Attempt = { id: string; mode: string; status: string; started_at: string; time_limit_seconds: number | null; question_count: number };

export function QuizTakePage() {
  const { attemptId } = useParams();
  const nav = useNavigate();
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const [items, setItems] = useState<Item[]>([]);
  const [idx, setIdx] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [now, setNow] = useState(Date.now());
  const submittedRef = useRef(false);

  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get<{ attempt: Attempt; questions: Item[] }>(`/api/v1/quizzes/attempts/${attemptId}`);
        if (res.attempt.status === 'submitted') {
          nav(`/quiz/${attemptId}/results`, { replace: true });
          return;
        }
        setAttempt(res.attempt);
        setItems(res.questions);
      } catch (e: any) {
        setError(e.message || 'Failed to load quiz.');
      } finally {
        setLoading(false);
      }
    })();
  }, [attemptId]);

  const current = items[idx];
  const answeredCount = items.filter(i => i.selected_option_key).length;

  const remainingSeconds = useMemo(() => {
    if (!attempt?.time_limit_seconds) return null;
    const started = new Date(attempt.started_at).getTime();
    const end = started + attempt.time_limit_seconds * 1000;
    return Math.max(0, Math.floor((end - now) / 1000));
  }, [attempt, now]);

  useEffect(() => {
    if (remainingSeconds === 0 && attempt && attempt.status === 'in_progress' && !submittedRef.current) {
      submittedRef.current = true;
      void submit(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remainingSeconds, attempt]);

  async function saveResponse(questionId: string, selected: string | null, marked: boolean) {
    if (!attemptId) return;
    setSaving(true);
    try {
      await api.put(`/api/v1/quizzes/attempts/${attemptId}/responses/${questionId}`, {
        selected_option_key: selected,
        marked_for_review: marked,
      });
    } catch (e: any) {
      // show but don't block
      setError(e.message || 'Could not save answer.');
    } finally {
      setSaving(false);
    }
  }

  async function selectOption(optionKey: string) {
    if (!current) return;
    const updated = items.map((it, i) => i === idx ? { ...it, selected_option_key: optionKey } : it);
    setItems(updated);
    await saveResponse(current.question.id, optionKey, current.marked_for_review);
  }

  async function toggleMark() {
    if (!current) return;
    const marked = !current.marked_for_review;
    const updated = items.map((it, i) => i === idx ? { ...it, marked_for_review: marked } : it);
    setItems(updated);
    await saveResponse(current.question.id, current.selected_option_key, marked);
  }

  async function submit(auto = false) {
    if (!attemptId) return;
    if (!auto) {
      const unanswered = items.length - answeredCount;
      const ok = window.confirm(unanswered > 0
        ? `You have ${unanswered} unanswered question(s). Submit anyway?`
        : 'Submit your quiz? You will see your results and explanations.');
      if (!ok) return;
    }
    if (submittedRef.current && !auto) {
      // already auto-submitting; ignore
    }
    submittedRef.current = true;
    setSaving(true);
    try {
      await api.post(`/api/v1/quizzes/attempts/${attemptId}/submit`, {});
      nav(`/quiz/${attemptId}/results`);
    } catch (e: any) {
      setError(e.message || 'Could not submit quiz.');
      // if already submitted/expired, go to results
      try { nav(`/quiz/${attemptId}/results`); } catch {}
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <div className="container page"><p className="muted">Loading quiz...</p></div>;
  if (error && !attempt) return <div className="container page"><div className="form-error">{error}</div></div>;
  if (!attempt || !current) return <div className="container page"><p className="muted">No quiz data.</p></div>;

  const mins = remainingSeconds != null ? Math.floor(remainingSeconds / 60) : null;
  const secs = remainingSeconds != null ? remainingSeconds % 60 : null;

  return (
    <div className="container page">
      <div className="page-header" style={{display:'flex', justifyContent:'space-between', gap:'1rem', alignItems:'flex-start', flexWrap:'wrap'}}>
        <div>
          <div className="eyebrow">{attempt.mode.replace('_', ' ')} quiz</div>
          <h1 style={{marginBottom:'.25rem'}}>Question {idx + 1} of {items.length}</h1>
          <p>{answeredCount} answered · {items.length - answeredCount} remaining</p>
        </div>
        <div style={{display:'flex', gap:'0.75rem', alignItems:'center', flexWrap:'wrap'}}>
          {remainingSeconds != null && (
            <div className={`badge ${remainingSeconds < 60 ? 'badge-warn' : ''}`} aria-live="polite">
              Time left: {mins}:{String(secs).padStart(2,'0')}
            </div>
          )}
          <button className="btn btn-primary" onClick={() => submit(false)} disabled={saving}>{saving ? 'Saving...' : 'Submit quiz'}</button>
        </div>
      </div>

      {error && <div className="form-error">{error}</div>}

      <div className="quiz-layout">
        <div className="card question-card">
          <div style={{display:'flex', gap:'0.5rem', flexWrap:'wrap', marginBottom:'0.75rem'}}>
            <span className="badge">{current.question.topic}</span>
            <span className="badge" style={{textTransform:'capitalize'}}>{current.question.difficulty}</span>
            {current.marked_for_review && <span className="badge badge-warn">Marked for review</span>}
          </div>
          <p className="question-stem">{current.question.stem}</p>
          <div role="radiogroup" aria-label="Answer options">
            {current.question.options.map((opt) => {
              const selected = current.selected_option_key === opt.option_key;
              return (
                <label key={opt.option_key} className={`quiz-option ${selected ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name={`q-${current.question.id}`}
                    checked={selected}
                    onChange={() => selectOption(opt.option_key)}
                  />
                  <span className="letter">{opt.option_key}.</span>
                  <span>{opt.option_text}</span>
                </label>
              );
            })}
          </div>

          <div style={{display:'flex', justifyContent:'space-between', gap:'0.75rem', marginTop:'1.25rem', flexWrap:'wrap'}}>
            <div style={{display:'flex', gap:'0.5rem'}}>
              <button className="btn btn-secondary" onClick={() => setIdx(i => Math.max(0, i - 1))} disabled={idx === 0}>Previous</button>
              <button className="btn btn-secondary" onClick={() => setIdx(i => Math.min(items.length - 1, i + 1))} disabled={idx === items.length - 1}>Next</button>
            </div>
            <button className="btn btn-ghost" onClick={toggleMark}>{current.marked_for_review ? 'Unmark review' : 'Mark for review'}</button>
          </div>
        </div>

        <div className="card card-pad">
          <div style={{fontWeight:700, color:'var(--navy)', marginBottom:'0.75rem'}}>Questions</div>
          <div style={{display:'grid', gridTemplateColumns:'repeat(5, 1fr)', gap:'0.5rem'}}>
            {items.map((it, i) => {
              const active = i === idx;
              const answered = !!it.selected_option_key;
              const marked = it.marked_for_review;
              return (
                <button
                  key={it.response_id}
                  onClick={() => setIdx(i)}
                  aria-label={`Question ${i + 1}${answered ? ', answered' : ''}${marked ? ', marked for review' : ''}`}
                  style={{
                    height:38, borderRadius:8, border:`1px solid ${active ? 'var(--teal)' : marked ? '#e7c96a' : answered ? '#b9d9cf' : '#d6e1ea'}`,
                    background: active ? 'var(--teal-soft)' : marked ? '#fff9e6' : answered ? '#f1faf7' : '#fff',
                    color:'var(--navy)', fontWeight:700
                  }}
                >{i + 1}</button>
              );
            })}
          </div>
          <div className="small muted" style={{marginTop:'1rem'}}>
            <div><span style={{display:'inline-block', width:10, height:10, background:'#f1faf7', border:'1px solid #b9d9cf', borderRadius:2, marginRight:6}} />Answered</div>
            <div><span style={{display:'inline-block', width:10, height:10, background:'#fff9e6', border:'1px solid #e7c96a', borderRadius:2, marginRight:6}} />Marked for review</div>
          </div>
        </div>
      </div>
    </div>
  );
}
