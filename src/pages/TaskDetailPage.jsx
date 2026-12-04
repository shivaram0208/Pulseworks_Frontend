import { useCallback, useEffect, useState } from 'react';
import { AskCard, SummaryCard } from '../components/AiCards';
import Attachments from '../components/Attachments';
import { Options, PriorityBadge, StatusBadge } from '../components/Badge';
import Button from '../components/Button';
import Modal from '../components/Modal';
import TaskForm from '../components/TaskForm';
import { Link, useRouter } from '../routes/router';
import { STATUSES, formatDue } from '../services/format';
import { deleteTask, getTask, updateTask } from '../services/taskService';

// SCR-05
export default function TaskDetailPage({ id }) {
  const { navigate } = useRouter();
  const [task, setTask] = useState(null);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(false);
  const close = useCallback(() => setEditing(false), []);

  useEffect(() => { getTask(id).then((d) => setTask(d.task)).catch((e) => setError(e.message)); }, [id]);

  async function run(action) {
    try { setError(''); await action(); } catch (e) { setError(e.message); }
  }

  if (!task) return <><Link to="/tasks">← Back to tasks</Link><p className="muted">{error || 'Loading…'}</p></>;

  return (
    <>
      <p><Link to="/tasks">← Back to tasks</Link></p>
      <div className="page-head">
        <div className="row" style={{ minWidth: 0 }}>
          <h1 style={{ overflowWrap: 'anywhere' }}>{task.title}</h1>
          <StatusBadge value={task.status} /><PriorityBadge value={task.priority} />
        </div>
        <div className="row">
          <select aria-label="Change status" value={task.status} style={{ width: 'auto' }}
            onChange={(e) => { const status = e.target.value; run(async () => setTask((await updateTask(id, { status })).task)); }}>
            <Options list={STATUSES} />
          </select>
          <Button onClick={() => setEditing(true)}>Edit</Button>
          <Button variant="danger" onClick={() => window.confirm('Delete this task and its files?') && run(async () => { await deleteTask(id); navigate('/tasks'); })}>Delete</Button>
        </div>
      </div>
      {error && <div className="alert" role="alert">{error}</div>}
      <div className="detail">
        <div className="stack">
          <section className="card">
            <h2>Description</h2>
            <p className="pre">{task.description || 'No description.'}</p>
            <p className="muted">{formatDue(task.dueDate)}</p>
          </section>
          <Attachments task={task} onChange={setTask} />
        </div>
        <div className="stack">
          <SummaryCard taskId={id} />
          <AskCard taskId={id} />
        </div>
      </div>
      {editing && (
        <Modal title="Edit task" onClose={close}>
          <TaskForm initial={task} onCancel={close} onSubmit={async (body) => { setTask((await updateTask(id, body)).task); close(); }} />
        </Modal>
      )}
    </>
  );
}
