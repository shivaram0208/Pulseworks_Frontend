import { useEffect, useState } from 'react';
import { PRIORITIES, STATUSES } from '../services/format';
import { listTasks } from '../services/taskService';

export default function AnalyticsPage() {
  const [tasks, setTasks] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { listTasks().then((d) => setTasks(d.tasks)).catch((e) => setError(e.message)); }, []);
  if (!tasks) return <p className="muted">{error || 'Loading…'}</p>;

  const today = new Date().toLocaleDateString('en-CA');
  const done = tasks.filter((t) => t.status === 'done').length;
  const overdue = tasks.filter((t) => t.status !== 'done' && t.dueDate && t.dueDate.slice(0, 10) < today).length;
  const stats = [['Total tasks', tasks.length], ['Completed', done], ['Overdue', overdue], ['Completion', `${tasks.length ? Math.round((done / tasks.length) * 100) : 0}%`]];
  const chart = (title, list, key) => (
    <section className="card">
      <h2>{title}</h2>
      {list.map(([value, label]) => {
        const n = tasks.filter((t) => t[key] === value).length;
        return <div className="bar" key={value}><span>{label}</span><div><i style={{ width: `${tasks.length ? (n / tasks.length) * 100 : 0}%` }} /></div><span>{n}</span></div>;
      })}
    </section>
  );
  return (
    <>
      <div className="page-head"><h1>Analytics</h1></div>
      <div className="stats">{stats.map(([label, v]) => <div className="card" key={label}><span className="muted">{label}</span><strong>{v}</strong></div>)}</div>
      <div className="stack">{chart('By status', STATUSES, 'status')}{chart('By priority', PRIORITIES, 'priority')}</div>
    </>
  );
}
