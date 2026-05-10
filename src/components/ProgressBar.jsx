export default function ProgressBar({ value = 0, height = 6, accent }) {
  return (
    <div className="bar" style={{ height }}>
      <div
        className="bar-fill"
        style={{
          width: `${Math.min(100, Math.max(0, value))}%`,
          background: accent || 'linear-gradient(90deg, var(--accent-1), var(--accent-2))',
        }}
      />
    </div>
  );
}
