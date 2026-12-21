// Loading indicator. `fullPage` centres it on the screen.
export default function Loader({ label = 'Loading...', fullPage = false }) {
  return (
    <div className={fullPage ? 'loader-page' : 'loader-inline'} role="status">
      <span className="spinner" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
