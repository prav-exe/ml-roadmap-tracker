export default function ProgressRing({ value = 0, size = 220, stroke = 10, label, sublabel, gradientId = 'ringGrad' }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--accent-1)" />
            <stop offset="50%" stopColor="var(--accent-2)" />
            <stop offset="100%" stopColor="var(--accent-3)" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} stroke="rgba(255,255,255,.06)" strokeWidth={stroke} fill="none" />
        <circle cx={size / 2} cy={size / 2} r={r} stroke={`url(#${gradientId})`} strokeWidth={stroke} fill="none"
          strokeDasharray={c} strokeDashoffset={offset} strokeLinecap="round"
          style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%', transition: 'stroke-dashoffset 1s cubic-bezier(.22,1,.36,1)' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
        <div className="text-[56px] font-semibold tracking-tight leading-none" style={{ fontFeatureSettings: "'tnum'" }}>
          {Math.round(value)}<span className="text-2xl" style={{ color: 'var(--muted)' }}>%</span>
        </div>
        {label && <div className="text-[11.5px] font-mono uppercase tracking-widest mt-1" style={{ color: 'var(--muted)' }}>{label}</div>}
        {sublabel && <div className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>{sublabel}</div>}
      </div>
    </div>
  );
}
