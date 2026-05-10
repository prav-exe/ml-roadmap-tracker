import { useState } from 'react';
import Icon from '../components/Icon';
import Reveal from '../components/Reveal';
import { STAGES } from '../data/roadmap';

export default function Notes({ getNote, saveNote }) {
  const [search, setSearch] = useState('');

  const items = [];
  for (const stage of STAGES) {
    for (const topic of stage.topics) {
      items.push({ id: topic.id, title: topic.title, stage: stage.title });
      for (const r of topic.resources) {
        items.push({ id: r.id, title: r.title, stage: stage.title, topic: topic.title });
      }
    }
  }

  const filtered = items.filter(item =>
    item.title.toLowerCase().includes(search.toLowerCase()) ||
    item.stage.toLowerCase().includes(search.toLowerCase()) ||
    (item.topic || '').toLowerCase().includes(search.toLowerCase())
  );

  const sorted = [...filtered].sort((a, b) => {
    const aHas = getNote(a.id) ? 1 : 0;
    const bHas = getNote(b.id) ? 1 : 0;
    return bHas - aHas;
  });

  return (
    <div className="flex flex-col gap-10 pb-16">
      <Reveal as="header">
        <div className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-widest border"
          style={{ background: 'rgba(255,255,255,.03)', borderColor: 'var(--border-soft)', color: 'var(--muted)' }}>
          <Icon name="notes" size={13} /> Learning journal
        </div>
        <h1 className="text-[clamp(36px,4.2vw,52px)] leading-[1.05] tracking-tighter font-semibold mt-1.5 mb-2.5">
          Write the thing you'd tell yourself in a week.
        </h1>
        <p className="max-w-[56ch] text-base" style={{ color: 'var(--text-2)' }}>
          Add notes to any topic or resource. Auto-saved to localStorage.
        </p>
      </Reveal>

      <Reveal className="flex items-center gap-2.5 h-[42px] px-3.5 rounded-xl border"
        style={{ background: 'rgba(255,255,255,.025)', borderColor: 'var(--border-soft)', color: 'var(--muted)' }}>
        <Icon name="search" size={16} />
        <input
          type="text"
          placeholder="Search topics and resources..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="flex-1 bg-transparent border-0 outline-none text-sm"
          style={{ color: 'var(--text)' }}
        />
      </Reveal>

      <div className="flex flex-col gap-3">
        {sorted.map((item, i) => {
          const note = getNote(item.id);
          return (
            <Reveal key={item.id} delay={Math.min(i * 15, 200)}
              className="rounded-[var(--radius-lg)] border p-5 transition-all"
              style={{
                background: 'linear-gradient(180deg, rgba(255,255,255,.035), rgba(255,255,255,.015))',
                borderColor: note ? 'color-mix(in oklch, var(--accent-1) 25%, var(--border-soft))' : 'var(--border-soft)',
                boxShadow: 'var(--shadow-card)',
              }}>
              <div className="flex items-start gap-2 mb-3">
                <Icon name="notes" size={16} className={note ? '' : 'opacity-30'} style={{ color: note ? 'var(--accent-1)' : undefined }} />
                <div>
                  <p className="text-sm font-medium">{item.title}</p>
                  <p className="text-xs" style={{ color: 'var(--muted)' }}>{item.stage}{item.topic ? ` > ${item.topic}` : ''}</p>
                </div>
              </div>
              <textarea
                value={note}
                onChange={(e) => saveNote(item.id, e.target.value)}
                placeholder="What clicked? What didn't? Write it down..."
                className="w-full min-h-[100px] p-3.5 rounded-xl border resize-y outline-none text-sm leading-relaxed font-mono transition-colors"
                style={{
                  background: 'rgba(0,0,0,.25)',
                  borderColor: 'var(--border-soft)',
                  color: 'var(--text)',
                }}
                onFocus={e => e.currentTarget.style.borderColor = 'var(--accent-1)'}
                onBlur={e => e.currentTarget.style.borderColor = 'var(--border-soft)'}
              />
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
