import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../../api/client';

type Lesson = { id: string; title: string; summary: string; estimated_minutes: number; sort_order: number; completed: boolean; };
type Module = { id: string; title: string; summary: string; sort_order: number; lessons: Lesson[] };
type Course = { id: string; slug: string; title: string; summary: string; level: string; estimated_minutes: number; progress_percent: number; modules: Module[]; };

export function CourseDetailPage() {
  const { slug } = useParams();
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    (async () => {
      try { setCourse(await api.get<Course>(`/api/v1/courses/${slug}`)); }
      catch (e: any) { setError(e.message || 'Failed to load course.'); }
      finally { setLoading(false); }
    })();
  }, [slug]);

  if (loading) return <div className="container page"><p className="muted">Loading course...</p></div>;
  if (error) return <div className="container page"><div className="form-error">{error}</div></div>;
  if (!course) return null;

  const firstIncomplete = course.modules.flatMap(m => m.lessons).find(l => !l.completed) || course.modules[0]?.lessons[0];

  return (
    <div className="container page">
      <div className="page-header">
        <div className="eyebrow">Course</div>
        <h1>{course.title}</h1>
        <p>{course.summary}</p>
        <div style={{display:'flex', gap:'0.75rem', flexWrap:'wrap', marginTop:'1rem', alignItems:'center'}}>
          <span className="badge badge-teal">{course.level}</span>
          <span className="small muted">~{course.estimated_minutes} min</span>
          <span className="small muted">{course.progress_percent}% complete</span>
          {firstIncomplete && <Link to={`/lessons/${firstIncomplete.id}`} className="btn btn-primary btn-sm">Continue learning</Link>}
        </div>
      </div>

      <div style={{maxWidth: 900}}>
        <div className="card card-pad" style={{marginBottom:'1rem'}}>
          <div style={{display:'flex', justifyContent:'space-between', gap:'1rem', fontSize:'.9rem', color:'var(--muted)', marginBottom:'.35rem'}}>
            <span>Overall progress</span><span>{course.progress_percent}%</span>
          </div>
          <div className="progress"><span style={{width:`${course.progress_percent}%`}} /></div>
        </div>

        {course.modules.map((m, mi) => (
          <div key={m.id} className="card card-pad" style={{marginBottom:'1rem'}}>
            <div style={{display:'flex', justifyContent:'space-between', gap:'1rem', alignItems:'start', flexWrap:'wrap', marginBottom:'0.5rem'}}>
              <div>
                <div className="small muted" style={{fontWeight:700, textTransform:'uppercase', letterSpacing:'.04em'}}>Module {mi + 1}</div>
                <h2 style={{margin:'0.15rem 0 0.25rem', color:'var(--navy)', fontSize:'1.25rem'}}>{m.title}</h2>
                <p className="muted" style={{margin:0}}>{m.summary}</p>
              </div>
              <span className="badge">{m.lessons.filter(l => l.completed).length}/{m.lessons.length} done</span>
            </div>
            <ul className="list-clean">
              {m.lessons.map((l, li) => (
                <li key={l.id} style={{padding:'0.85rem 0', display:'flex', justifyContent:'space-between', gap:'1rem', alignItems:'center'}}>
                  <div style={{display:'flex', gap:'0.85rem', alignItems:'flex-start'}}>
                    <div style={{width:28, height:28, borderRadius:999, background:l.completed?'var(--success-soft)':'#f3f7fa', border:`1px solid ${l.completed?'#bfe2cc':'#d7e3ee'}`, color:l.completed?'#1f7a55':'#6b7c8b', display:'grid', placeItems:'center', fontSize:'.78rem', fontWeight:700, flexShrink:0, marginTop:2}}>
                      {l.completed ? '✓' : li + 1}
                    </div>
                    <div>
                      <Link to={`/lessons/${l.id}`} style={{fontWeight:600, color:'var(--navy)'}}>{l.title}</Link>
                      <div className="small muted">{l.summary}</div>
                    </div>
                  </div>
                  <div className="small muted" style={{whiteSpace:'nowrap'}}>{l.estimated_minutes} min</div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
