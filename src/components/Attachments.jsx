import { useEffect, useState } from 'react';
import { attachmentUrl, deleteAttachment, uploadAttachment } from '../services/taskService';
import { MAX_FILE_BYTES, formatSize } from '../services/format';
import Button from './Button';

export function checkFile(file) {
  if (!['image/png', 'image/jpeg'].includes(file.type)) return `${file.name}: only PNG or JPG images are allowed`;
  if (file.size > MAX_FILE_BYTES) return `${file.name}: file is larger than 5 MB`;
  return '';
}

export default function Attachments({ task, onChange }) {
  const [over, setOver] = useState(false);
  const [busy, setBusy] = useState(false);
  const [problems, setProblems] = useState([]);

  // A file dropped just outside the zone must not navigate away from the app.
  useEffect(() => {
    const stop = (e) => e.preventDefault();
    window.addEventListener('dragover', stop);
    window.addEventListener('drop', stop);
    return () => { window.removeEventListener('dragover', stop); window.removeEventListener('drop', stop); };
  }, []);

  async function upload(files) {
    if (busy) return;
    const found = [];
    setBusy(true);
    for (const file of files) {
      const problem = checkFile(file);
      if (problem) { found.push(problem); continue; }
      try { onChange((await uploadAttachment(task.id, file)).task); }
      catch (err) { found.push(`${file.name}: ${err.message}`); }
    }
    setProblems(found);
    setBusy(false);
  }

  async function remove(file) {
    try { onChange((await deleteAttachment(task.id, file.id)).task); setProblems([]); }
    catch (err) { setProblems([err.message]); }
  }

  return (
    <section className="card">
      <h2>Attachments</h2>
      <ul className="files">
        {task.attachments.map((f) => (
          <li key={f.id}>
            <span><a href={attachmentUrl(task.id, f.id)} download>{f.name}</a> <span className="muted">{formatSize(f.size)}</span></span>
            <Button small variant="danger" aria-label={`Remove ${f.name}`} onClick={() => remove(f)}>x</Button>
          </li>
        ))}
      </ul>
      {problems.length > 0 && <div className="alert" role="alert" style={{ marginBottom: 12 }}>{problems.map((p) => <div key={p}>{p}</div>)}</div>}
      <label className={`drop ${over ? 'over' : ''}`}
        onDragOver={(e) => { e.preventDefault(); setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); upload([...e.dataTransfer.files]); }}>
        <strong>{busy ? 'Uploading…' : 'Drop PNG / JPG here (max 5 MB)'}</strong>
        <div className="muted">or click to choose a file</div>
        <input type="file" className="sr-only" accept="image/png,image/jpeg" multiple
          onChange={(e) => { upload([...e.target.files]); e.target.value = ''; }} />
      </label>
    </section>
  );
}
