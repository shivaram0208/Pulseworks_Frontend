export default function Button({ variant = '', small, className = '', type = 'button', ...props }) {
  return <button type={type} className={`btn ${variant} ${small ? 'small' : ''} ${className}`} {...props} />;
}
