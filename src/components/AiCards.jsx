import { useState } from 'react';
import { ask, summarise } from '../services/taskService';
import { Link } from '../routes/router';
import Button from './Button';

export function SummaryCard({ taskId }) {
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  async function run() {
    setBusy(true);
    try { setText((await summarise(taskId)).summary); } catch (e) { setText(e.message); }
    setBusy(false);
  }
  return (
    <section className="card stack">
      <h2 style={{ margin: 0 }}>AI Summary</h2>
      <p className={`pre ${text ? '' : 'muted'}`} aria-live="polite">{text || 'No summary yet.'}</p>
      <Button variant="primary" onClick={run} disabled={busy}>{busy ? 'Summarising…' : 'Summarise'}</Button>
      <span className="muted">Simulated locally from the task details.</span>
    </section>
  );
}

export function AskCard({ taskId }) {
  const [question, setQuestion] = useState('');
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    if (!question.trim()) return;
    setBusy(true);
    try { setResult(await ask(taskId, question)); } catch (err) { setResult({ answer: err.message, sources: [] }); }
    setBusy(false);
  }
  return (
    <section className="card stack">
      <h2 style={{ margin: 0 }}>Ask Your Documents</h2>
      <form className="stack" onSubmit={submit}>
        <input aria-label="Question" placeholder="Ask a question…" maxLength="500" value={question} onChange={(e) => setQuestion(e.target.value)} />
        <Button type="submit" variant="primary" disabled={busy || !question.trim()}>Ask</Button>
      </form>
      {result && <p className="pre" aria-live="polite">{result.answer}</p>}
      <footer className="muted">
        Sources: {result?.sources.length ? result.sources.map((s, i) => (
          <span key={s.taskId}>{i > 0 && ', '}<Link to={`/tasks/${s.taskId}`}>{s.title}</Link></span>
        )) : 'none yet'}
      </footer>
    </section>
  );
}
