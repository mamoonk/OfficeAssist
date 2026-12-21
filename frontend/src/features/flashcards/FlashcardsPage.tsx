import React, { useEffect, useState } from 'react';
import { api } from '../../api/client';

type Deck = { id: string; title: string; description: string; card_count: number; due_count: number };
type Card = { id: string; deck_id: string; front_text: string; back_text: string };

export function FlashcardsPage() {
  const [decks, setDecks] = useState<Deck[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeDeck, setActiveDeck] = useState<string | null>(null);
  const [cards, setCards] = useState<Card[]>([]);
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [reviewing, setReviewing] = useState(false);
  const [sessionDone, setSessionDone] = useState(false);
  const [reviewedCount, setReviewedCount] = useState(0);

  async function loadDecks() {
    setLoading(true);
    try { setDecks(await api.get<Deck[]>('/api/v1/flashcards/decks')); }
    catch (e: any) { setError(e.message || 'Failed to load flashcards.'); }
    finally { setLoading(false); }
  }

  useEffect(() => { loadDecks(); }, []);

  async function startReview(deckId?: string) {
    setError(''); setSessionDone(false); setReviewedCount(0); setIdx(0); setFlipped(false);
    try {
      const qs = deckId ? `?deck_id=${encodeURIComponent(deckId)}&limit=20` : '?limit=20';
      const due = await api.get<Card[]>(`/api/v1/flashcards/due${qs}`);
      setCards(due);
      setActiveDeck(deckId || '__all__');
      if (due.length === 0) setSessionDone(true);
    } catch (e: any) {
      setError(e.message || 'Failed to load due cards.');
    }
  }

  async function rate(rating: number) {
    const card = cards[idx];
    if (!card) return;
    setReviewing(true);
    try {
      await api.post(`/api/v1/flashcards/${card.id}/review`, { rating });
      const next = idx + 1;
      setReviewedCount(c => c + 1);
      if (next >= cards.length) {
        setSessionDone(true);
        setActiveDeck(null);
        await loadDecks();
      } else {
        setIdx(next);
        setFlipped(false);
      }
    } catch (e: any) {
      setError(e.message || 'Could not save review.');
    } finally {
      setReviewing(false);
    }
  }

  const current = cards[idx];

  return (
    <div className="container page">
      <div className="page-header">
        <div className="eyebrow">Flashcards</div>
        <h1>Review key concepts</h1>
        <p>Use spaced repetition to strengthen recall. Rate each card honestly to schedule the next review.</p>
      </div>

      {error && <div className="form-error">{error}</div>}

      {activeDeck && !sessionDone && current && (
        <div style={{maxWidth: 820, margin:'0 auto'}}>
          <div style={{display:'flex', justifyContent:'space-between', gap:'1rem', marginBottom:'0.75rem', alignItems:'center', flexWrap:'wrap'}}>
            <div className="muted">Card {idx + 1} of {cards.length}</div>
            <button className="btn btn-secondary btn-sm" onClick={() => { setActiveDeck(null); setCards([]); }}>Back to decks</button>
          </div>
          <div className="card flashcard" onClick={() => setFlipped(f => !f)} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setFlipped(f => !f); } }} aria-label="Flashcard. Press Enter to flip.">
            <div className="flashcard-face-label">{flipped ? 'Answer' : 'Term / Prompt'}</div>
            <div className="flashcard-text">{flipped ? current.back_text : current.front_text}</div>
            <div className="flashcard-hint">{flipped ? 'How well did you know this?' : 'Click to reveal answer'}</div>
          </div>
          {flipped && (
            <div className="rating-row">
              <button className="btn btn-secondary" disabled={reviewing} onClick={() => rate(0)}>Again</button>
              <button className="btn btn-secondary" disabled={reviewing} onClick={() => rate(1)}>Hard</button>
              <button className="btn btn-primary" disabled={reviewing} onClick={() => rate(2)}>Good</button>
              <button className="btn btn-secondary" disabled={reviewing} onClick={() => rate(3)}>Easy</button>
            </div>
          )}
        </div>
      )}

      {(!activeDeck || sessionDone) && (
        <>
          {sessionDone && (
            <div className="card card-pad" style={{marginBottom:'1rem', background:'var(--success-soft)', borderColor:'#cfe8d9'}}>
              <strong style={{color:'#1e6f4d'}}>Review session complete.</strong>
              <span style={{color:'#35624f'}}> You reviewed {reviewedCount} card{reviewedCount === 1 ? '' : 's'}.</span>
            </div>
          )}

          <div style={{display:'flex', gap:'0.75rem', marginBottom:'1rem', flexWrap:'wrap'}}>
            <button className="btn btn-primary" onClick={() => startReview(undefined)}>Review all due cards</button>
          </div>

          {loading ? <p className="muted">Loading decks...</p> : (
            <div className="grid grid-3">
              {decks.map(d => (
                <div key={d.id} className="card card-pad">
                  <div style={{display:'flex', justifyContent:'space-between', gap:'.5rem', alignItems:'start'}}>
                    <h3 style={{margin:0, color:'var(--navy)'}}>{d.title}</h3>
                    {d.due_count > 0 && <span className="badge badge-teal">{d.due_count} due</span>}
                  </div>
                  <p className="muted" style={{margin:'0.5rem 0'}}>{d.description}</p>
                  <div className="small muted" style={{marginBottom:'0.75rem'}}>{d.card_count} cards</div>
                  <button className="btn btn-secondary btn-sm" onClick={() => startReview(d.id)}>Study deck</button>
                </div>
              ))}
              {decks.length === 0 && <div className="empty" style={{gridColumn:'1/-1'}}><h3>No flashcard decks yet</h3><p>Decks will appear here once published.</p></div>}
            </div>
          )}
        </>
      )}
    </div>
  );
}
