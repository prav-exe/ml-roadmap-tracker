import { useState } from 'react';
import Ambient from './components/Ambient';
import Sidebar from './components/Sidebar';
import Icon from './components/Icon';
import Dashboard from './pages/Dashboard';
import Roadmap from './pages/Roadmap';
import Resources from './pages/Resources';
import DailyPath from './pages/DailyPath';
import Quiz from './pages/Quiz';
import Projects from './pages/Projects';
import Notes from './pages/Notes';
import BadgesPage from './pages/Badges';
import SettingsPage from './pages/SettingsPage';
import { useProgress } from './hooks/useProgress';

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const p = useProgress();

  const handleNav = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <Dashboard progress={p.progress} setActivePage={handleNav} getStageProgress={p.getStageProgress} />;
      case 'roadmap':
        return <Roadmap isCompleted={p.isCompleted} markComplete={p.markComplete} markIncomplete={p.markIncomplete} getStageProgress={p.getStageProgress} progress={p.progress} />;
      case 'resources':
        return <Resources isCompleted={p.isCompleted} markComplete={p.markComplete} markIncomplete={p.markIncomplete} />;
      case 'daily':
        return <DailyPath progress={p.progress} completeDailyTask={p.completeDailyTask} isCompleted={p.isCompleted} markComplete={p.markComplete} markIncomplete={p.markIncomplete} />;
      case 'quiz':
        return <Quiz progress={p.progress} saveQuizScore={p.saveQuizScore} markComplete={p.markComplete} />;
      case 'projects':
        return <Projects isCompleted={p.isCompleted} markComplete={p.markComplete} markIncomplete={p.markIncomplete} toggleProjectCheckItem={p.toggleProjectCheckItem} getProjectChecklist={p.getProjectChecklist} progress={p.progress} saveProjectUrl={p.saveProjectUrl} getNote={p.getNote} saveNote={p.saveNote} addCustomProject={p.addCustomProject} removeCustomProject={p.removeCustomProject} />;
      case 'notes':
        return <Notes getNote={p.getNote} saveNote={p.saveNote} />;
      case 'badges':
        return <BadgesPage progress={p.progress} />;
      case 'settings':
        return <SettingsPage exportProgress={p.exportProgress} importProgress={p.importProgress} resetProgress={p.resetProgress} />;
      default:
        return <Dashboard progress={p.progress} setActivePage={handleNav} getStageProgress={p.getStageProgress} />;
    }
  };

  return (
    <>
      <Ambient />
      <div className="relative z-[1] grid min-h-screen grid-cols-1 lg:grid-cols-[268px_1fr]">
        <Sidebar activePage={activePage} setActivePage={handleNav} progress={p.progress} />
        <main className="min-w-0 px-4 md:px-10 py-6 pb-20 max-w-[1440px]">
          {/* Topbar */}
          <div className="sticky top-0 z-10 flex items-center gap-4 py-2 pb-5"
            style={{ background: 'linear-gradient(180deg, var(--bg) 80%, transparent)' }}>
            <div className="flex-1 flex items-center gap-2.5 h-[42px] px-3.5 rounded-xl border"
              style={{ background: 'rgba(255,255,255,.025)', borderColor: 'var(--border-soft)', color: 'var(--muted)' }}>
              <Icon name="search" size={15} />
              <input placeholder="Search topics, resources, projects..." className="flex-1 bg-transparent border-0 outline-none text-sm" style={{ color: 'var(--text)' }} />
              <span className="text-[11px] font-mono px-[7px] py-[3px] rounded-[5px] border"
                style={{ background: 'rgba(255,255,255,.03)', borderColor: 'var(--border-soft)', color: 'var(--muted)' }}>
                Ctrl+K
              </span>
            </div>
            <div className="flex gap-2">
              <button className="relative h-[42px] px-3 min-w-[42px] inline-flex items-center gap-1.5 rounded-xl border transition-all"
                style={{ background: 'rgba(255,255,255,.025)', borderColor: 'var(--border-soft)', color: 'var(--text-2)' }}>
                <Icon name="bolt" size={15} /><span className="text-xs font-semibold">+{p.progress.xp > 0 ? Math.min(p.progress.xp, 60) : 0}</span>
              </button>
              <button className="relative h-[42px] px-3 min-w-[42px] inline-flex items-center gap-1.5 rounded-xl border transition-all"
                style={{ background: 'rgba(255,255,255,.025)', borderColor: 'var(--border-soft)', color: 'var(--text-2)' }}>
                <Icon name="flame" size={15} /><span className="text-xs font-semibold">{p.progress.streak}</span>
              </button>
              <button className="relative h-[42px] px-3 min-w-[42px] inline-flex items-center rounded-xl border transition-all"
                style={{ background: 'rgba(255,255,255,.025)', borderColor: 'var(--border-soft)', color: 'var(--text-2)' }}>
                <span className="absolute top-[9px] right-[9px] w-1.5 h-1.5 rounded-full"
                  style={{ background: 'var(--accent-1)', boxShadow: '0 0 8px var(--accent-1)' }} />
                <Icon name="sparkle" size={15} />
              </button>
            </div>
          </div>

          {renderPage()}
        </main>
      </div>
    </>
  );
}
