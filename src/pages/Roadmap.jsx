import { useState, useMemo } from 'react';
import Icon from '../components/Icon';
import ProgressBar from '../components/ProgressBar';
import CompleteBox from '../components/CompleteBox';
import StatusPill from '../components/StatusPill';
import Reveal from '../components/Reveal';
import { STAGES, getFoundationTracks, getProjectStage } from '../data/roadmap';

const glyphs = { math: '\u2211', coding: '{ }', courses: '\u25CE', projects: '\u25C7' };
const accents = { math: 'var(--accent-1)', coding: 'var(--accent-3)', courses: 'var(--accent-2)', projects: 'var(--warn)' };

const TIER_COLORS = {
  essential: { color: 'var(--accent-3)', bg: 'color-mix(in oklch, var(--accent-3) 10%, transparent)', border: 'color-mix(in oklch, var(--accent-3) 25%, transparent)' },
  recommended: { color: 'var(--accent-1)', bg: 'color-mix(in oklch, var(--accent-1) 10%, transparent)', border: 'color-mix(in oklch, var(--accent-1) 25%, transparent)' },
  additional: { color: 'var(--muted)', bg: 'rgba(255,255,255,.03)', border: 'var(--border-soft)' },
};

function TopicRow({ topic, isCompleted, markComplete, markIncomplete }) {
  const [expanded, setExpanded] = useState(false);
  const tDone = isCompleted(topic.id);

  return (
    <div className="flex flex-col">
      <div className={`flex items-center gap-2.5 px-2.5 py-2 rounded-[10px] border cursor-pointer transition-all hover:bg-[rgba(255,255,255,.05)] ${tDone ? 'opacity-55' : ''}`}
        style={{ background: 'rgba(255,255,255,.02)', borderColor: expanded ? 'var(--border)' : 'var(--border-soft)' }}
        onClick={() => setExpanded(!expanded)}>
        <CompleteBox done={tDone} onToggle={(e) => { e.stopPropagation(); tDone ? markIncomplete(topic.id) : markComplete(topic.id); }} size={18} />
        <span className="flex-1 text-[13px]">{topic.title}</span>
        <span className="text-[10px]" style={{ color: 'var(--muted)' }}>{topic.resources.length}r</span>
        <Icon name={expanded ? 'chevronDown' : 'chevron'} size={13} className="opacity-40" />
      </div>

      {expanded && topic.resources.length > 0 && (
        <div className="flex flex-col gap-1 ml-4 mt-1 mb-1">
          {topic.resources.map(r => {
            const rDone = isCompleted(r.id);
            const tierStyle = TIER_COLORS[r.tier] || TIER_COLORS.additional;
            return (
              <div key={r.id} className={`flex items-center gap-2.5 px-3 py-2 rounded-lg border transition-all ${rDone ? 'opacity-50' : ''}`}
                style={{ background: 'rgba(0,0,0,.15)', borderColor: 'var(--border-soft)' }}>
                <CompleteBox done={rDone} onToggle={() => rDone ? markIncomplete(r.id) : markComplete(r.id)} size={16} />
                <div className="flex-1 min-w-0">
                  <div className="text-[12.5px] font-medium truncate">{r.title}</div>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="text-[9px] px-1 py-[1px] rounded font-mono uppercase border"
                      style={{ color: tierStyle.color, background: tierStyle.bg, borderColor: tierStyle.border }}>
                      {r.tier}
                    </span>
                    <span className="text-[9px]" style={{ color: 'var(--muted)' }}>{r.type} · {r.difficulty} · {r.time}</span>
                  </div>
                </div>
                <a href={r.url} target="_blank" rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-1 px-2 py-[5px] rounded-lg text-[10.5px] font-medium border transition-all hover:-translate-y-px hover:border-[var(--border)]"
                  style={{
                    background: 'rgba(255,255,255,.03)',
                    borderColor: 'var(--border-soft)',
                    color: 'var(--accent-1)',
                  }}
                  onClick={e => e.stopPropagation()}>
                  Open <Icon name="external" size={10} />
                </a>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function Roadmap({ isCompleted, markComplete, markIncomplete, getStageProgress, progress }) {
  const foundations = getFoundationTracks();
  const projectStage = getProjectStage();

  const stageStatus = useMemo(() => STAGES.map((s, i) => {
    const sp = getStageProgress(s);
    let status = 'locked';
    if (sp.percent === 100) status = 'done';
    else if (s.step === 1 || sp.done > 0) status = 'active';
    else {
      const anyFoundation = foundations.some(f => getStageProgress(f).percent >= 30);
      if (anyFoundation) status = 'active';
    }
    return { ...s, ...sp, status };
  }), [progress.completed, getStageProgress]);

  const foundationStatus = stageStatus.filter(s => s.step === 1);
  const projectStatus = stageStatus.find(s => s.step === 2);

  const foundationOverall = useMemo(() => {
    let total = 0, done = 0;
    for (const s of foundationStatus) { total += s.total; done += s.done; }
    return { total, done, percent: total > 0 ? Math.round((done / total) * 100) : 0 };
  }, [foundationStatus]);

  return (
    <div className="flex flex-col gap-10 pb-16">
      <Reveal as="header" className="flex items-start justify-between gap-8 py-2">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-widest border"
            style={{ background: 'rgba(255,255,255,.03)', borderColor: 'var(--border-soft)', color: 'var(--muted)' }}>
            <Icon name="map" size={13} /> Learning roadmap
          </div>
          <h1 className="text-[clamp(36px,4.2vw,52px)] leading-[1.05] tracking-tighter font-semibold mt-1.5 mb-2.5" style={{ textWrap: 'balance' }}>
            From first vector to shipped model.
          </h1>
          <p className="max-w-[56ch] text-base" style={{ color: 'var(--text-2)' }}>
            Two steps. Three parallel foundation tracks, then projects. Click any topic to see its resources.
          </p>
        </div>
        <div className="hidden md:flex flex-col gap-2 p-[14px_18px] rounded-[14px] border min-w-[200px]"
          style={{ background: 'rgba(255,255,255,.025)', borderColor: 'var(--border-soft)' }}>
          {[
            ['Foundation tracks', '3'],
            ['Topics', String(STAGES.reduce((a, s) => a + s.topics.length, 0))],
            ['Resources', String(STAGES.reduce((a, s) => a + s.topics.reduce((b, t) => b + t.resources.length, 0), 0))],
          ].map(([l, v]) => (
            <div key={l} className="flex justify-between gap-6">
              <span className="text-xs" style={{ color: 'var(--muted)' }}>{l}</span>
              <b className="font-semibold text-sm" style={{ fontFeatureSettings: "'tnum'" }}>{v}</b>
            </div>
          ))}
        </div>
      </Reveal>

      {/* STEP 1: Foundation Tracks (Parallel) */}
      <Reveal as="section">
        <div className="flex items-center gap-3 mb-2">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-widest border"
            style={{
              background: 'linear-gradient(135deg, color-mix(in oklch, var(--accent-1) 15%, transparent), color-mix(in oklch, var(--accent-2) 10%, transparent))',
              borderColor: 'color-mix(in oklch, var(--accent-1) 30%, var(--border-soft))',
              color: 'var(--accent-1)',
            }}>
            Step 1
          </div>
          <h2 className="text-[22px] font-semibold tracking-tight">Learn the Foundations</h2>
          <span className="ml-auto text-xs" style={{ color: 'var(--muted)' }}>{foundationOverall.percent}% complete</span>
        </div>
        <p className="text-sm mb-6" style={{ color: 'var(--muted)' }}>
          Work through all three tracks in parallel — math, coding, and courses reinforce each other.
        </p>

        {/* Parallel tracks grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {foundationStatus.map((s, i) => {
            const accentVar = accents[s.id];
            return (
              <Reveal key={s.id} delay={i * 80}
                className="flex flex-col rounded-[var(--radius-lg)] border transition-all hover:border-[var(--border)]"
                style={{
                  background: 'linear-gradient(180deg, rgba(255,255,255,.035), rgba(255,255,255,.012))',
                  borderColor: 'var(--border-soft)',
                }}>
                {/* Track header */}
                <div className="p-5 pb-3">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-[14px] grid place-items-center font-mono text-xl border"
                      style={{
                        color: s.status === 'locked' ? 'var(--muted)' : accentVar,
                        background: `color-mix(in oklch, ${accentVar} 10%, transparent)`,
                        borderColor: `color-mix(in oklch, ${accentVar} 30%, transparent)`,
                      }}>
                      {glyphs[s.id]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[10px] font-mono uppercase tracking-widest" style={{ color: 'var(--muted)' }}>{s.subtitle}</div>
                      <h3 className="text-lg font-semibold tracking-tight truncate">{s.title}</h3>
                    </div>
                    <StatusPill status={s.status === 'done' ? 'done' : 'active'} />
                  </div>
                  <p className="text-xs mb-3" style={{ color: 'var(--muted)' }}>{s.description}</p>
                  <ProgressBar value={s.percent} />
                  <div className="flex justify-between mt-1.5">
                    <span className="text-[22px] font-semibold tracking-tight" style={{
                      fontFeatureSettings: "'tnum'",
                      background: 'linear-gradient(180deg, var(--text), var(--muted))',
                      WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
                    }}>{s.percent}%</span>
                    <span className="text-xs self-end" style={{ color: 'var(--muted)' }}>{s.done}/{s.total}</span>
                  </div>
                </div>

                {/* Topics list with expandable resources */}
                <div className="flex flex-col gap-1 px-3 pb-4">
                  {s.topics.map(t => (
                    <TopicRow key={t.id} topic={t} isCompleted={isCompleted} markComplete={markComplete} markIncomplete={markIncomplete} />
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
      </Reveal>

      {/* Connection arrow between steps */}
      <Reveal className="flex justify-center py-2">
        <div className="flex flex-col items-center gap-2">
          <div className="w-[2px] h-10" style={{
            background: 'linear-gradient(180deg, var(--accent-1), var(--accent-2), var(--warn))',
            boxShadow: '0 0 12px color-mix(in oklch, var(--accent-2) 40%, transparent)',
          }} />
          <div className="w-10 h-10 rounded-full grid place-items-center border"
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,.04), rgba(255,255,255,.01))',
              borderColor: 'color-mix(in oklch, var(--warn) 40%, var(--border-soft))',
              color: 'var(--warn)',
            }}>
            <Icon name="chevronDown" size={20} />
          </div>
          <div className="w-[2px] h-6" style={{
            background: 'linear-gradient(180deg, var(--warn), transparent)',
          }} />
        </div>
      </Reveal>

      {/* STEP 2: Projects */}
      {projectStatus && (
        <Reveal as="section">
          <div className="flex items-center gap-3 mb-2">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-widest border"
              style={{
                background: 'color-mix(in oklch, var(--warn) 15%, transparent)',
                borderColor: 'color-mix(in oklch, var(--warn) 30%, var(--border-soft))',
                color: 'var(--warn)',
              }}>
              Step 2
            </div>
            <h2 className="text-[22px] font-semibold tracking-tight">Start Building Projects</h2>
            <span className="ml-auto text-xs" style={{ color: 'var(--muted)' }}>{projectStatus.percent}% complete</span>
          </div>
          <p className="text-sm mb-6" style={{ color: 'var(--muted)' }}>
            Apply everything you've learned. Viewable anytime, but best started after building your foundations.
          </p>

          <div className={`rounded-[var(--radius-lg)] border p-6 transition-all ${projectStatus.status === 'locked' ? 'opacity-55' : ''}`}
            style={{
              background: 'linear-gradient(180deg, rgba(255,255,255,.035), rgba(255,255,255,.012))',
              borderColor: 'var(--border-soft)',
            }}>
            <div className="flex justify-between items-start gap-6 mb-[18px]">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-[18px] grid place-items-center font-mono text-[28px] border"
                  style={{
                    color: projectStatus.status === 'locked' ? 'var(--muted)' : 'var(--warn)',
                    background: 'color-mix(in oklch, var(--warn) 10%, transparent)',
                    borderColor: 'color-mix(in oklch, var(--warn) 30%, transparent)',
                  }}>
                  {glyphs.projects}
                </div>
                <div>
                  <h3 className="text-[26px] font-semibold tracking-tight">{projectStatus.title}</h3>
                  <p style={{ color: 'var(--muted)' }}>{projectStatus.description}</p>
                </div>
              </div>
              <StatusPill status={projectStatus.status === 'done' ? 'done' : projectStatus.status === 'locked' ? 'locked' : 'active'} />
            </div>

            <div className="mb-[18px]">
              <ProgressBar value={projectStatus.percent} />
              <div className="flex justify-between items-baseline mt-2">
                <span className="text-[28px] font-semibold tracking-tight" style={{
                  fontFeatureSettings: "'tnum'",
                  background: 'linear-gradient(180deg, var(--text), var(--muted))',
                  WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
                }}>{projectStatus.percent}%</span>
                <span className="text-xs" style={{ color: 'var(--muted)' }}>{projectStatus.done}/{projectStatus.total} complete</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
              {projectStatus.topics.map(t => (
                <TopicRow key={t.id} topic={t} isCompleted={isCompleted} markComplete={markComplete} markIncomplete={markIncomplete} />
              ))}
            </div>
          </div>
        </Reveal>
      )}
    </div>
  );
}
