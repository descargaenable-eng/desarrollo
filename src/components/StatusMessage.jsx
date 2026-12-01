export function StatusMessage({ type, message, onRetry, retryLabel = 'Reintentar' }) {
  return (
    <div className={`status-box status-${type}`} role={type === 'error' ? 'alert' : 'status'}>
      {type === 'loading' && <div className="spinner" aria-hidden="true" />}
      <p>{message}</p>
      {onRetry && (
        <button type="button" className="btn-primary" onClick={onRetry}>
          {retryLabel}
        </button>
      )}
    </div>
  );
}