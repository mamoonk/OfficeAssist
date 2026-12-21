import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

export function RegisterPage() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(name, email, password);
      nav('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Unable to create account.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container auth-wrap">
      <div className="card auth-card">
        <div className="eyebrow">Start learning</div>
        <h1>Create your free account</h1>
        <p className="sub">Save progress, quiz results, and flashcard reviews across sessions.</p>
        {error && <div className="form-error" role="alert">{error}</div>}
        <form onSubmit={onSubmit}>
          <div className="field">
            <label htmlFor="name">Name</label>
            <input id="name" value={name} onChange={e => setName(e.target.value)} required autoComplete="name" placeholder="Your name" />
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} required autoComplete="email" />
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} required minLength={8} autoComplete="new-password" />
            <div className="field-hint">At least 8 characters.</div>
          </div>
          <button className="btn btn-primary" type="submit" disabled={loading} style={{width:'100%', justifyContent:'center'}}>
            {loading ? 'Creating account...' : 'Create free account'}
          </button>
        </form>
        <p className="small muted" style={{marginTop:'1rem'}}>By creating an account, you agree to use this educational tool responsibly and not enter real patient information.</p>
        <div className="auth-alt">Already have an account? <Link to="/login">Log in</Link></div>
      </div>
    </div>
  );
}
