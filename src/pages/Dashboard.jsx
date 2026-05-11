import { useMemo } from 'react';
import Icon from '../components/Icon';
import ProgressRing from '../components/ProgressRing';
import ProgressBar from '../components/ProgressBar';
import StatusPill from '../components/StatusPill';
import Reveal from '../components/Reveal';
import { STAGES, BADGES, DAILY_TASKS, getFoundationTracks, getProjectStage } from '../data/roadmap';

export default function Dashboard({ progress, setActivePage, getStageProgress }) {
  const allItems = useMemo(() => STAGES.flatMap(s => [...s.topics.map(t => t.id), ...s.topics.flatMap(t => t.resources.map(r => r.id))]), []);
  const overall = Math.round((progress.completed.length / allItems.length) * 100);

  const foundations = getFoundationTracks();
  const projectStage = getProjectStage();

  const activeStage = useMemo(() => {
    for (const s of STAGES) {
      const sp = getStageProgress(s);
      if (sp.percent < 100) return { stage: s, ...sp };
    }
    return { stage: STAGES[STAGES.length - 1], ...getStageProgress(STAGES[STAGES.length - 1]) };
  }, [progress.completed, getStageProgress]);

  const today = DAILY_TASKS.find(t => t.day === progress.dailyTaskDay) || DAILY_TASKS[0];
  const earnedBadges = BADGES.filter(b => b.condition(progress.completed));

  const glyphs = { math: '\u2211', coding: '{ }', courses: '\u25CE', projects: '\u25C7' };
  const accentColors = { math: 'var(--accent-1)', coding: 'var(--accent-3)', courses: 'var(--accent-2)', projects: 'var(--warn)' };

  return (
    <div className="flex flex-col gap-10 pb-16">
      {/* Hero */}
      <Reveal as="section">
        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-14 items-center py-6">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-widest border"
              style={{ background: 'rgba(255,255,255,.03)', borderColor: 'var(--border-soft)', color: 'var(--muted)' }}>
              <span className="dot-live" /> Active session · Day {progress.dailyTaskDay}
            </div>
            <h1 className="text-[clamp(48px,5.5vw,76px)] leading-none tracking-tighter font-semibold mt-3.5 mb-4">
              Your ML Journey<span style={{ background: 'linear-gradient(135deg, var(--accent-1), var(--accent-2))', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>.</span>
            </h1>
            <p className="text-[17px] max-w-[52ch]" style={{ color: 'var(--text-2)' }}>
              Tracking <b style={{ color: 'var(--text)' }}>{progress.completed.length}</b> of <b style={{ color: 'var(--text)' }}>{allItems.length}</b> milestones across three parallel tracks and shipped projects.
            </p>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setActivePage('daily')} className="inline-flex items-center gap-2 px-[18px] py-[11px] rounded-xl text-sm font-medium text-white border transition-all hover:-translate-y-px"
                style={{
                  background: 'linear-gradient(180deg, color-mix(in oklch, var(--accent-1) 70%, transparent), color-mix(in oklch, var(--accent-2) 55%, transparent))',
                  borderColor: 'color-mix(in oklch, var(--accent-1) 60%, transparent)',
                  boxShadow: '0 8px 24px -8px color-mix(in oklch, var(--accent-2) 70%, transparent), 0 1px 0 rgba(255,255,255,.15) inset',
                }}>
                Resume today's mission <Icon name="arrowRight" size={16} />
              </button>
              <button onClick={() => setActivePage('roadmap')} className="inline-flex items-center gap-2 px-[18px] py-[11px] rounded-xl text-sm font-medium border transition-all hover:border-[var(--border)]"
                style={{ background: 'rgba(255,255,255,.03)', borderColor: 'var(--border-soft)' }}>
                View full roadmap
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 mt-9 pt-7 border-t" style={{ borderColor: 'var(--border-soft)' }}>
              {[
                { icon: 'bolt', label: 'XP earned', value: progress.xp.toLocaleString(), sub: `${progress.completed.length} items`, color: 'var(--accent-1)' },
                { icon: 'flame', label: 'Streak', value: `${progress.streak}d`, sub: 'Keep going', color: 'var(--warn)' },
                { icon: 'badge', label: 'Badges', value: `${earnedBadges.length}/${BADGES.length}`, sub: `${BADGES.length - earnedBadges.length} locked`, color: 'var(--accent-3)' },
                { icon: 'target', label: 'Focus', value: activeStage.stage.title.split(' ')[0], sub: `${activeStage.percent}% done`, color: 'var(--accent-2)' },
              ].map(s => (
                <div key={s.label} className="p-3.5 rounded-[14px] border transition-all hover:-translate-y-0.5 hover:border-[var(--border)]"
                  style={{ background: 'rgba(255,255,255,.025)', borderColor: 'var(--border-soft)' }}>
                  <div className="flex items-center gap-2 mb-2">
                    <span style={{ color: s.color }}><Icon name={s.icon} size={15} /></span>
                    <span className="text-[11.5px] uppercase tracking-wider font-mono" style={{ color: 'var(--muted)' }}>{s.label}</span>
                  </div>
                  <div className="text-[26px] font-semibold tracking-tight" style={{ fontFeatureSettings: "'tnum'" }}>{s.value}</div>
                  <div className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>{s.sub}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Progress Ring + Orbiting glyphs */}
          <div className="relative hidden lg:grid place-items-center">
            <ProgressRing value={overall} size={280} stroke={12} label="Overall progress" sublabel={`${progress.completed.length} of ${allItems.length} items`} />
            <div className="absolute inset-0 pointer-events-none">
              {STAGES.map((s, i) => {
                const positions = [
                  { top: '8%', left: '6%' },
                  { top: '6%', right: '4%' },
                  { bottom: '12%', left: '2%' },
                  { bottom: '8%', right: '10%' },
                ];
                return (
                  <div key={s.id} className="absolute w-11 h-11 rounded-xl grid place-items-center font-mono text-base border backdrop-blur-[10px]"
                    style={{
                      ...positions[i],
                      color: accentColors[s.id],
                      borderColor: `color-mix(in oklch, ${accentColors[s.id]} 40%, var(--border-soft))`,
                      background: 'linear-gradient(135deg, rgba(255,255,255,.04), rgba(255,255,255,.01))',
                      animation: `orbitFloat 7s var(--ease) infinite`,
                      animationDelay: `${i * 1.4}s`,
                    }}>
                    {glyphs[s.id]}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Reveal>

      {/* Today + Current Module */}
      <Reveal as="section" className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-5">
        {/* Today's mission */}
        <div className="relative rounded-[var(--radius-lg)] border p-[var(--pad-card)] overflow-hidden"
          style={{
            background: 'linear-gradient(180deg, rgba(255,255,255,.035), rgba(255,255,255,.015))',
            borderColor: 'var(--border-soft)',
            boxShadow: 'var(--shadow-card)',
          }}>
          <div className="absolute inset-[-1px] rounded-[inherit] pointer-events-none"
            style={{
              padding: '1px',
              background: 'linear-gradient(135deg, color-mix(in oklch, var(--accent-1) 60%, transparent), transparent 40%, color-mix(in oklch, var(--accent-2) 50%, transparent))',
              WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
              WebkitMaskComposite: 'xor',
              maskComposite: 'exclude',
            }} />
          <div className="absolute top-[-40%] right-[-20%] w-[60%] h-[120%] pointer-events-none"
            style={{
              background: 'radial-gradient(circle at 50% 50%, color-mix(in oklch, var(--accent-2) 30%, transparent), transparent 60%)',
              filter: 'blur(40px)',
            }} />
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-1.5 text-[10.5px] font-mono uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
                <Icon name="calendar" size={13} /> Today's mission · Day {today.day}
              </div>
              <StatusPill status="active" />
            </div>
            <h3 className="text-2xl font-semibold tracking-tight mb-1.5" style={{ textWrap: 'balance' }}>{today.task}</h3>
            <div className="flex items-center gap-2.5 flex-wrap my-2.5">
              <span className="px-2 py-0.5 rounded-[7px] text-[11.5px] border" style={{ background: 'rgba(255,255,255,.04)', borderColor: 'var(--border-soft)', color: 'var(--text-2)' }}>
                {STAGES.find(s => s.id === today.stageId)?.title || 'Math Foundation'}
              </span>
              <span className="w-[3px] h-[3px] rounded-full" style={{ background: 'var(--muted-2)' }} />
              <span className="text-xs" style={{ color: 'var(--muted)' }}>Unlocks <b style={{ color: 'var(--text-2)' }}>Day {today.day + 1}</b></span>
            </div>
            <div className="flex gap-2.5 mt-4">
              <button onClick={() => setActivePage('daily')} className="inline-flex items-center gap-2 px-[18px] py-[11px] rounded-xl text-sm font-medium text-white border transition-all hover:-translate-y-px"
                style={{
                  background: 'linear-gradient(180deg, color-mix(in oklch, var(--accent-1) 70%, transparent), color-mix(in oklch, var(--accent-2) 55%, transparent))',
                  borderColor: 'color-mix(in oklch, var(--accent-1) 60%, transparent)',
                  boxShadow: '0 8px 24px -8px color-mix(in oklch, var(--accent-2) 70%, transparent), 0 1px 0 rgba(255,255,255,.15) inset',
                }}>
                <Icon name="play" size={16} /> Start task
              </button>
              <button onClick={() => setActivePage('daily')} className="inline-flex items-center gap-2 px-[18px] py-[11px] rounded-xl text-sm font-medium border transition-all"
                style={{ background: 'rgba(255,255,255,.03)', borderColor: 'var(--border-soft)' }}>
                Full plan <Icon name="arrowRight" size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Current module */}
        <div className="rounded-[var(--radius-lg)] border p-[var(--pad-card)]"
          style={{
            background: 'linear-gradient(180deg, rgba(255,255,255,.035), rgba(255,255,255,.015))',
            borderColor: 'var(--border-soft)',
            boxShadow: 'var(--shadow-card)',
          }}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-1.5 text-[10.5px] font-mono uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
              <Icon name="map" size={13} /> Current module
            </div>
            <span className="text-xs" style={{ color: 'var(--muted)' }}>{activeStage.done}/{activeStage.total}</span>
          </div>
          <h3 className="text-2xl font-semibold tracking-tight mb-1.5">{activeStage.stage.title}</h3>
          <p style={{ color: 'var(--muted)' }}>{activeStage.stage.description}</p>
          <div className="mt-4">
            <ProgressBar value={activeStage.percent} />
          </div>
          <div className="mt-4">
            <button onClick={() => setActivePage('roadmap')} className="inline-flex items-center gap-2 px-[18px] py-[11px] rounded-xl text-sm font-medium border transition-all"
              style={{ background: 'rgba(255,255,255,.03)', borderColor: 'var(--border-soft)' }}>
              Open module <Icon name="arrowRight" size={16} />
            </button>
          </div>
        </div>
      </Reveal>

      {/* Parallel Track Progress */}
      <Reveal as="section">
        <div className="flex items-baseline justify-between mb-[18px]">
          <h2 className="text-[22px] font-semibold tracking-tight">Foundation tracks</h2>
          <span style={{ color: 'var(--muted)' }}>{overall}% overall</span>
        </div>

        {/* Step 1: Foundation tracks side by side */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 mb-5">
          {foundations.map((s, i) => {
            const sp = getStageProgress(s);
            const accentVar = accentColors[s.id];
            return (
              <Reveal key={s.id} delay={i * 60} className="p-[22px] rounded-[var(--radius-lg)] border transition-all hover:-translate-y-px hover:border-[var(--border)]"
                style={{
                  background: 'linear-gradient(180deg, rgba(255,255,255,.03), rgba(255,255,255,.012))',
                  borderColor: 'var(--border-soft)',
                }}>
                <div className="flex items-center gap-3 mb-3.5">
                  <div className="w-12 h-12 rounded-2xl grid place-items-center font-mono text-xl border"
                    style={{
                      color: accentVar,
                      background: `color-mix(in oklch, ${accentVar} 10%, transparent)`,
                      borderColor: `color-mix(in oklch, ${accentVar} 30%, transparent)`,
                    }}>
                    {glyphs[s.id]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[10px] font-mono uppercase tracking-widest" style={{ color: 'var(--muted)' }}>{s.subtitle}</div>
                    <div className="text-base font-semibold tracking-tight truncate">{s.title}</div>
                  </div>
                </div>
                <ProgressBar value={sp.percent} />
                <div className="flex justify-between mt-2">
                  <span className="text-[22px] font-semibold tracking-tight" style={{
                    fontFeatureSettings: "'tnum'",
                    background: 'linear-gradient(180deg, var(--text), var(--muted))',
                    WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
                  }}>{sp.percent}%</span>
                  <span className="text-xs self-end" style={{ color: 'var(--muted)' }}>{sp.done}/{sp.total}</span>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Step 2: Projects */}
        {projectStage && (() => {
          const sp = getStageProgress(projectStage);
          return (
            <Reveal delay={200} className="grid grid-cols-[64px_1fr] gap-5 p-[22px] rounded-[var(--radius-lg)] border transition-all hover:-translate-y-px hover:border-[var(--border)]"
              style={{
                background: 'linear-gradient(180deg, rgba(255,255,255,.03), rgba(255,255,255,.012))',
                borderColor: 'var(--border-soft)',
              }}>
              <div className="w-16 h-16 rounded-2xl grid place-items-center font-mono text-[28px] border"
                style={{
                  color: 'var(--warn)',
                  background: 'color-mix(in oklch, var(--warn) 10%, transparent)',
                  borderColor: 'color-mix(in oklch, var(--warn) 30%, transparent)',
                }}>
                {glyphs.projects}
              </div>
              <div>
                <div className="flex items-start justify-between gap-6 mb-3.5">
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-widest" style={{ color: 'var(--muted)' }}>Step 2</div>
                    <div className="text-lg font-semibold tracking-tight">{projectStage.title}</div>
                    <div className="text-xs" style={{ color: 'var(--muted)' }}>{projectStage.description}</div>
                  </div>
                  <div className="text-right flex flex-col gap-0.5 items-end shrink-0">
                    <span className="text-[28px] font-semibold tracking-tight" style={{
                      fontFeatureSettings: "'tnum'",
                      background: 'linear-gradient(180deg, var(--text), var(--muted))',
                      WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
                    }}>{sp.percent}%</span>
                    <span className="text-xs" style={{ color: 'var(--muted)' }}>{sp.done}/{sp.total}</span>
                  </div>
                </div>
                <ProgressBar value={sp.percent} />
              </div>
            </Reveal>
          );
        })()}
      </Reveal>
    </div>
  );
}
