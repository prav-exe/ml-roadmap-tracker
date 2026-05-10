import { useState, useMemo } from 'react';
import Icon from '../components/Icon';
import ProgressBar from '../components/ProgressBar';
import CompleteBox from '../components/CompleteBox';
import StatusPill from '../components/StatusPill';
import Reveal from '../components/Reveal';
import { STAGES } from '../data/roadmap';

const glyphs = { math: '\u2211', coding: '{ }', courses: '\u25CE', projects: '\u25C7' };
const accents = { math: 'var(--accent-1)', coding: 'var(--accent-3)', courses: 'var(--accent-2)', projects: 'var(--warn)' };

export default function Roadmap({ isCompleted, markComplete, markIncomplete, getStageProgress, progress }) {
  const stageStatus = useMemo(() => STAGES.map((s, i) => {
    const sp = getStageProgress(s);
    let status = 'locked';
    if (sp.percent === 100) status = 'done';
    else if (i === 0 || sp.done > 0) status = 'active';
    else {
      const prev = getStageProgress(STAGES[i - 1]);
      if (prev.percent >= 30) status = 'active';
    }
    return { ...s, ...sp, status };
  }), [progress.completed, getStageProgress]);

  const spineHeight = Math.min(100, (progress.completed.length / 30) * 100);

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
            Four stages, sequenced. Complete each milestone to unlock what comes next.
          </p>
        </div>
        <div className="hidden md:flex flex-col gap-2 p-[14px_18px] rounded-[14px] border min-w-[200px]"
          style={{ background: 'rgba(255,255,255,.025)', borderColor: 'var(--border-soft)' }}>
          {[
            ['Stages', '4'],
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

      {/* Roadmap spine */}
      <div className="relative pl-[88px] py-5 pb-10">
        {/* Background spine line */}
        <div className="absolute left-[31px] top-10 bottom-0 w-[2px]"
          style={{ background: 'linear-gradient(180deg, var(--border) 0%, transparent 100%)' }} />
        {/* Filled spine */}
        <div className="absolute left-[30px] top-10 w-1 rounded"
          style={{
            height: `${spineHeight}%`,
            maxHeight: 'calc(100% - 40px)',
            background: 'linear-gradient(180deg, var(--accent-1), var(--accent-2))',
            boxShadow: '0 0 16px var(--accent-1)',
            transition: 'height 1s var(--ease)',
          }} />

        {stageStatus.map((s, i) => {
          const accentVar = accents[s.id];
          return (
            <Reveal key={s.id} delay={i * 80} className="relative mb-7">
              {/* Milestone node */}
              <div className="absolute -left-[76px] top-4 w-16 h-16">
                <div className="w-16 h-16 rounded-[18px] grid place-items-center font-mono text-[28px] border relative z-[2]"
                  style={{
                    color: s.status === 'locked' ? 'var(--muted)' : accentVar,
                    opacity: s.status === 'locked' ? 0.6 : 1,
                    background: 'linear-gradient(135deg, rgba(255,255,255,.04), rgba(255,255,255,.01))',
                    borderColor: s.status === 'locked' ? 'var(--border)' : `color-mix(in oklch, ${accentVar} 50%, var(--border))`,
                    boxShadow: s.status === 'done' ? `0 0 32px color-mix(in oklch, var(--accent-3) 40%, transparent)` : s.status === 'active' ? `0 0 32px color-mix(in oklch, ${accentVar} 40%, transparent)` : 'none',
                  }}>
                  {glyphs[s.id]}
                </div>
                {s.status === 'done' && (
                  <div className="absolute -bottom-1 -right-1 w-[22px] h-[22px] rounded-full grid place-items-center border-2"
                    style={{ background: 'var(--accent-3)', color: 'oklch(0.15 0.04 165)', borderColor: 'var(--bg)' }}>
                    <Icon name="check" size={14} />
                  </div>
                )}
                {s.status === 'locked' && (
                  <div className="absolute -bottom-1 -right-1 w-[22px] h-[22px] rounded-full grid place-items-center border-2"
                    style={{ background: 'var(--surface-3)', color: 'var(--muted)', borderColor: 'var(--bg)' }}>
                    <Icon name="lock" size={12} />
                  </div>
                )}
              </div>

              {/* Milestone card */}
              <div className={`rounded-[var(--radius-lg)] border p-6 transition-all hover:border-[var(--border)] ${s.status === 'locked' ? 'opacity-55' : ''}`}
                style={{
                  background: 'linear-gradient(180deg, rgba(255,255,255,.035), rgba(255,255,255,.012))',
                  borderColor: 'var(--border-soft)',
                }}>
                <div className="flex justify-between items-start gap-6 mb-[18px]">
                  <div>
                    <div className="text-xs" style={{ color: 'var(--muted)' }}>Stage {String(i + 1).padStart(2, '0')}</div>
                    <h2 className="text-[26px] font-semibold tracking-tight my-1">{s.title}</h2>
                    <p style={{ color: 'var(--muted)' }}>{s.description}</p>
                  </div>
                  <StatusPill status={s.status === 'done' ? 'done' : s.status === 'locked' ? 'locked' : 'active'} />
                </div>

                <div className="mb-[18px]">
                  <ProgressBar value={s.percent} />
                  <div className="flex justify-between items-baseline mt-2">
                    <span className="text-[28px] font-semibold tracking-tight" style={{
                      fontFeatureSettings: "'tnum'",
                      background: 'linear-gradient(180deg, var(--text), var(--muted))',
                      WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
                    }}>{s.percent}%</span>
                    <span className="text-xs" style={{ color: 'var(--muted)' }}>{s.done}/{s.total} complete</span>
                  </div>
                </div>

                {/* Topic mini-cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-[18px]">
                  {s.topics.map(t => {
                    const tDone = isCompleted(t.id);
                    return (
                      <div key={t.id} className={`flex items-center gap-3 px-3 py-2.5 rounded-[10px] border cursor-pointer transition-all hover:bg-[rgba(255,255,255,.05)] ${tDone ? 'opacity-65' : ''}`}
                        style={{ background: 'rgba(255,255,255,.02)', borderColor: 'var(--border-soft)' }}
                        onClick={() => tDone ? markIncomplete(t.id) : markComplete(t.id)}>
                        <CompleteBox done={tDone} onToggle={(e) => { e.stopPropagation(); tDone ? markIncomplete(t.id) : markComplete(t.id); }} size={20} />
                        <span className="flex-1 text-[13.5px]">{t.title}</span>
                        <span className="text-xs" style={{ color: 'var(--muted)' }}>{t.resources.length} resource{t.resources.length !== 1 ? 's' : ''}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
