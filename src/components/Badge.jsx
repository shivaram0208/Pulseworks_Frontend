import { PRIORITIES, STATUSES } from '../services/format';

export const StatusBadge = ({ value }) => <span className={`badge s-${value}`}>{Object.fromEntries(STATUSES)[value]}</span>;
export const PriorityBadge = ({ value }) => <span className={`badge p-${value}`}>{Object.fromEntries(PRIORITIES)[value]}</span>;
export const Options = ({ list }) => list.map(([value, label]) => <option key={value} value={value}>{label}</option>);
