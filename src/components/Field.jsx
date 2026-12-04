export default function Field({ label, error, children }) {
  return (
    <label className="field">
      {label}
      {children}
      {error && <span className="error-text" role="alert">{error}</span>}
    </label>
  );
}
