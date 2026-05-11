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

export default function Projects({ isCompleted, markComplete, markIncomplete, toggleProjectCheckItem, getProjectChecklist, progress, saveProjectUrl, getNote, saveNote, addCustomProject, removeCustomProject }) {
  const projectStage = STAGES.find(s => s.id === 'projects');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');

  if (!projectStage) return null;

  const customProjects = progress.customProjects || [];

  const handleAddProject = () => {
    if (!newTitle.trim()) return;
    addCustomProject({ title: newTitle.trim(), description: newDesc.trim() });
    setNewTitle('');
    setNewDesc('');
    setShowAddForm(false);
  };

  const renderProjectCard = (p, i, isCustom = false) => {
    const checklist = getProjectChecklist(p.id);
    const pct = Math.round((checklist.length / PROJECT_CHECKLIST.length) * 100);
    const url = progress.projectUrls[p.id] || '';
    const done = pct === 100;
    const skills = SKILLS[p.id] || (isCustom ? ['Custom'] : ['Python']);

    return (
      <Reveal key={p.id} delay={Math.min(i * 60, 240)}
        className="flex flex-col gap-4 rounded-[var(--radius-lg)] border p-[var(--pad-card)] transition-all hover:-translate-y-[3px]"
        style={{
          background: 'linear-gradient(180deg, rgba(255,255,255,.035), rgba(255,255,255,.015))',
          borderColor: done ? 'color-mix(in oklch, var(--accent-3) 30%, var(--border-soft))' : isCustom ? 'color-mix(in oklch, var(--accent-2) 20%, var(--border-soft))' : 'var(--border-soft)',
          boxShadow: 'var(--shadow-card)',
        }}>
        {/* Head */}
        <div className="flex justify-between gap-4 items-start">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-xs" style={{ color: 'var(--muted)' }}>
                {isCustom ? 'Custom project' : `Project ${String(i + 1).padStart(2, '0')}`}
              </span>
              {isCustom && (
                <button onClick={() => removeCustomProject(p.id)}
                  className="text-xs px-1.5 py-0.5 rounded border transition-all hover:border-[var(--border)]"
                  style={{ borderColor: 'var(--border-soft)', color: 'oklch(0.75 0.18 25)' }}>
                  <Icon name="trash" size={11} />
                </button>
              )}
            </div>
            <h3 className="text-2xl font-semibold tracking-tight mt-1 mb-1.5" style={{ textWrap: 'balance' }}>{p.title}</h3>
            <p style={{ color: 'var(--muted)' }}>{p.description}</p>
          </div>
          <div className="shrink-0">
            <ProgressRing value={pct} size={80} stroke={6} gradientId={`pg${p.id}`} />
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
          {!isCustom && p.resources && p.resources[0] && (
            <a href={p.resources[0].url} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-[7px] rounded-[9px] text-xs font-medium border transition-all"
              style={{ background: 'rgba(255,255,255,.03)', borderColor: 'var(--border-soft)' }}>
              Open <Icon name="external" size={12} />
            </a>
          )}
        </div>
      </Reveal>
    );
  };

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
          Six guided projects plus your own custom projects — from first submission to published on GitHub.
        </p>
      </Reveal>

      {/* Guided projects */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {projectStage.topics.map((p, i) => renderProjectCard(p, i))}
      </div>

      {/* Custom projects section */}
      <Reveal as="section">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[22px] font-semibold tracking-tight">Your custom projects</h2>
          <button onClick={() => setShowAddForm(!showAddForm)}
            className="inline-flex items-center gap-2 px-[14px] py-[9px] rounded-xl text-sm font-medium border transition-all hover:-translate-y-px"
            style={{
              background: showAddForm ? 'color-mix(in oklch, var(--accent-2) 12%, transparent)' : 'rgba(255,255,255,.03)',
              borderColor: showAddForm ? 'color-mix(in oklch, var(--accent-2) 40%, transparent)' : 'var(--border-soft)',
              color: showAddForm ? 'var(--accent-2)' : 'var(--text-2)',
            }}>
            <Icon name={showAddForm ? 'close' : 'sparkle'} size={15} />
            {showAddForm ? 'Cancel' : 'Add project'}
          </button>
        </div>

        {/* Add form */}
        {showAddForm && (
          <Reveal className="rounded-[var(--radius-lg)] border p-6 mb-5"
            style={{
              background: 'linear-gradient(180deg, rgba(255,255,255,.04), rgba(255,255,255,.015))',
              borderColor: 'color-mix(in oklch, var(--accent-2) 30%, var(--border-soft))',
            }}>
            <div className="flex flex-col gap-3">
              <input
                type="text"
                placeholder="Project name"
                value={newTitle}
                onChange={e => setNewTitle(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border outline-none text-sm font-medium"
                style={{ background: 'rgba(0,0,0,.25)', borderColor: 'var(--border-soft)', color: 'var(--text)' }}
                onKeyDown={e => e.key === 'Enter' && handleAddProject()}
              />
              <input
                type="text"
                placeholder="Brief description (optional)"
                value={newDesc}
                onChange={e => setNewDesc(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border outline-none text-sm"
                style={{ background: 'rgba(0,0,0,.25)', borderColor: 'var(--border-soft)', color: 'var(--text)' }}
                onKeyDown={e => e.key === 'Enter' && handleAddProject()}
              />
              <button onClick={handleAddProject}
                disabled={!newTitle.trim()}
                className="self-start inline-flex items-center gap-2 px-[18px] py-[11px] rounded-xl text-sm font-medium text-white border transition-all disabled:opacity-40"
                style={{
                  background: 'linear-gradient(180deg, color-mix(in oklch, var(--accent-2) 70%, transparent), color-mix(in oklch, var(--accent-1) 55%, transparent))',
                  borderColor: 'color-mix(in oklch, var(--accent-2) 60%, transparent)',
                }}>
                <Icon name="sparkle" size={16} /> Create project
              </button>
            </div>
          </Reveal>
        )}

        {customProjects.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {customProjects.map((p, i) => renderProjectCard(p, i, true))}
          </div>
        ) : !showAddForm && (
          <div className="p-8 text-center rounded-[var(--radius-lg)] border border-dashed"
            style={{ borderColor: 'var(--border-soft)', color: 'var(--muted)' }}>
            No custom projects yet. Add one to track your own ML ideas!
          </div>
        )}
      </Reveal>
    </div>
  );
}
