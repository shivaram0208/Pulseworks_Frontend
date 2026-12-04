import { Link } from 'react-router-dom';
export function Banner(){return <div className="system-banner"><span className="pulse-dot"/>PulseWorks AI <span className="env">| development</span></div>}
export function Brand(){return <Link to="/" className="brand"><span className="brand-mark">P</span><span>PulseWorks<span className="brand-ai"> AI</span></span></Link>}
export function Status({value}){return <span className={`pill status-${(value||'todo').toLowerCase().replace(' ','-')}`}>{value}</span>}
export function Priority({value}){return <span className={`priority priority-${(value||'medium').toLowerCase()}`}><i/> {value}</span>}
export function Empty({title='Nothing here yet',sub='Create a task to get started.'}){return <div className="empty"><div className="empty-icon">✳</div><b>{title}</b><span>{sub}</span></div>}
