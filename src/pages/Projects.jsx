import { useState } from 'react';
import Icon from '../components/Icon';
import ProgressRing from '../components/ProgressRing';
import CompleteBox from '../components/CompleteBox';
import Reveal from '../components/Reveal';
import { STAGES, PROJECT_CHECKLIST } from '../data/roadmap';

const SKILLS = {
  'proj-titanic': ['Python', 'Pandas', 'Scikit', 'EDA'],
  'proj-housing': ['Python', 'Pandas', 'Regression', 'Feature Eng'],
  'proj-recsys': ['Python', 'Pandas', 'Filtering', 'Evaluation'],
  'proj-imgclass': ['Python', 'PyTorch', 'CNN', 'Transfer'],
  'proj-personal': ['Python', 'ML', 'Full Pipeline'],
  'proj-portfolio': ['Git', 'README', 'Portfolio'],
};

export default function Projects({ isCompleted, markComplete, markIncomplete, toggleProjectCheckItem, getProjectChecklist, progress, saveProjectUrl, getNote, saveNote }) {
  const projectStage = STAGES.find(s => s.id === 'projects');
  if (!projectStage) return null;

  return (
    <div className="flex flex-col gap-10 pb-16">
      <Reveal as="header">
        <div className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-widest border"
          style={{ background: 'rgba(255,255,255,.03)', borderColor: 'var(--border-soft)', color: 'var(--muted)' }}>
          <Icon name="rocket" size={13} /> Project tracker
        </div>
        <h1 className="text-[clamp(36px,4.2vw,52px)] leading-[1.05] tracking-tighter font-semibold mt-1.5 mb-2.5">
          The portfolio that gets you hired.
        </h1>
        <p className="max-w-[56ch] text-base" style={{ color: 'var(--text-2)' }}>
          Six projects, sequenced from "first submission" to "published on GitHub."
        </p>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {projectStage.topics.map((p, i) => {
          const checklist = getProjectChecklist(p.id);
          const pct = Math.round((checklist.length / PROJECT_CHECKLIST.length) * 100);
          const url = progress.projectUrls[p.id] || '';
          const done = pct === 100;
          const skills = SKILLS[p.id] || ['Python'];

          return (
            <Reveal key={p.id} delay={Math.min(i * 60, 240)}
              className="flex flex-col gap-4 rounded-[var(--radius-lg)] border p-[var(--pad-card)] transition-all hover:-translate-y-[3px]"
              style={{
                background: 'linear-gradient(180deg, rgba(255,255,255,.035), rgba(255,255,255,.015))',
                borderColor: done ? 'color-mix(in oklch, var(--accent-3) 30%, var(--border-soft))' : 'var(--border-soft)',
                boxShadow: 'var(--shadow-card)',
              }}>
              {/* Head */}
              <div className="flex justify-between gap-4 items-start">
                <div>
                  <div className="text-xs" style={{ color: 'var(--muted)' }}>Project {String(i + 1).padStart(2, '0')}</div>
                  <h3 className="text-2xl font-semibold tracking-tight mt-1 mb-1.5" style={{ textWrap: 'balance' }}>{p.title}</h3>
                  <p style={{ color: 'var(--muted)' }}>{p.description}</p>
                </div>
                <div className="shrink-0">
                  <ProgressRing value={pct} size={80} stroke={6} gradientId={`pg${i}`} />
                </div>
              </div>

              {/* Skills */}
              <div className="flex gap-1.5 flex-wrap">
                {skills.map(s => (
                  <span key={s} className="px-2 py-0.5 rounded-md text-[10.5px] font-mono border"
                    style={{ background: 'rgba(255,255,255,.04)', borderColor: 'var(--border-soft)', color: 'var(--text-2)' }}>
                    {s}
                  </span>
                ))}
              </div>

              {/* Checklist */}
              <div className="grid grid-cols-2 gap-1">
                {PROJECT_CHECKLIST.map(item => {
                  const on = checklist.includes(item);
                  return (
                    <button key={item} onClick={() => toggleProjectCheckItem(p.id, item)}
                      className="flex items-center gap-2 px-2.5 py-[7px] rounded-lg text-left text-xs border border-transparent transition-all hover:bg-[rgba(255,255,255,.03)]"
                      style={{ color: on ? 'var(--muted)' : 'var(--text-2)' }}>
                      <CompleteBox done={on} onToggle={() => toggleProjectCheckItem(p.id, item)} size={16} />
                      <span className={on ? 'line-through' : ''} style={{ textDecorationColor: on ? 'var(--muted-2)' : undefined }}>{item}</span>
                    </button>
                  );
                })}
              </div>

              {/* Footer */}
              <div className="flex gap-2.5 items-center pt-3.5 border-t" style={{ borderColor: 'var(--border-soft)' }}>
                <div className="flex-1 flex items-center gap-2 px-3 h-9 rounded-[10px] border"
                  style={{ background: 'rgba(0,0,0,.25)', borderColor: 'var(--border-soft)', color: 'var(--muted)' }}>
                  <Icon name="github" size={14} />
                  <input
                    type="text"
                    placeholder="github.com/you/repo"
                    value={url}
                    onChange={e => saveProjectUrl(p.id, e.target.value)}
                    className="flex-1 bg-transparent border-0 outline-none text-xs font-mono"
                    style={{ color: 'var(--text)' }}
                  />
                </div>
                {p.resources[0] && (
                  <a href={p.resources[0].url} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-[7px] rounded-[9px] text-xs font-medium border transition-all"
                    style={{ background: 'rgba(255,255,255,.03)', borderColor: 'var(--border-soft)' }}>
                    Open <Icon name="external" size={12} />
                  </a>
                )}
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
