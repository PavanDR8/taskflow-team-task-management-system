// Inline error with an optional "Try again" button.
export default function ErrorBanner({ message, onRetry }) {
  if (!message) return null;
  return (
    <div className="banner banner-error" role="alert">
      <span>{message}</span>
      {onRetry && <button type="button" className="btn btn-small btn-ghost" onClick={onRetry}>Try again</button>}
    </div>
  );
}
