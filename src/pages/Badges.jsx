import Icon from '../components/Icon';
import Reveal from '../components/Reveal';
import { BADGES } from '../data/roadmap';

const BADGE_GLYPHS = {
  'math-starter': '\u2211',
  'python-ready': '{ }',
  'first-model': '\u25CE',
  'kaggle-beginner': '\u25C7',
  'deep-learning': '\u25C8',
  'portfolio-builder': '\u2605',
};

export default function BadgesPage({ progress }) {
  const earned = BADGES.filter(b => b.condition(progress.completed));
  const locked = BADGES.filter(b => !b.condition(progress.completed));

  return (
    <div className="flex flex-col gap-10 pb-16">
      <Reveal as="header">
        <div className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-widest border"
          style={{ background: 'rgba(255,255,255,.03)', borderColor: 'var(--border-soft)', color: 'var(--muted)' }}>
          <Icon name="badge" size={13} /> Achievement badges
        </div>
        <h1 className="text-[clamp(36px,4.2vw,52px)] leading-[1.05] tracking-tighter font-semibold mt-1.5 mb-2.5">
          Collect them all.
        </h1>
        <p className="max-w-[56ch] text-base" style={{ color: 'var(--text-2)' }}>
          Earn badges as you hit milestones in your ML journey.
        </p>
      </Reveal>

      {/* Summary */}
      <Reveal className="rounded-[var(--radius-xl)] border p-6"
        style={{
          background: 'linear-gradient(135deg, color-mix(in oklch, var(--warn) 12%, transparent), rgba(255,255,255,.02))',
          borderColor: 'color-mix(in oklch, var(--warn) 25%, var(--border))',
        }}>
        <div className="flex items-center gap-3 mb-1">
          <Icon name="badge" size={24} className="text-[var(--warn)]" />
          <h2 className="text-lg font-bold" style={{ color: 'var(--warn)' }}>{earned.length} / {BADGES.length} Badges Earned</h2>
        </div>
        <p className="text-sm" style={{ color: 'var(--text-2)' }}>Keep learning to unlock more badges!</p>
      </Reveal>

      {/* Earned */}
      {earned.length > 0 && (
        <Reveal>
          <h3 className="font-semibold mb-4">Earned</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {earned.map((badge, i) => (
              <Reveal key={badge.id} delay={i * 60}
                className="flex flex-col items-center gap-3 rounded-[var(--radius-lg)] border p-5 text-center"
                style={{
                  background: 'linear-gradient(135deg, color-mix(in oklch, var(--warn) 12%, transparent), rgba(255,255,255,.02))',
                  borderColor: 'color-mix(in oklch, var(--warn) 30%, var(--border-soft))',
                  boxShadow: '0 0 20px color-mix(in oklch, var(--warn) 20%, transparent)',
                }}>
                <div className="w-16 h-16 rounded-full grid place-items-center text-3xl font-mono"
                  style={{ background: 'color-mix(in oklch, var(--warn) 18%, transparent)', color: 'var(--warn)' }}>
                  {BADGE_GLYPHS[badge.id] || '\u2605'}
                </div>
                <div>
                  <p className="text-sm font-semibold" style={{ color: 'var(--warn)' }}>{badge.title}</p>
                  <p className="text-xs mt-1" style={{ color: 'var(--text-2)' }}>{badge.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>
      )}

      {/* Locked */}
      {locked.length > 0 && (
        <Reveal>
          <h3 className="font-semibold mb-4">Locked</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {locked.map((badge, i) => (
              <Reveal key={badge.id} delay={i * 60}
                className="flex flex-col items-center gap-3 rounded-[var(--radius-lg)] border p-5 text-center opacity-50"
                style={{
                  background: 'rgba(255,255,255,.02)',
                  borderColor: 'var(--border-soft)',
                }}>
                <div className="w-16 h-16 rounded-full grid place-items-center text-3xl"
                  style={{ background: 'rgba(255,255,255,.04)', color: 'var(--muted)' }}>
                  <Icon name="lock" size={28} />
                </div>
                <div>
                  <p className="text-sm font-semibold" style={{ color: 'var(--muted)' }}>{badge.title}</p>
                  <p className="text-xs mt-1" style={{ color: 'var(--muted-2)' }}>{badge.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>
      )}
    </div>
  );
}
