import { formatDue } from '../services/format';
import { useRouter } from '../routes/router';
import { PriorityBadge, StatusBadge } from './Badge';

export default function TaskCard({ task }) {
  const { navigate } = useRouter();
  return (
    <button type="button" className="card task" onClick={() => navigate(`/tasks/${task.id}`)}>
      <h3 className="truncate" title={task.title}>{task.title}</h3>
      <span className="row"><StatusBadge value={task.status} /><PriorityBadge value={task.priority} /></span>
      <span className="muted">{formatDue(task.dueDate)}</span>
    </button>
  );
}
