import { useAuth } from '../context/AuthContext';

export default function SettingsPage() {
  const { user, theme, setTheme } = useAuth();
  return (
    <>
      <div className="page-head"><h1>Settings</h1></div>
      <div className="stack" style={{ maxWidth: 520 }}>
        <section className="card"><h2>Profile</h2><p className="pre">{user.name}{'\n'}{user.email}{'\n'}Role: {user.role}</p></section>
        <section className="card">
          <h2>Appearance</h2>
          <label className="field">Theme
            <select value={theme} onChange={(e) => setTheme(e.target.value)}><option value="light">Light</option><option value="dark">Dark</option></select>
          </label>
        </section>
      </div>
    </>
  );
}
