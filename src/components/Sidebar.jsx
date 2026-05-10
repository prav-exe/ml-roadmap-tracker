import { useState } from 'react';
import Icon from './Icon';

const NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
  { id: 'roadmap', label: 'Roadmap', icon: 'map' },
  { id: 'resources', label: 'Resources', icon: 'book' },
  { id: 'daily', label: 'Daily path', icon: 'calendar' },
  { id: 'quiz', label: 'Checkpoints', icon: 'quiz' },
  { id: 'projects', label: 'Projects', icon: 'rocket' },
  { id: 'notes', label: 'Notes', icon: 'notes' },
  { id: 'badges', label: 'Badges', icon: 'badge' },
  { id: 'settings', label: 'Settings', icon: 'settings' },
];

export default function Sidebar({ activePage, setActivePage, progress }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-xl border"
        style={{ background: 'var(--surface-1)', borderColor: 'var(--border)' }}
      >
        <Icon name={mobileOpen ? 'close' : 'menu'} size={22} />
      </button>

      {mobileOpen && <div className="lg:hidden fixed inset-0 bg-black/40 z-30" onClick={() => setMobileOpen(false)} />}

      <aside className={`
        fixed top-0 left-0 h-full z-40 w-[268px] flex flex-col gap-7
        border-r py-6 px-[18px]
        transform transition-transform duration-200
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:sticky lg:top-0 lg:h-screen lg:z-auto
      `} style={{
        borderColor: 'var(--border-soft)',
        background: 'linear-gradient(180deg, rgba(255,255,255,.012), rgba(255,255,255,0))',
        backdropFilter: 'blur(20px)',
      }}>
        {/* Brand */}
        <div className="flex items-center gap-3 px-2 py-1">
          <div className="w-[38px] h-[38px] rounded-[10px] grid place-items-center border"
            style={{
              background: 'linear-gradient(135deg, color-mix(in oklch, var(--accent-1) 28%, transparent), color-mix(in oklch, var(--accent-2) 22%, transparent))',
              borderColor: 'var(--border-soft)',
              boxShadow: '0 8px 24px -8px color-mix(in oklch, var(--accent-2) 50%, transparent)',
            }}>
            <svg viewBox="0 0 32 32" width="22" height="22">
              <defs><linearGradient id="bmg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="var(--accent-1)"/><stop offset="1" stopColor="var(--accent-2)"/></linearGradient></defs>
              <path d="M4 26 L4 6 L10 6 L16 18 L22 6 L28 6 L28 26 L23 26 L23 14 L18 24 L14 24 L9 14 L9 26 Z" fill="url(#bmg)"/>
            </svg>
          </div>
          <div>
            <div className="font-semibold text-base tracking-tight">MLPath</div>
            <div className="text-xs" style={{ color: 'var(--muted)' }}>Personal ML OS</div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex flex-col gap-0.5">
          {NAV.map(item => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => { setActivePage(item.id); setMobileOpen(false); }}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-[10px] text-sm font-medium text-left transition-all duration-200 border ${
                  isActive ? 'border-[var(--border)]' : 'border-transparent'
                }`}
                style={{
                  color: isActive ? 'var(--text)' : 'var(--text-2)',
                  background: isActive
                    ? 'linear-gradient(180deg, rgba(255,255,255,.045), rgba(255,255,255,.02))'
                    : 'transparent',
                  boxShadow: isActive ? '0 1px 0 rgba(255,255,255,.04) inset' : 'none',
                }}
              >
                {isActive && (
                  <span className="w-[3px] h-4 rounded-[3px] -ml-1 mr-0"
                    style={{
                      background: 'linear-gradient(180deg, var(--accent-1), var(--accent-2))',
                      boxShadow: '0 0 12px var(--accent-1)',
                    }} />
                )}
                <Icon name={item.icon} size={17} />
                <span>{item.label}</span>
                {item.id === 'daily' && <span className="ml-auto"><span className="dot-live" /></span>}
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="mt-auto flex flex-col gap-3">
          <div className="flex items-center gap-3 p-3 rounded-[14px] border"
            style={{
              background: 'linear-gradient(135deg, color-mix(in oklch, var(--warn) 12%, transparent), rgba(255,255,255,.02))',
              borderColor: 'color-mix(in oklch, var(--warn) 25%, var(--border))',
            }}>
            <div className="w-9 h-9 rounded-[10px] grid place-items-center" style={{ background: 'color-mix(in oklch, var(--warn) 20%, transparent)', color: 'var(--warn)' }}>
              <Icon name="flame" size={18} />
            </div>
            <div>
              <div className="text-xs" style={{ color: 'var(--muted)' }}>Current streak</div>
              <div className="text-sm font-semibold">{progress.streak} days</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-2.5 rounded-xl border"
            style={{ background: 'rgba(255,255,255,.025)', borderColor: 'var(--border-soft)' }}>
            <div className="w-[34px] h-[34px] rounded-[9px] grid place-items-center text-xs font-semibold text-white"
              style={{ background: 'linear-gradient(135deg, var(--accent-1), var(--accent-2))' }}>
              PM
            </div>
            <div>
              <div className="text-[13px] font-semibold">Pranav M.</div>
              <div className="text-xs" style={{ color: 'var(--muted)' }}>Level {Math.floor(progress.xp / 250) + 1} · {progress.xp} XP</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
