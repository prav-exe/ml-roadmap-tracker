import Icon from '../components/Icon';
import ProgressBar from '../components/ProgressBar';
import StatusPill from '../components/StatusPill';
import CompleteBox from '../components/CompleteBox';
import Reveal from '../components/Reveal';
import { DAILY_TASKS, STAGES, TOTAL_DAYS } from '../data/roadmap';

const TIER_BADGE = {
  essential: { label: 'Essential', color: 'var(--accent-3)', bg: 'color-mix(in oklch, var(--accent-3) 12%, transparent)' },
  recommended: { label: 'Recommended', color: 'var(--accent-1)', bg: 'color-mix(in oklch, var(--accent-1) 12%, transparent)' },
  additional: { label: 'Additional', color: 'var(--muted)', bg: 'rgba(255,255,255,.04)' },
};

function getTopicResources(stageId, topicId) {
  const stage = STAGES.find(s => s.id === stageId);
  if (!stage) return [];
  const topic = stage.topics.find(t => t.id === topicId);
  return topic ? topic.resources : [];
}

export default function DailyPath({ progress, completeDailyTask, isCompleted, markComplete, markIncomplete }) {
  const day = progress.dailyTaskDay;
  const today = DAILY_TASKS.find(t => t.day === day) || DAILY_TASKS[0];
  const next = DAILY_TASKS.find(t => t.day === day + 1);
  const todayResources = getTopicResources(today.stageId, today.topicId);

  return (
    <div className="flex flex-col gap-10 pb-16">
      <Reveal as="header">
        <div className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-widest border"
          style={{ background: 'rgba(255,255,255,.03)', borderColor: 'var(--border-soft)', color: 'var(--muted)' }}>
          <Icon name="calendar" size={13} /> Daily learning path
        </div>
        <h1 className="text-[clamp(36px,4.2vw,52px)] leading-[1.05] tracking-tighter font-semibold mt-1.5 mb-2.5">
          One mission. One day. Compounded.
        </h1>
        <p className="max-w-[56ch] text-base" style={{ color: 'var(--text-2)' }}>
          A {TOTAL_DAYS}-day interleaved path across all three foundation tracks and projects. Essential resources first, then deeper dives.
        </p>
      </Reveal>

      {/* Mission briefing */}
      <Reveal className="relative rounded-[var(--radius-xl)] border p-[36px_40px] overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, rgba(255,255,255,.04), rgba(255,255,255,.015))',
          borderColor: 'var(--border)',
        }}>
        <div className="absolute top-[-50%] right-[-10%] w-[60%] h-[200%] pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at 50% 50%, color-mix(in oklch, var(--accent-2) 30%, transparent), transparent 60%)',
            filter: 'blur(60px)',
          }} />
        <div className="relative">
          <div className="flex items-center justify-between mb-4">
            <div className="text-[11px] font-mono uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
              // Mission briefing · Day {String(day).padStart(2, '0')}/{TOTAL_DAYS}
            </div>
            <StatusPill status="active" />
          </div>

          <h2 className="text-[36px] leading-[1.15] font-semibold tracking-tight mb-6 max-w-[30ch]" style={{ textWrap: 'balance' }}>
            {today.task}
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
            {[
              ['Track', STAGES.find(s => s.id === today.stageId)?.title || 'Unknown'],
              ['Priority', (TIER_BADGE[today.tier] || TIER_BADGE.essential).label],
              ['XP reward', '+10 XP'],
              ['Unlocks', `Day ${day + 1}`],
            ].map(([label, val]) => (
              <div key={label} className="flex flex-col gap-1 p-[12px_14px] rounded-xl border"
                style={{ background: 'rgba(0,0,0,.25)', borderColor: 'var(--border-soft)' }}>
                <span className="text-xs" style={{ color: 'var(--muted)' }}>{label}</span>
                <b className="text-base font-semibold tracking-tight">{val}</b>
              </div>
            ))}
          </div>

          {/* Resources for today's mission */}
          {todayResources.length > 0 && (
            <div className="mb-[22px]">
              <div className="text-xs mb-2.5 font-mono uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
                Resources for this mission
              </div>
              <div className="flex flex-col gap-2">
                {todayResources.map(r => {
                  const rDone = isCompleted?.(r.id);
                  return (
                    <div key={r.id} className="flex items-center gap-3 px-4 py-3 rounded-[14px] border transition-all hover:border-[var(--border)]"
                      style={{
                        background: 'rgba(0,0,0,.2)',
                        borderColor: rDone ? 'color-mix(in oklch, var(--accent-3) 30%, var(--border-soft))' : 'var(--border-soft)',
                      }}>
                      {isCompleted && (
                        <CompleteBox done={rDone} onToggle={() => rDone ? markIncomplete(r.id) : markComplete(r.id)} size={18} />
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium truncate">{r.title}</div>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-[10px] px-1.5 py-0.5 rounded font-mono uppercase border"
                            style={{
                              color: r.type === 'YouTube' ? 'oklch(0.74 0.18 25)' : r.type === 'Course' ? 'var(--accent-1)' : r.type === 'Book' ? 'var(--accent-2)' : 'var(--accent-3)',
                              borderColor: 'color-mix(in oklch, currentColor 25%, transparent)',
                              background: 'color-mix(in oklch, currentColor 8%, transparent)',
                            }}>
                            {r.type}
                          </span>
                          <span className="text-[10px]" style={{ color: 'var(--muted)' }}>{r.difficulty} · {r.time}</span>
                        </div>
                      </div>
                      <a href={r.url} target="_blank" rel="noopener noreferrer"
                        className="shrink-0 inline-flex items-center gap-1.5 px-3 py-[7px] rounded-[9px] text-xs font-medium border transition-all hover:-translate-y-px"
                        style={{
                          background: 'linear-gradient(180deg, color-mix(in oklch, var(--accent-1) 18%, transparent), rgba(255,255,255,.03))',
                          borderColor: 'color-mix(in oklch, var(--accent-1) 40%, transparent)',
                          color: 'var(--accent-1)',
                        }}>
                        Open <Icon name="external" size={12} />
                      </a>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="p-4 rounded-[14px] border mb-[22px]"
            style={{ background: 'rgba(255,255,255,.025)', borderColor: 'var(--border-soft)' }}>
            <div className="text-xs mb-1.5" style={{ color: 'var(--muted)' }}>Why this matters</div>
            <p className="text-sm max-w-[70ch]" style={{ color: 'var(--text-2)' }}>
              Tasks are interleaved across math, coding, and courses so concepts reinforce each other. Essential resources come first, then recommended deep dives, then projects to apply it all.
            </p>
          </div>

          <div className="flex gap-3 mb-[22px]">
            <button onClick={() => completeDailyTask(day)} className="inline-flex items-center gap-2 px-[18px] py-[11px] rounded-xl text-sm font-medium text-white border transition-all"
              style={{
                background: 'linear-gradient(180deg, color-mix(in oklch, var(--accent-1) 70%, transparent), color-mix(in oklch, var(--accent-2) 55%, transparent))',
                borderColor: 'color-mix(in oklch, var(--accent-1) 60%, transparent)',
                boxShadow: '0 8px 24px -8px color-mix(in oklch, var(--accent-2) 70%, transparent), 0 1px 0 rgba(255,255,255,.15) inset',
              }}>
              <Icon name="play" size={16} /> Start task
            </button>
            <button onClick={() => completeDailyTask(day)} className="inline-flex items-center gap-2 px-[18px] py-[11px] rounded-xl text-sm font-medium border transition-all"
              style={{ background: 'rgba(255,255,255,.03)', borderColor: 'var(--border-soft)' }}>
              <Icon name="check" size={16} /> Mark complete
            </button>
          </div>

          {next && (
            <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-dashed text-[13.5px]"
              style={{ background: 'rgba(0,0,0,.2)', borderColor: 'var(--border-soft)' }}>
              <span className="text-xs" style={{ color: 'var(--muted)' }}>Tomorrow ›</span>
              <span>{next.task}</span>
            </div>
          )}
        </div>
      </Reveal>

      {/* Day list */}
      <Reveal>
        <div className="flex items-baseline justify-between mb-[18px]">
          <h2 className="text-[22px] font-semibold tracking-tight">The full {TOTAL_DAYS}-day plan</h2>
          <span style={{ color: 'var(--muted)' }}>{progress.dailyCompleted.length}/{TOTAL_DAYS} done</span>
        </div>
        <div className="flex flex-col gap-1.5">
          {DAILY_TASKS.map((t, i) => {
            const done = progress.dailyCompleted.includes(t.day);
            const current = t.day === day;
            const stage = STAGES.find(s => s.id === t.stageId);
            const tierBadge = TIER_BADGE[t.tier] || TIER_BADGE.essential;
            const resources = getTopicResources(t.stageId, t.topicId);
            return (
              <Reveal key={t.day} delay={Math.min(i * 25, 250)}
                className={`flex items-center gap-4 px-4 py-3 rounded-xl border transition-all hover:bg-[rgba(255,255,255,.035)] ${done ? 'opacity-55' : ''}`}
                style={{
                  background: current ? 'color-mix(in oklch, var(--accent-1) 6%, rgba(255,255,255,.025))' : 'rgba(255,255,255,.02)',
                  borderColor: current ? 'var(--accent-1)' : 'var(--border-soft)',
                  boxShadow: current ? '0 0 0 1px color-mix(in oklch, var(--accent-1) 25%, transparent)' : 'none',
                }}>
                <div className="w-8 h-8 rounded-[10px] grid place-items-center text-xs font-semibold font-mono shrink-0"
                  style={{
                    background: done ? 'color-mix(in oklch, var(--accent-3) 18%, transparent)' : current ? 'color-mix(in oklch, var(--accent-1) 22%, transparent)' : 'rgba(255,255,255,.04)',
                    color: done ? 'var(--accent-3)' : current ? 'var(--accent-1)' : 'var(--muted)',
                  }}>
                  {done ? <Icon name="check" size={14} /> : String(t.day).padStart(2, '0')}
                </div>
                <div className="flex-1 min-w-0">
                  <div className={`text-sm font-medium ${done ? 'line-through' : ''}`} style={{ textDecorationColor: done ? 'var(--muted-2)' : undefined }}>
                    {t.task}
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs" style={{ color: 'var(--muted)' }}>
                      {stage?.title || ''}
                    </span>
                    <span className="text-[9px] px-1.5 py-0.5 rounded font-mono uppercase"
                      style={{ color: tierBadge.color, background: tierBadge.bg }}>
                      {tierBadge.label}
                    </span>
                  </div>
                </div>
                {/* Resource links */}
                <div className="hidden sm:flex items-center gap-1.5 shrink-0">
                  {resources.slice(0, 2).map(r => (
                    <a key={r.id} href={r.url} target="_blank" rel="noopener noreferrer"
                      title={r.title}
                      className="inline-flex items-center gap-1 px-2 py-[5px] rounded-lg text-[10px] font-medium border transition-all hover:-translate-y-px hover:border-[var(--border)]"
                      style={{ background: 'rgba(255,255,255,.03)', borderColor: 'var(--border-soft)', color: 'var(--accent-1)' }}>
                      <Icon name="external" size={10} />
                      <span className="max-w-[80px] truncate">{r.title.split('—')[0].split('—')[0].trim()}</span>
                    </a>
                  ))}
                </div>
                {current && <StatusPill status="active" />}
              </Reveal>
            );
          })}
        </div>
      </Reveal>
    </div>
  );
}
