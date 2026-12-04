import { useEffect, useState } from 'react';
import Button from '../components/Button';
import { listUsers } from '../services/adminService';
import { formatTime } from '../services/format';

export default function AdminPage() {
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { listUsers(page).then(setData).catch((e) => setError(e.message)); }, [page]);
  if (!data) return <p className="muted">{error || 'Loading…'}</p>;
  return (
    <>
      <div className="page-head"><h1>Admin · Users</h1><span className="muted">{data.total} registered</span></div>
      {error && <div className="alert">{error}</div>}
      <div className="card table-wrap">
        <table>
          <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th></tr></thead>
          <tbody>{data.users.map((u) => <tr key={u.id}><td>{u.name}</td><td>{u.email}</td><td>{u.role}</td><td>{formatTime(u.createdAt)}</td></tr>)}</tbody>
        </table>
      </div>
      <div className="actions" style={{ marginTop: 12 }}>
        <Button disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</Button>
        <span className="muted">Page {data.page} of {data.pages}</span>
        <Button disabled={page >= data.pages} onClick={() => setPage(page + 1)}>Next</Button>
      </div>
    </>
  );
}
