import { formatTime } from '../services/format';

export default function ActivityFeed({ items }) {
  return (
    <aside className="card">
      <h2>Activity</h2>
      {!items.length && <p className="muted">No activity yet.</p>}
      <ul className="feed">
        {items.map((a) => (
          <li key={a.id}><strong>{a.actor}</strong> {a.message}<div className="muted">{formatTime(a.at)}</div></li>
        ))}
      </ul>
    </aside>
  );
}
