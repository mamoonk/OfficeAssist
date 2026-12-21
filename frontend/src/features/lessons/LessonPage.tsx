import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../../api/client';
import { useAuth } from '../auth/AuthContext';

type Lesson = {
  id: string; module_id: string; course_id: string; course_title: string; module_title: string;
  slug: string; title: string; summary: string; body_json: any[]; learning_objectives: string[];
  estimated_minutes: number; completed: boolean; next_lesson_id: string | null; prev_lesson_id: string | null;
};
type Course = { id: string; slug: string; title: string; modules: { id: string; title: string; lessons: { id: string; title: string; completed: boolean }[] }[] };

function Block({ block }: { block: any }) {
  if (block.type === 'heading') {
    if (block.level === 3) return <h3>{block.text}</h3>;
    return <h2>{block.text}</h2>;
  }
  if (block.type === 'paragraph') return <p>{block.text}</p>;
  if (block.type === 'list') {
    if (block.style === 'ol') return <ol>{(block.items || []).map((it: string, i: number) => <li key={i}>{it}</li>)}</ol>;
    return <ul>{(block.items || []).map((it: string, i: number) => <li key={i}>{it}</li>)}</ul>;
  }
  if (block.type === 'callout') {
    return (
      <div className={block.variant === 'key-term' ? 'key-term' : 'callout'}>
        {block.title && <strong>{block.title}: </strong>}
        <span>{block.text}</span>
      </div>
    );
  }
  if (block.type === 'table') {
    return (
      <div className="table-wrap" style={{margin:'1rem 0'}}>
        <table>
          <thead><tr>{(block.headers || []).map((h: string, i: number) => <th key={i}>{h}</th>)}</tr></thead>
          <tbody>
            {(block.rows || []).map((row: string[], ri: number) => (
              <tr key={ri}>{row.map((cell, ci) => <td key={ci}>{cell}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  return null;
}

export function LessonPage() {
  const { lessonId } = useParams();
  const nav = useNavigate();
  const { user } = useAuth();
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  async function load() {
    if (!lessonId) return;
    setLoading(true); setError(''); setMsg('');
    try {
      const l = await api.get<Lesson>(`/api/v1/lessons/${lessonId}`);
      setLesson(l);
      // find course for sidebar
      const courses = await api.get<Course[]>('/api/v1/courses');
      const match = courses.find(c => c.id === l.course_id);
      if (match) {
        const detail = await api.get<Course>(`/api/v1/courses/${match.slug}`);
        setCourse(detail);
      }
    } catch (e: any) {
      setError(e.message || 'Failed to load lesson.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, [lessonId]);

  const moduleLessons = useMemo(() => {
    if (!course || !lesson) return [];
    const mod = course.modules.find(m => m.id === lesson.module_id);
    return mod?.lessons || [];
  }, [course, lesson]);

  async function markComplete() {
    if (!lesson) return;
    if (!user) { nav('/login'); return; }
    setSaving(true); setMsg('');
    try {
      await api.put(`/api/v1/lessons/${lesson.id}/progress`, { status: 'completed', completion_percent: 100 });
      setLesson({ ...lesson, completed: true });
      setMsg('Lesson marked complete.');
      // refresh sidebar completion
      if (course) {
        const detail = await api.get<Course>(`/api/v1/courses/${course.slug}`);
        setCourse(detail);
      }
    } catch (e: any) {
      setMsg(e.message || 'Could not save progress.');
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <div className="container page"><p className="muted">Loading lesson...</p></div>;
  if (error) return <div className="container page"><div className="form-error">{error}</div></div>;
  if (!lesson) return null;

  return (
    <div className="container page">
      <div style={{marginBottom:'1rem'}}>
        <Link to={course ? `/courses/${course.slug}` : '/courses'} className="small" style={{fontWeight:600}}>← Back to {lesson.course_title}</Link>
      </div>
      <div className="lesson-layout">
        <div className="card lesson-content">
          <div className="eyebrow">{lesson.module_title}</div>
          <h1 style={{marginBottom:'0.35rem'}}>{lesson.title}</h1>
          <p className="muted" style={{marginTop:0}}>{lesson.summary} · {lesson.estimated_minutes} min</p>

          {lesson.learning_objectives?.length > 0 && (
            <div className="callout">
              <strong>Learning objectives</strong>
              <ul style={{margin:'0.5rem 0 0'}}>
                {lesson.learning_objectives.map((o, i) => <li key={i}>{o}</li>)}
              </ul>
            </div>
          )}

          {lesson.body_json?.map((block: any, i: number) => <Block key={i} block={block} />)}

          <div style={{marginTop:'2rem', paddingTop:'1rem', borderTop:'1px solid var(--border)', display:'flex', gap:'0.75rem', flexWrap:'wrap', alignItems:'center'}}>
            {user ? (
              <button className="btn btn-primary" onClick={markComplete} disabled={saving || lesson.completed}>
                {lesson.completed ? 'Completed ✓' : (saving ? 'Saving...' : 'Mark lesson complete')}
              </button>
            ) : (
              <Link to="/register" className="btn btn-primary">Create free account to save progress</Link>
            )}
            {lesson.prev_lesson_id && <Link to={`/lessons/${lesson.prev_lesson_id}`} className="btn btn-secondary">Previous</Link>}
            {lesson.next_lesson_id && <Link to={`/lessons/${lesson.next_lesson_id}`} className="btn btn-secondary">Next lesson</Link>}
            {!lesson.next_lesson_id && <Link to="/practice" className="btn btn-secondary">Practice questions</Link>}
          </div>
          {msg && <p className="small" style={{marginTop:'0.75rem', color: lesson.completed ? 'var(--success)' : 'var(--danger)'}}>{msg}</p>}
        </div>

        <aside className="card card-pad lesson-aside">
          <div style={{fontWeight:700, color:'var(--navy)', marginBottom:'0.25rem'}}>In this module</div>
          <div className="small muted" style={{marginBottom:'0.75rem'}}>{lesson.module_title}</div>
          <ul className="list-clean">
            {moduleLessons.map((l, i) => (
              <li key={l.id} className={`lesson-nav-item ${l.id === lesson.id ? 'active' : ''} ${l.completed ? 'done' : ''}`}>
                <span className="status">{l.completed ? '✓' : i + 1}</span>
                <Link to={`/lessons/${l.id}`}>{l.title}</Link>
              </li>
            ))}
          </ul>
          <div style={{marginTop:'1rem', paddingTop:'1rem', borderTop:'1px solid var(--border)'}}>
            <Link to="/practice" className="btn btn-secondary btn-sm" style={{width:'100%', justifyContent:'center'}}>Practice this topic</Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
