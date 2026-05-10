import { useState, useRef } from 'react';
import Icon from '../components/Icon';
import Reveal from '../components/Reveal';

export default function SettingsPage({ exportProgress, importProgress, resetProgress }) {
  const [importStatus, setImportStatus] = useState(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const fileInputRef = useRef(null);

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const success = importProgress(ev.target.result);
      setImportStatus(success ? 'success' : 'error');
      setTimeout(() => setImportStatus(null), 3000);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="flex flex-col gap-10 pb-16">
      <Reveal as="header">
        <div className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-widest border"
          style={{ background: 'rgba(255,255,255,.03)', borderColor: 'var(--border-soft)', color: 'var(--muted)' }}>
          <Icon name="settings" size={13} /> Settings
        </div>
        <h1 className="text-[clamp(36px,4.2vw,52px)] leading-[1.05] tracking-tighter font-semibold mt-1.5 mb-2.5">
          Manage your data.
        </h1>
        <p className="max-w-[56ch] text-base" style={{ color: 'var(--text-2)' }}>
          Export, import, or reset your learning progress.
        </p>
      </Reveal>

      {/* Export */}
      <Reveal className="rounded-[var(--radius-lg)] border p-6"
        style={{
          background: 'linear-gradient(180deg, rgba(255,255,255,.035), rgba(255,255,255,.015))',
          borderColor: 'var(--border-soft)',
          boxShadow: 'var(--shadow-card)',
        }}>
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl grid place-items-center shrink-0"
            style={{ background: 'color-mix(in oklch, var(--accent-1) 15%, transparent)', color: 'var(--accent-1)' }}>
            <Icon name="download" size={22} />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-base">Export Progress</h3>
            <p className="text-sm mt-1" style={{ color: 'var(--text-2)' }}>Download your progress as a JSON file for backup.</p>
            <button onClick={exportProgress} className="mt-4 inline-flex items-center gap-2 px-[18px] py-[11px] rounded-xl text-sm font-medium border transition-all"
              style={{ background: 'rgba(255,255,255,.03)', borderColor: 'var(--border-soft)' }}>
              <Icon name="download" size={16} /> Export JSON
            </button>
          </div>
        </div>
      </Reveal>

      {/* Import */}
      <Reveal className="rounded-[var(--radius-lg)] border p-6"
        style={{
          background: 'linear-gradient(180deg, rgba(255,255,255,.035), rgba(255,255,255,.015))',
          borderColor: 'var(--border-soft)',
          boxShadow: 'var(--shadow-card)',
        }}>
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl grid place-items-center shrink-0"
            style={{ background: 'color-mix(in oklch, var(--accent-3) 15%, transparent)', color: 'var(--accent-3)' }}>
            <Icon name="upload" size={22} />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-base">Import Progress</h3>
            <p className="text-sm mt-1" style={{ color: 'var(--text-2)' }}>Restore progress from a previously exported JSON file.</p>
            <input ref={fileInputRef} type="file" accept=".json" onChange={handleImport} className="hidden" />
            <button onClick={() => fileInputRef.current?.click()} className="mt-4 inline-flex items-center gap-2 px-[18px] py-[11px] rounded-xl text-sm font-medium border transition-all"
              style={{ background: 'rgba(255,255,255,.03)', borderColor: 'var(--border-soft)' }}>
              <Icon name="upload" size={16} /> Import JSON
            </button>
            {importStatus === 'success' && <p className="mt-2 text-sm" style={{ color: 'var(--accent-3)' }}>Progress imported successfully!</p>}
            {importStatus === 'error' && <p className="mt-2 text-sm" style={{ color: 'oklch(0.75 0.18 25)' }}>Invalid JSON file.</p>}
          </div>
        </div>
      </Reveal>

      {/* Reset */}
      <Reveal className="rounded-[var(--radius-lg)] border p-6"
        style={{
          background: 'linear-gradient(180deg, rgba(255,255,255,.035), rgba(255,255,255,.015))',
          borderColor: 'color-mix(in oklch, oklch(0.65 0.22 25) 30%, var(--border-soft))',
          boxShadow: 'var(--shadow-card)',
        }}>
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl grid place-items-center shrink-0"
            style={{ background: 'color-mix(in oklch, oklch(0.65 0.22 25) 15%, transparent)', color: 'oklch(0.75 0.18 25)' }}>
            <Icon name="trash" size={22} />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-base">Reset All Progress</h3>
            <p className="text-sm mt-1" style={{ color: 'var(--text-2)' }}>Permanently delete all progress, XP, badges, and notes.</p>

            {!showResetConfirm ? (
              <button onClick={() => setShowResetConfirm(true)} className="mt-4 inline-flex items-center gap-2 px-[18px] py-[11px] rounded-xl text-sm font-medium border transition-all"
                style={{ background: 'color-mix(in oklch, oklch(0.65 0.22 25) 10%, transparent)', borderColor: 'color-mix(in oklch, oklch(0.65 0.22 25) 30%, transparent)', color: 'oklch(0.75 0.18 25)' }}>
                <Icon name="trash" size={16} /> Reset Progress
              </button>
            ) : (
              <div className="mt-4 p-4 rounded-xl border"
                style={{ background: 'color-mix(in oklch, oklch(0.65 0.22 25) 8%, transparent)', borderColor: 'color-mix(in oklch, oklch(0.65 0.22 25) 25%, transparent)' }}>
                <p className="text-sm font-medium mb-3" style={{ color: 'oklch(0.78 0.16 25)' }}>
                  Are you sure? This cannot be undone.
                </p>
                <div className="flex gap-2.5">
                  <button onClick={() => { resetProgress(); setShowResetConfirm(false); }}
                    className="px-4 py-2 rounded-lg text-sm font-medium text-white"
                    style={{ background: 'oklch(0.55 0.22 25)' }}>
                    Yes, Reset Everything
                  </button>
                  <button onClick={() => setShowResetConfirm(false)}
                    className="px-4 py-2 rounded-lg text-sm font-medium border"
                    style={{ background: 'rgba(255,255,255,.03)', borderColor: 'var(--border-soft)' }}>
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </Reveal>
    </div>
  );
}
