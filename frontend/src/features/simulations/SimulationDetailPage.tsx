import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../../api/client';

type Sim = {
  id: string; title: string; category: string; description: string;
  scenario_json: { setting?: string; patient?: any; steps?: Array<{ id: string; prompt: string; options: { id: string; text: string }[] }> };
};
type Result = { score: number; correct: number; total: number; details: Record<string, { chosen: string; correct: string; is_correct: boolean; feedback: string }> };

export function SimulationDetailPage() {
  const { simulationId } = useParams();
  const [sim, setSim] = useState<Sim | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<Result | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    (async () => {
      try { setSim(await api.get<Sim>(`/api/v1/simulations/${simulationId}`)); }
      catch (e: any) { setError(e.message || 'Failed to load simulation.'); }
      finally { setLoading(false); }
    })();
  }, [simulationId]);

  async function submit() {
    if (!sim) return;
    setSubmitting(true); setError('');
    try {
      const res = await api.post<Result>(`/api/v1/simulations/${sim.id}/submit`, { responses: answers });
      setResult(res);
    } catch (e: any) {
      setError(e.message || 'Could not submit simulation.');
    } finally {
      setSubmitting(false);
    }
  }

  function reset() {
    setAnswers({});
    setResult(null);
  }

  if (loading) return <div className="container page"><p className="muted">Loading simulation...</p></div>;
  if (error && !sim) return <div className="container page"><div className="form-error">{error}</div></div>;
  if (!sim) return null;

  const steps = sim.scenario_json?.steps || [];

  return (
    <div className="container page">
      <div style={{marginBottom:'1rem'}}><Link to="/simulations" className="small" style={{fontWeight:600}}>← Back to simulations</Link></div>
      <div className="page-header">
        <div className="eyebrow">{sim.category}</div>
        <h1>{sim.title}</h1>
        <p>{sim.description}</p>
      </div>

      <div className="card card-pad" style={{marginBottom:'1rem', background:'#f7fbfd'}}>
        <strong style={{color:'var(--navy)'}}>Scenario</strong>
        <p style={{margin:'0.4rem 0 0', color:'#44586a'}}>{sim.scenario_json?.setting}</p>
        {sim.scenario_json?.patient && (
          <p className="small muted" style={{margin:'0.5rem 0 0'}}>
            Fictional patient: {sim.scenario_json.patient.name} (DOB {sim.scenario_json.patient.dob}, Phone {sim.scenario_json.patient.phone})
          </p>
        )}
      </div>

      {result && (
        <div className="card result-banner" style={{marginBottom:'1rem'}}>
          <div className="muted">Your score</div>
          <div className="result-score">{Math.round(result.score)}%</div>
          <div style={{marginTop:'.5rem', color:'var(--muted)'}}>{result.correct} of {result.total} decisions were best-practice choices.</div>
        </div>
      )}

      {error && <div className="form-error">{error}</div>}

      <div style={{display:'grid', gap:'1rem'}}>
        {steps.map((step, i) => {
          const chosen = answers[step.id];
          const detail = result?.details?.[step.id];
          return (
            <div key={step.id} className="card question-card">
              <div className="badge" style={{marginBottom:'0.75rem'}}>Step {i + 1}</div>
              <p className="question-stem" style={{fontSize:'1.02rem'}}>{step.prompt}</p>
              <div>
                {step.options.map(opt => {
                  const selected = chosen === opt.id;
                  const isCorrect = detail?.correct === opt.id;
                  const isChosenWrong = detail && detail.chosen === opt.id && !detail.is_correct;
                  let cls = 'quiz-option';
                  if (detail && isCorrect) cls += ' correct';
                  else if (isChosenWrong) cls += ' incorrect';
                  else if (selected) cls += ' selected';
                  return (
                    <label key={opt.id} className={cls} style={{cursor: result ? 'default' : 'pointer'}}>
                      <input
                        type="radio"
                        name={step.id}
                        checked={selected}
                        disabled={!!result}
                        onChange={() => setAnswers(a => ({ ...a, [step.id]: opt.id }))}
                      />
                      <span>{opt.text}</span>
                      {detail && isCorrect && <span className="small" style={{marginLeft:'auto', color:'#1f7a55', fontWeight:700}}>Best choice</span>}
                    </label>
                  );
                })}
              </div>
              {detail && (
                <div className="explanation">
                  <h4>{detail.is_correct ? 'Good choice' : 'Feedback'}</h4>
                  <p style={{margin:0, color:'#44586a'}}>{detail.feedback || (detail.is_correct ? 'This was the best response.' : 'Review the best-practice choice highlighted above.')}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div style={{display:'flex', gap:'0.75rem', marginTop:'1.25rem', flexWrap:'wrap'}}>
        {!result ? (
          <button className="btn btn-primary" onClick={submit} disabled={submitting || Object.keys(answers).length === 0}>
            {submitting ? 'Submitting...' : 'Submit simulation'}
          </button>
        ) : (
          <button className="btn btn-primary" onClick={reset}>Try again</button>
        )}
        <Link to="/simulations" className="btn btn-secondary">All simulations</Link>
      </div>
    </div>
  );
}
