import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Brain, CheckCircle2, ClipboardCheck, Clock, LineChart, Shield, Stethoscope } from 'lucide-react';
import { useAuth } from '../auth/AuthContext';

export function LandingPage() {
  const { user } = useAuth();
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <div className="eyebrow">Free medical office learning</div>
            <h1>Build the skills for medical office work.</h1>
            <p className="lead">
              MedOffice Academy helps beginners and certification candidates learn medical office fundamentals, practice real-world administrative scenarios, and track progress — all in one free, web-based platform.
            </p>
            <div className="hero-actions">
              <Link to={user ? '/dashboard' : '/register'} className="btn btn-primary">{user ? 'Go to dashboard' : 'Start learning free'}</Link>
              <Link to="/courses" className="btn btn-secondary">Explore courses</Link>
            </div>
            <div className="hero-points">
              <span><CheckCircle2 size={16} color="var(--teal)" /> No subscriptions</span>
              <span><CheckCircle2 size={16} color="var(--teal)" /> Practice-focused lessons</span>
              <span><CheckCircle2 size={16} color="var(--teal)" /> Progress tracking</span>
            </div>
          </div>
          <div className="card hero-panel">
            <h3>What you'll practice</h3>
            <ul className="checklist">
              <li><span className="icon"><ClipboardCheck size={18} /></span><span>Scheduling, registration, and front-desk workflows</span></li>
              <li><span className="icon"><Shield size={18} /></span><span>Privacy, professionalism, and safe communication</span></li>
              <li><span className="icon"><BookOpen size={18} /></span><span>Medical terminology and healthcare office basics</span></li>
              <li><span className="icon"><Brain size={18} /></span><span>Quiz questions with explanations and flashcard review</span></li>
            </ul>
            <div className="notice" style={{marginTop:'1rem'}}>
              <strong>Educational use only.</strong> Practice scenarios use fictional data. This is not medical, legal, or official certification advice.
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="features">
        <div className="container">
          <div className="eyebrow">Built for learning</div>
          <h2 className="section-title">Everything you need to study with confidence</h2>
          <p className="section-sub">A structured path from beginner fundamentals to exam-style practice and workplace readiness.</p>
          <div className="grid grid-3">
            <Feature icon={<BookOpen size={20} />} title="Structured lessons" text="Short, clear lessons with objectives, key terms, examples, and practical office context." />
            <Feature icon={<ClipboardCheck size={20} />} title="Practice quizzes" text="Topic practice and exam-style questions with explanations so you learn from every attempt." />
            <Feature icon={<Brain size={20} />} title="Flashcards" text="Review key terms and concepts with spaced repetition to strengthen recall over time." />
            <Feature icon={<LineChart size={20} />} title="Progress tracking" text="See completion, quiz performance, and weak areas so you know what to study next." />
            <Feature icon={<Stethoscope size={20} />} title="Realistic simulations" text="Practice scheduling, messages, and front-office decisions using fictional patient scenarios." />
            <Feature icon={<Clock size={20} />} title="Study at your pace" text="Pick up where you left off with a dashboard built around your next best action." />
          </div>
        </div>
      </section>

      <section className="section" id="curriculum" style={{paddingTop: 0}}>
        <div className="container">
          <div className="eyebrow">Curriculum</div>
          <h2 className="section-title">Core MOA topics</h2>
          <p className="section-sub">The curriculum covers the knowledge and workflows used in medical office environments.</p>
          <div className="grid grid-2">
            <div className="card card-pad">
              <ul className="list-clean">
                {[
                  'Healthcare foundations & medical terminology',
                  'Communication and professionalism',
                  'Law, ethics, privacy, and compliance',
                  'Scheduling and coordination',
                ].map((t) => <li key={t} style={{padding:'0.75rem 0'}}><span style={{color:'var(--teal)', fontWeight:700, marginRight:8}}>•</span>{t}</li>)}
              </ul>
            </div>
            <div className="card card-pad">
              <ul className="list-clean">
                {[
                  'Patient encounters and records (EHR/EMR basics)',
                  'Insurance, billing, and revenue cycle basics',
                  'Medical office operations and workflow',
                  'Certification review and workplace readiness',
                ].map((t) => <li key={t} style={{padding:'0.75rem 0'}}><span style={{color:'var(--teal)', fontWeight:700, marginRight:8}}>•</span>{t}</li>)}
              </ul>
            </div>
          </div>
          <p className="small muted" style={{marginTop:'1rem'}}>Certification pathway content (including NHA CMAA) should be verified against the current official exam blueprint before use for exam claims.</p>
        </div>
      </section>

      <section className="section" style={{paddingTop:0}}>
        <div className="container">
          <div className="card card-pad" style={{display:'flex', justifyContent:'space-between', gap:'1rem', alignItems:'center', flexWrap:'wrap', background:'linear-gradient(135deg, #f3f9fb, #eef7f5)'}}>
            <div>
              <h2 style={{margin:'0 0 0.35rem', color:'var(--navy)'}}>Ready to start?</h2>
              <p className="muted" style={{margin:0}}>Create a free account to save your progress, or explore the course catalog first.</p>
            </div>
            <div style={{display:'flex', gap:'0.75rem', flexWrap:'wrap'}}>
              <Link to={user ? '/dashboard' : '/register'} className="btn btn-primary">{user ? 'Open dashboard' : 'Create free account'}</Link>
              <Link to="/courses" className="btn btn-secondary">Browse courses</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Feature({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="card feature-card">
      <div className="feature-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}
