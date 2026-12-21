import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../../api/client';

type Result = {
  attempt: { id: string; mode: string; score_percent: number; correct_count: number; question_count: number; started_at: string; submitted_at: string | null };
  domain_summary: Record<string, { topic: string; correct: number; total: number; percent: number }>;
  results: Array<{
    question_id: string; stem: string; options: { option_key: string; option_text: string }[];
    selected_option_key: string | null; correct_answer_key: string; is_correct: boolean; explanation: string; topic: string; difficulty: string;
  }>;
  recommendations: Array<{ type: string; title: string; reason: string; lesson_id?: string }>;
};

export function QuizResultPage() {
  const { attemptId } = useParams();
  const [data, setData] = useState<Result | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    (async () => {
      try { setData(await api.get<Result>(`/api/v1/quizzes/attempts/${attemptId}/results`)); }
      catch (e: any) { setError(e.message || 'Failed to load results.'); }
      finally { setLoading(false); }
    })();
  }, [attemptId]);

  if (loading) return <div className="container page"><p className="muted">Loading results...</p></div>;
  if (error) return <div className="container page"><div className="form-error">{error}</div></div>;
  if (!data) return null;

  const a = data.attempt;
  const domains = Object.values(data.domain_summary || {});

  return (
    <div className="container page">
      <div className="page-header">
        <div className="eyebrow">Quiz results</div>
        <h1>{a.mode.replace('_', ' ')} results</h1>
        <p>Review your answers and explanations below. Use missed topics to guide your next study session.</p>
      </div>

      <div className="card result-banner" style={{display:'flex', justifyContent:'space-between', gap:'1.5rem', flexWrap:'wrap', alignItems:'center'}}>
        <div>
          <div className="muted" style={{marginBottom:'.25rem'}}>Score</div>
          <div className="result-score">{Math.round(a.score_percent)}%</div>
          <div style={{marginTop:'.5rem', color:'var(--muted)'}}>{a.correct_count} correct out of {a.question_count} questions</div>
        </div>
        <div style={{display:'flex', gap:'0.75rem', flexWrap:'wrap'}}>
          <Link to="/practice" className="btn btn-primary">Try another quiz</Link>
          <Link to="/dashboard" className="btn btn-secondary">Back to dashboard</Link>
        </div>
      </div>

      <div className="grid grid-2" style={{marginBottom:'1rem'}}>
        <div className="card card-pad">
          <h2 style={{marginTop:0, color:'var(--navy)', fontSize:'1.2rem'}}>Topic breakdown</h2>
          {domains.length === 0 ? <p className="muted">No topic breakdown available.</p> : (
            <div style={{display:'grid', gap:'0.75rem'}}>
              {domains.map(d => (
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
          <h2 style={{marginTop:0, color:'var(--navy)', fontSize:'1.2rem'}}>What to review next</h2>
          {data.recommendations.length === 0 ? (
            <p className="muted">Great work. Keep practicing to reinforce your knowledge.</p>
          ) : (
            <ul className="list-clean">
              {data.recommendations.map((r, i) => (
                <li key={i} style={{padding:'0.75rem 0'}}>
                  <div style={{fontWeight:600, color:'var(--navy)'}}>{r.title}</div>
                  <div className="small muted">{r.reason}</div>
                  {r.lesson_id && <Link to={`/lessons/${r.lesson_id}`} className="small" style={{fontWeight:600}}>Open lesson →</Link>}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <h2 style={{color:'var(--navy)', marginBottom:'0.75rem'}}>Question review</h2>
      <div style={{display:'grid', gap:'1rem'}}>
        {data.results.map((r, i) => (
          <div key={r.question_id} className="card question-card">
            <div style={{display:'flex', gap:'0.5rem', flexWrap:'wrap', marginBottom:'0.75rem', alignItems:'center'}}>
              <span className="badge">Q{i + 1}</span>
              <span className="badge">{r.topic}</span>
              {r.is_correct ? <span className="badge badge-success">Correct</span> : <span className="badge" style={{background:'#fdeeee', color:'#8f2f2f', borderColor:'#f2d6d6'}}>Incorrect</span>}
            </div>
            <p className="question-stem" style={{fontSize:'1.02rem'}}>{r.stem}</p>
            <div>
              {r.options.map(o => {
                const selected = r.selected_option_key === o.option_key;
                const correct = r.correct_answer_key === o.option_key;
                let cls = 'quiz-option';
                if (correct) cls += ' correct';
                else if (selected && !correct) cls += ' incorrect';
                return (
                  <div key={o.option_key} className={cls} style={{cursor:'default'}}>
                    <span className="letter">{o.option_key}.</span>
                    <span style={{flex:1}}>{o.option_text}</span>
                    {correct && <span className="small" style={{color:'#1f7a55', fontWeight:700}}>Correct answer</span>}
                    {selected && !correct && <span className="small" style={{color:'#8f2f2f', fontWeight:700}}>Your answer</span>}
                    {selected && correct && <span className="small" style={{color:'#1f7a55', fontWeight:700}}>Your answer</span>}
                  </div>
                );
              })}
            </div>
            <div className="explanation">
              <h4>Explanation</h4>
              <p style={{margin:0, color:'#44586a'}}>{r.explanation}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
