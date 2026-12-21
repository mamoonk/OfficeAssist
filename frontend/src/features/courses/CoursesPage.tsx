import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../api/client';

type Course = { id: string; slug: string; title: string; summary: string; level: string; estimated_minutes: number; module_count: number; lesson_count: number; progress_percent: number; };

export function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    (async () => {
      try { setCourses(await api.get<Course[]>('/api/v1/courses')); }
      catch (e: any) { setError(e.message || 'Failed to load courses.'); }
      finally { setLoading(false); }
    })();
  }, []);

  return (
    <div className="container page">
      <div className="page-header">
        <div className="eyebrow">Learn</div>
        <h1>Course catalog</h1>
        <p>Structured lessons designed for medical office assistant fundamentals and certification preparation.</p>
      </div>
      {loading && <p className="muted">Loading courses...</p>}
      {error && <div className="form-error">{error}</div>}
      {!loading && !error && courses.length === 0 && (
        <div className="empty"><h3>No courses published yet</h3><p>Check back soon.</p></div>
      )}
      <div className="grid grid-2">
        {courses.map(c => (
          <div key={c.id} className="card course-card">
            <div className="course-meta">
              <span className="badge badge-teal">{c.level}</span>
              <span className="small muted">{c.module_count} modules</span>
              <span className="small muted">{c.lesson_count} lessons</span>
              <span className="small muted">~{c.estimated_minutes} min</span>
            </div>
            <div>
              <h3>{c.title}</h3>
              <p>{c.summary}</p>
            </div>
            <div>
              <div style={{display:'flex', justifyContent:'space-between', gap:'1rem', fontSize:'.84rem', color:'var(--muted)', marginBottom:'.35rem'}}>
                <span>Progress</span><span>{c.progress_percent}%</span>
              </div>
              <div className="progress"><span style={{width:`${c.progress_percent}%`}} /></div>
            </div>
            <div className="course-footer">
              <Link to={`/courses/${c.slug}`} className="btn btn-primary btn-sm">Open course</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
