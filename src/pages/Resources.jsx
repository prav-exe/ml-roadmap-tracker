import { useState, useMemo } from 'react';
import Icon from '../components/Icon';
import CompleteBox from '../components/CompleteBox';
import Reveal from '../components/Reveal';
import { getAllResources } from '../data/roadmap';

const TIER_LABELS = { essential: 'Essential', recommended: 'Recommended', additional: 'Additional' };
const TIER_COLORS = {
  essential: { color: 'var(--accent-3)', bg: 'color-mix(in oklch, var(--accent-3) 12%, transparent)', border: 'color-mix(in oklch, var(--accent-3) 30%, transparent)' },
  recommended: { color: 'var(--accent-1)', bg: 'color-mix(in oklch, var(--accent-1) 12%, transparent)', border: 'color-mix(in oklch, var(--accent-1) 30%, transparent)' },
  additional: { color: 'var(--muted)', bg: 'rgba(255,255,255,.04)', border: 'var(--border-soft)' },
};

export default function Resources({ isCompleted, markComplete, markIncomplete }) {
  const allResources = useMemo(() => getAllResources(), []);
  const [q, setQ] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [tierFilter, setTierFilter] = useState('All');
  const [diffFilter, setDiffFilter] = useState('All');

  const types = ['All', ...Array.from(new Set(allResources.map(r => r.type)))];
  const tiers = ['All', 'Essential', 'Recommended', 'Additional'];
  const diffs = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  const filtered = allResources.filter(r => {
    if (typeFilter !== 'All' && r.type !== typeFilter) return false;
    if (tierFilter !== 'All' && r.tier !== tierFilter.toLowerCase()) return false;
    if (diffFilter !== 'All' && r.difficulty !== diffFilter) return false;
    if (q && !`${r.title} ${r.stageTitle} ${r.topicTitle}`.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });

  // Sort: essential first, then recommended, then additional
  const sorted = [...filtered].sort((a, b) => {
    const tierOrder = { essential: 0, recommended: 1, additional: 2 };
    return (tierOrder[a.tier] || 2) - (tierOrder[b.tier] || 2);
  });

  const accentMap = { math: 'var(--accent-1)', coding: 'var(--accent-3)', courses: 'var(--accent-2)', projects: 'var(--warn)' };

  return (
    <div className="flex flex-col gap-10 pb-16">
      <Reveal as="header">
        <div className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-widest border"
          style={{ background: 'rgba(255,255,255,.03)', borderColor: 'var(--border-soft)', color: 'var(--muted)' }}>
          <Icon name="book" size={13} /> Resource library
        </div>
        <h1 className="text-[clamp(36px,4.2vw,52px)] leading-[1.05] tracking-tighter font-semibold mt-1.5 mb-2.5">
          Every video, course and book — in one shelf.
        </h1>
        <p className="max-w-[56ch] text-base" style={{ color: 'var(--text-2)' }}>
          Filter by tier, format, and difficulty. Essential resources are prioritized.
        </p>
      </Reveal>

      {/* Filters */}
      <Reveal className="flex flex-col gap-3">
        <div className="flex items-center gap-2.5 flex-1 min-w-[260px] h-[42px] px-3.5 rounded-xl border"
          style={{ background: 'rgba(255,255,255,.025)', borderColor: 'var(--border-soft)', color: 'var(--muted)' }}>
          <Icon name="search" size={16} />
          <input value={q} onChange={e => setQ(e.target.value)} placeholder={`Search ${allResources.length}+ resources...`}
            className="flex-1 bg-transparent border-0 outline-none text-sm" style={{ color: 'var(--text)' }} />
        </div>
        <div className="flex flex-wrap items-center gap-3.5">
          {/* Tier filter */}
          <div className="flex flex-wrap gap-1.5">
            {tiers.map(t => (
              <button key={t} onClick={() => setTierFilter(t)}
                className="px-3 py-[7px] rounded-[9px] text-xs font-medium border transition-all"
                style={{
                  background: tierFilter === t ? 'color-mix(in oklch, var(--accent-2) 18%, transparent)' : 'rgba(255,255,255,.025)',
                  borderColor: tierFilter === t ? 'color-mix(in oklch, var(--accent-2) 50%, transparent)' : 'var(--border-soft)',
                  color: tierFilter === t ? 'var(--text)' : 'var(--text-2)',
                }}>
                {t}
              </button>
            ))}
          </div>
          <span className="w-px h-5" style={{ background: 'var(--border-soft)' }} />
          {/* Type filter */}
          <div className="flex flex-wrap gap-1.5">
            {types.map(t => (
              <button key={t} onClick={() => setTypeFilter(t)}
                className="px-3 py-[7px] rounded-[9px] text-xs font-medium border transition-all"
                style={{
                  background: typeFilter === t ? 'color-mix(in oklch, var(--accent-1) 18%, transparent)' : 'rgba(255,255,255,.025)',
                  borderColor: typeFilter === t ? 'color-mix(in oklch, var(--accent-1) 50%, transparent)' : 'var(--border-soft)',
                  color: typeFilter === t ? 'var(--text)' : 'var(--text-2)',
                }}>
                {t}
              </button>
            ))}
          </div>
          <span className="w-px h-5" style={{ background: 'var(--border-soft)' }} />
          {/* Difficulty filter */}
          <div className="flex flex-wrap gap-1.5">
            {diffs.map(d => (
              <button key={d} onClick={() => setDiffFilter(d)}
                className="px-3 py-[7px] rounded-[9px] text-xs font-medium border transition-all"
                style={{
                  background: diffFilter === d ? 'color-mix(in oklch, var(--accent-3) 18%, transparent)' : 'rgba(255,255,255,.025)',
                  borderColor: diffFilter === d ? 'color-mix(in oklch, var(--accent-3) 50%, transparent)' : 'var(--border-soft)',
                  color: diffFilter === d ? 'var(--text)' : 'var(--text-2)',
                }}>
                {d}
              </button>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {sorted.map((r, i) => {
          const rDone = isCompleted(r.id);
          const tierStyle = TIER_COLORS[r.tier] || TIER_COLORS.additional;
          const stageAccent = accentMap[r.stageId] || 'var(--accent-1)';
          return (
            <Reveal key={r.id} delay={Math.min(i * 30, 300)}
              className={`flex flex-col gap-2.5 rounded-[var(--radius-lg)] border p-5 transition-all hover:-translate-y-[3px] hover:border-[var(--border)] ${rDone ? 'opacity-65' : ''}`}
              style={{
                background: 'linear-gradient(180deg, rgba(255,255,255,.035), rgba(255,255,255,.015))',
                borderColor: 'var(--border-soft)',
                boxShadow: 'var(--shadow-card)',
                borderLeftWidth: '2px',
                borderLeftColor: stageAccent,
              }}>
              <div className="flex justify-between items-start gap-2">
                <div className="flex items-center gap-1.5 flex-wrap">
                  {/* Tier badge */}
                  <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-mono uppercase tracking-wider border"
                    style={{ color: tierStyle.color, background: tierStyle.bg, borderColor: tierStyle.border }}>
                    {TIER_LABELS[r.tier] || 'Additional'}
                  </span>
                  {/* Type badge */}
                  <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-mono uppercase tracking-wider border"
                    style={{
                      color: r.type === 'Video' || r.type === 'YouTube' ? 'oklch(0.74 0.18 25)' : r.type === 'Course' ? 'var(--accent-1)' : r.type === 'Book' ? 'var(--accent-2)' : r.type === 'Docs' ? 'var(--accent-3)' : r.type === 'Project' ? 'var(--warn)' : 'oklch(0.78 0.14 195)',
                      borderColor: 'color-mix(in oklch, currentColor 30%, transparent)',
                      background: 'color-mix(in oklch, currentColor 10%, transparent)',
                    }}>
                    {r.type}
                  </span>
                </div>
                <CompleteBox done={rDone} onToggle={() => rDone ? markIncomplete(r.id) : markComplete(r.id)} />
              </div>
              <h3 className="text-base font-semibold tracking-tight" style={{ textWrap: 'balance' }}>{r.title}</h3>
              <div className="text-xs" style={{ color: 'var(--muted)' }}>
                {r.stageTitle} <span className="inline-block w-[3px] h-[3px] rounded-full mx-1 align-middle" style={{ background: 'var(--muted-2)' }} /> {r.topicTitle}
              </div>
              <div className="flex items-center justify-between mt-auto pt-3 border-t" style={{ borderColor: 'var(--border-soft)' }}>
                <span className="text-xs" style={{ color: 'var(--muted)' }}>{r.difficulty} · {r.time}</span>
                <a href={r.url} target="_blank" rel="noopener noreferrer"
                  className="text-[13px] font-medium inline-flex items-center gap-1 transition-colors"
                  style={{ color: 'var(--accent-1)' }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-3)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--accent-1)'}>
                  Open <Icon name="external" size={12} />
                </a>
              </div>
            </Reveal>
          );
        })}
        {sorted.length === 0 && (
          <div className="col-span-full p-10 text-center rounded-[var(--radius-lg)] border"
            style={{ background: 'linear-gradient(180deg, rgba(255,255,255,.035), rgba(255,255,255,.015))', borderColor: 'var(--border-soft)', color: 'var(--muted)' }}>
            No resources match those filters.
          </div>
        )}
      </div>
    </div>
  );
}
