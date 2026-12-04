import { useRef, useState } from 'react';
import { PRIORITIES, STATUSES, dmyToIso, isoToDmy } from '../services/format';
import { Options } from './Badge';
import Button from './Button';
import Field from './Field';

const titleError = (title) => (title.trim().length < 3 || title.trim().length > 120 ? 'Title must be 3-120 characters' : '');
const DATE_ERROR = 'Use a real date as dd-mm-yyyy';

// Used for both creating and editing a task.
export default function TaskForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    title: initial?.title || '',
    description: initial?.description || '',
    status: initial?.status || 'todo',
    priority: initial?.priority || 'medium',
    due: isoToDmy(initial?.dueDate),
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const picker = useRef(null);
  const set = (key) => (e) => {
    setForm({ ...form, [key]: e.target.value });
    setErrors({ ...errors, [key]: '', form: '' });
  };

  async function submit(e) {
    e.preventDefault();
    const dueDate = dmyToIso(form.due);
    const next = { title: titleError(form.title), due: dueDate === undefined ? DATE_ERROR : '' };
    setErrors(next);
    if (next.title || next.due) return;
    setSaving(true);
    try {
      const { due, ...fields } = form;
      await onSubmit({ ...fields, title: form.title.trim(), dueDate });
    } catch (err) {
      setErrors({ form: err.message });
      setSaving(false);
    }
  }

  return (
    <form className="stack" onSubmit={submit} noValidate>
      {errors.form && <div className="alert" role="alert">{errors.form}</div>}
      <Field label="Title" error={errors.title}>
        <input autoFocus className={errors.title ? 'invalid' : ''} value={form.title} onChange={set('title')}
          onBlur={(e) => {
            // Clicking Cancel should not flash a validation error.
            if (e.relatedTarget?.dataset.cancel) return;
            setErrors((x) => ({ ...x, title: titleError(form.title) }));
          }} />
      </Field>
      <Field label="Description">
        <textarea rows="5" maxLength="5000" value={form.description} onChange={set('description')} />
      </Field>
      <div className="meta">
        <Field label="Status"><select value={form.status} onChange={set('status')}><Options list={STATUSES} /></select></Field>
        <Field label="Priority"><select value={form.priority} onChange={set('priority')}><Options list={PRIORITIES} /></select></Field>
        <div className="field">
          <label htmlFor="due">Due date</label>
          <div className="date">
            <input id="due" placeholder="dd-mm-yyyy" inputMode="numeric" className={errors.due ? 'invalid' : ''} value={form.due}
              onChange={set('due')} onBlur={() => dmyToIso(form.due) === undefined && setErrors((x) => ({ ...x, due: DATE_ERROR }))} />
            <Button small aria-label="Open calendar" onClick={() => picker.current?.showPicker?.()}>📅</Button>
            <input type="date" ref={picker} tabIndex={-1} aria-hidden="true" value={dmyToIso(form.due) || ''}
              onChange={(e) => { setForm({ ...form, due: isoToDmy(e.target.value) }); setErrors({ ...errors, due: '' }); }} />
          </div>
          {errors.due && <span className="error-text" role="alert">{errors.due}</span>}
        </div>
      </div>
      <div className="actions">
        <Button data-cancel="true" onMouseDown={(e) => e.preventDefault()} onClick={onCancel}>Cancel</Button>
        <Button type="submit" variant="primary" disabled={saving}>{saving ? 'Saving…' : 'Save task'}</Button>
      </div>
    </form>
  );
}
