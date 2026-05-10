import Icon from './Icon';

export default function CompleteBox({ done, onToggle, size = 22 }) {
  return (
    <button
      className={`shrink-0 grid place-items-center rounded-[7px] border transition-all duration-200 ${
        done
          ? 'border-[var(--accent-3)] text-[oklch(0.18_0.04_165)]'
          : 'bg-[rgba(255,255,255,.04)] border-[var(--border)] text-transparent hover:border-[var(--accent-3)]'
      }`}
      style={{
        width: size,
        height: size,
        ...(done ? {
          background: 'linear-gradient(135deg, var(--accent-3), color-mix(in oklch, var(--accent-3) 60%, var(--accent-1)))',
          boxShadow: '0 0 14px color-mix(in oklch, var(--accent-3) 50%, transparent)',
        } : {}),
      }}
      onClick={onToggle}
    >
      <Icon name="check" size={size * 0.65} />
    </button>
  );
}
