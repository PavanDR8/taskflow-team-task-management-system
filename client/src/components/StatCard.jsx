// One number on the dashboard. `tone` controls the coloured edge.
export default function StatCard({ label, value, tone = 'neutral', note }) {
  return (
    <div className={`stat-card stat-${tone}`}>
      <p className="stat-label">{label}</p>
      <p className="stat-value">{value}</p>
      {note && <p className="stat-note">{note}</p>}
    </div>
  );
}
