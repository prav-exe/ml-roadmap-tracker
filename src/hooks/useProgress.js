import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'ml-roadmap-progress';

const defaultProgress = {
  completed: [],
  xp: 0,
  streak: 0,
  lastActiveDate: null,
  quizScores: {},
  notes: {},
  projectChecklist: {},
  projectUrls: {},
  dailyTaskDay: 1,
  dailyCompleted: [],
  customProjects: [],
};

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return { ...defaultProgress, ...JSON.parse(raw) };
    }
  } catch (e) {
    console.error('Failed to load progress', e);
  }
  return { ...defaultProgress };
}

function saveProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (e) {
    console.error('Failed to save progress', e);
  }
}

export function useProgress() {
  const [progress, setProgress] = useState(loadProgress);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Update streak on load
  useEffect(() => {
    const today = new Date().toDateString();
    setProgress(prev => {
      if (prev.lastActiveDate === today) return prev;
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const isConsecutive = prev.lastActiveDate === yesterday.toDateString();
      return {
        ...prev,
        streak: isConsecutive ? prev.streak : (prev.lastActiveDate ? 0 : prev.streak),
        lastActiveDate: today,
      };
    });
  }, []);

  const markComplete = useCallback((id) => {
    setProgress(prev => {
      if (prev.completed.includes(id)) return prev;
      const today = new Date().toDateString();
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const isConsecutive = prev.lastActiveDate === today || prev.lastActiveDate === yesterday.toDateString();
      return {
        ...prev,
        completed: [...prev.completed, id],
        xp: prev.xp + 10,
        streak: isConsecutive ? prev.streak + 1 : 1,
        lastActiveDate: today,
      };
    });
  }, []);

  const markIncomplete = useCallback((id) => {
    setProgress(prev => {
      if (!prev.completed.includes(id)) return prev;
      return {
        ...prev,
        completed: prev.completed.filter(c => c !== id),
        xp: Math.max(0, prev.xp - 10),
      };
    });
  }, []);

  const isCompleted = useCallback((id) => {
    return progress.completed.includes(id);
  }, [progress.completed]);

  const saveQuizScore = useCallback((stageId, score, total) => {
    setProgress(prev => ({
      ...prev,
      quizScores: { ...prev.quizScores, [stageId]: { score, total, passed: score >= Math.ceil(total * 0.6) } },
    }));
  }, []);

  const saveNote = useCallback((id, text) => {
    setProgress(prev => ({
      ...prev,
      notes: { ...prev.notes, [id]: text },
    }));
  }, []);

  const getNote = useCallback((id) => {
    return progress.notes[id] || '';
  }, [progress.notes]);

  const toggleProjectCheckItem = useCallback((projectId, item) => {
    setProgress(prev => {
      const current = prev.projectChecklist[projectId] || [];
      const updated = current.includes(item)
        ? current.filter(i => i !== item)
        : [...current, item];
      return {
        ...prev,
        projectChecklist: { ...prev.projectChecklist, [projectId]: updated },
      };
    });
  }, []);

  const getProjectChecklist = useCallback((projectId) => {
    return progress.projectChecklist[projectId] || [];
  }, [progress.projectChecklist]);

  const saveProjectUrl = useCallback((projectId, url) => {
    setProgress(prev => ({
      ...prev,
      projectUrls: { ...prev.projectUrls, [projectId]: url },
    }));
  }, []);

  const completeDailyTask = useCallback((day) => {
    setProgress(prev => {
      if (prev.dailyCompleted.includes(day)) return prev;
      return {
        ...prev,
        dailyCompleted: [...prev.dailyCompleted, day],
        dailyTaskDay: Math.max(prev.dailyTaskDay, day + 1),
      };
    });
  }, []);

  // Custom projects CRUD
  const addCustomProject = useCallback((project) => {
    setProgress(prev => ({
      ...prev,
      customProjects: [...prev.customProjects, {
        id: `custom-${Date.now()}`,
        title: project.title,
        description: project.description || '',
        createdAt: new Date().toISOString(),
      }],
    }));
  }, []);

  const removeCustomProject = useCallback((projectId) => {
    setProgress(prev => ({
      ...prev,
      customProjects: prev.customProjects.filter(p => p.id !== projectId),
      projectChecklist: { ...prev.projectChecklist, [projectId]: undefined },
      projectUrls: { ...prev.projectUrls, [projectId]: undefined },
    }));
  }, []);

  const updateCustomProject = useCallback((projectId, updates) => {
    setProgress(prev => ({
      ...prev,
      customProjects: prev.customProjects.map(p =>
        p.id === projectId ? { ...p, ...updates } : p
      ),
    }));
  }, []);

  const exportProgress = useCallback(() => {
    const data = JSON.stringify(progress, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ml-roadmap-progress.json';
    a.click();
    URL.revokeObjectURL(url);
  }, [progress]);

  const importProgress = useCallback((jsonString) => {
    try {
      const data = JSON.parse(jsonString);
      setProgress({ ...defaultProgress, ...data });
      return true;
    } catch {
      return false;
    }
  }, []);

  const resetProgress = useCallback(() => {
    setProgress({ ...defaultProgress });
  }, []);

  const getStageProgress = useCallback((stage) => {
    let total = 0;
    let done = 0;
    for (const topic of stage.topics) {
      total++;
      if (progress.completed.includes(topic.id)) done++;
      for (const r of topic.resources) {
        total++;
        if (progress.completed.includes(r.id)) done++;
      }
    }
    return { total, done, percent: total > 0 ? Math.round((done / total) * 100) : 0 };
  }, [progress.completed]);

  return {
    progress,
    markComplete,
    markIncomplete,
    isCompleted,
    saveQuizScore,
    saveNote,
    getNote,
    toggleProjectCheckItem,
    getProjectChecklist,
    saveProjectUrl,
    completeDailyTask,
    addCustomProject,
    removeCustomProject,
    updateCustomProject,
    exportProgress,
    importProgress,
    resetProgress,
    getStageProgress,
  };
}
