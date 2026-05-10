import { useState } from 'react';
import Icon from '../components/Icon';
import ProgressBar from '../components/ProgressBar';
import ProgressRing from '../components/ProgressRing';
import Reveal from '../components/Reveal';
import { STAGES } from '../data/roadmap';

const accents = { math: 'var(--accent-1)', coding: 'var(--accent-3)', courses: 'var(--accent-2)', projects: 'var(--warn)' };
const glyphs = { math: '\u2211', coding: '{ }', courses: '\u25CE', projects: '\u25C7' };

export default function Quiz({ progress, saveQuizScore, markComplete }) {
  const [activeStageId, setActiveStageId] = useState(null);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [done, setDone] = useState(false);

  const stage = STAGES.find(s => s.id === activeStageId);

  const handleBack = () => {
    setActiveStageId(null);
    setIdx(0); setPicked(null); setScore(0); setRevealed(false); setDone(false);
  };

  const choose = (i) => {
    if (revealed) return;
    setPicked(i);
    setRevealed(true);
    if (i === stage.quiz[idx].answer) setScore(s => s + 1);
  };

  const advance = () => {
    if (idx + 1 < stage.quiz.length) {
      setIdx(idx + 1); setPicked(null); setRevealed(false);
    } else {
      setDone(true);
      const finalScore = picked === stage.quiz[idx].answer ? score : score; // already updated
      saveQuizScore(stage.id, score + (picked === stage.quiz[idx].answer ? 0 : 0), stage.quiz.length);
      if ((score) >= Math.ceil(stage.quiz.length * 0.6)) {
        markComplete(`quiz-${stage.id}`);
      }
    }
  };

  // Stage selection
  if (!stage) {
    return (
      <div className="flex flex-col gap-10 pb-16">
        <Reveal as="header">
          <div className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-widest border"
            style={{ background: 'rgba(255,255,255,.03)', borderColor: 'var(--border-soft)', color: 'var(--muted)' }}>
            <Icon name="quiz" size={13} /> Checkpoints
          </div>
          <h1 className="text-[clamp(36px,4.2vw,52px)] leading-[1.05] tracking-tighter font-semibold mt-1.5 mb-2.5">
            Test what you know.
          </h1>
          <p className="max-w-[56ch] text-base" style={{ color: 'var(--text-2)' }}>
            Pass each checkpoint (60%) to confirm mastery of the stage.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {STAGES.map((s, i) => {
            const result = progress.quizScores[s.id];
            const accentVar = accents[s.id];
            return (
              <Reveal key={s.id} delay={i * 60} className="rounded-[var(--radius-lg)] border p-6 transition-all hover:-translate-y-[3px] hover:border-[var(--border)]"
                style={{
                  background: 'linear-gradient(180deg, rgba(255,255,255,.035), rgba(255,255,255,.015))',
                  borderColor: 'var(--border-soft)',
                  boxShadow: 'var(--shadow-card)',
                }}>
                <div className="w-16 h-16 rounded-2xl grid place-items-center font-mono text-[28px] border mb-4"
                  style={{
                    color: accentVar,
                    background: `color-mix(in oklch, ${accentVar} 10%, transparent)`,
                    borderColor: `color-mix(in oklch, ${accentVar} 30%, transparent)`,
                  }}>
                  {glyphs[s.id]}
                </div>
                <h3 className="text-lg font-semibold tracking-tight">{s.title} Checkpoint</h3>
                <p className="text-xs mt-1" style={{ color: 'var(--muted)' }}>{s.quiz.length} questions · pass 60%</p>

                {result && (
                  <div className="mt-3 p-2.5 rounded-xl text-sm font-medium border"
                    style={{
                      background: result.passed ? 'color-mix(in oklch, var(--accent-3) 12%, transparent)' : 'color-mix(in oklch, oklch(0.65 0.22 25) 12%, transparent)',
                      borderColor: result.passed ? 'color-mix(in oklch, var(--accent-3) 30%, transparent)' : 'color-mix(in oklch, oklch(0.65 0.22 25) 30%, transparent)',
                      color: result.passed ? 'var(--accent-3)' : 'oklch(0.75 0.18 25)',
                    }}>
                    Score: {result.score}/{result.total} — {result.passed ? 'Passed' : 'Try again'}
                  </div>
                )}

                <button onClick={() => { setActiveStageId(s.id); setIdx(0); setPicked(null); setScore(0); setRevealed(false); setDone(false); }}
                  className="mt-4 inline-flex items-center gap-2 px-[18px] py-[11px] rounded-xl text-sm font-medium text-white border transition-all"
                  style={{
                    background: 'linear-gradient(180deg, color-mix(in oklch, var(--accent-1) 70%, transparent), color-mix(in oklch, var(--accent-2) 55%, transparent))',
                    borderColor: 'color-mix(in oklch, var(--accent-1) 60%, transparent)',
                    boxShadow: '0 8px 24px -8px color-mix(in oklch, var(--accent-2) 70%, transparent), 0 1px 0 rgba(255,255,255,.15) inset',
                  }}>
                  {result ? 'Retake' : 'Start checkpoint'} <Icon name="arrowRight" size={16} />
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    );
  }

  // Results screen
  if (done) {
    const pct = Math.round(score / stage.quiz.length * 100);
    const passed = pct >= 60;
    return (
      <div className="flex flex-col gap-10 pb-16">
        <Reveal className="flex flex-col items-center gap-5 max-w-[540px] mx-auto mt-10 text-center">
          <ProgressRing value={pct} size={220} label={passed ? 'Passed' : 'Try again'} sublabel={`${score} / ${stage.quiz.length} correct`} gradientId="qGrad" />
          <h1 className="text-[44px] font-semibold tracking-tighter mt-3">
            {passed ? 'Checkpoint cleared.' : 'Close — review and retry.'}
          </h1>
          <p className="text-base" style={{ color: 'var(--muted)' }}>
            {passed ? `You've passed the ${stage.title} checkpoint.` : 'You need 60% to pass. Revisit the module and run it back.'}
          </p>
          <div className="flex gap-3 mt-4">
            <button onClick={handleBack} className="inline-flex items-center gap-2 px-[18px] py-[11px] rounded-xl text-sm font-medium text-white border"
              style={{
                background: 'linear-gradient(180deg, color-mix(in oklch, var(--accent-1) 70%, transparent), color-mix(in oklch, var(--accent-2) 55%, transparent))',
                borderColor: 'color-mix(in oklch, var(--accent-1) 60%, transparent)',
              }}>
              Back to checkpoints <Icon name="arrowRight" size={16} />
            </button>
            <button onClick={() => { setIdx(0); setScore(0); setDone(false); setPicked(null); setRevealed(false); }}
              className="inline-flex items-center gap-2 px-[18px] py-[11px] rounded-xl text-sm font-medium border"
              style={{ background: 'rgba(255,255,255,.03)', borderColor: 'var(--border-soft)' }}>
              Retake
            </button>
          </div>
        </Reveal>
      </div>
    );
  }

  // Quiz question
  const q = stage.quiz[idx];
  return (
    <div className="flex flex-col gap-10 pb-16">
      <Reveal as="header" className="flex items-start justify-between gap-8">
        <div>
          <div className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--muted)' }}>
            <button onClick={handleBack} style={{ color: 'var(--text-2)' }} className="hover:underline">Checkpoints</button>
            <Icon name="chevron" size={12} />
            <span>{stage.title}</span>
          </div>
          <h1 className="text-[clamp(36px,4.2vw,52px)] leading-[1.05] tracking-tighter font-semibold mt-1.5">
            {stage.title} checkpoint
          </h1>
        </div>
        <div className="min-w-[280px] flex flex-col gap-1.5">
          <span className="text-xs" style={{ color: 'var(--muted)' }}>Question {idx + 1} of {stage.quiz.length}</span>
          <ProgressBar value={(idx + 1) / stage.quiz.length * 100} />
        </div>
      </Reveal>

      <Reveal key={idx} className="max-w-[760px] mx-auto w-full rounded-[var(--radius-lg)] border p-9 relative overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, rgba(255,255,255,.035), rgba(255,255,255,.015))',
          borderColor: 'var(--border-soft)',
          boxShadow: 'var(--shadow-glow)',
        }}>
        <div className="absolute inset-[-1px] rounded-[inherit] pointer-events-none"
          style={{
            padding: '1px',
            background: 'linear-gradient(135deg, color-mix(in oklch, var(--accent-1) 60%, transparent), transparent 40%, color-mix(in oklch, var(--accent-2) 50%, transparent))',
            WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
            WebkitMaskComposite: 'xor', maskComposite: 'exclude',
          }} />
        <div className="relative">
          <div className="text-[10.5px] font-mono uppercase tracking-widest mb-2" style={{ color: 'var(--muted)' }}>
            Q{String(idx + 1).padStart(2, '0')}
          </div>
          <h2 className="text-[28px] font-semibold tracking-tight leading-[1.25] mb-6" style={{ textWrap: 'balance' }}>
            {q.question}
          </h2>

          <div className="flex flex-col gap-2.5">
            {q.options.map((opt, oi) => {
              const isPicked = picked === oi;
              const isAnswer = revealed && oi === q.answer;
              const isWrong = revealed && isPicked && oi !== q.answer;
              return (
                <button key={oi} disabled={revealed} onClick={() => choose(oi)}
                  className="flex items-center gap-3.5 px-[18px] py-4 rounded-[14px] border text-[15px] text-left transition-all disabled:cursor-default"
                  style={{
                    background: isAnswer ? 'color-mix(in oklch, var(--accent-3) 14%, transparent)'
                      : isWrong ? 'color-mix(in oklch, oklch(0.65 0.22 25) 14%, transparent)'
                      : 'rgba(255,255,255,.025)',
                    borderColor: isAnswer ? 'color-mix(in oklch, var(--accent-3) 50%, transparent)'
                      : isWrong ? 'color-mix(in oklch, oklch(0.65 0.22 25) 50%, transparent)'
                      : 'var(--border-soft)',
                    color: isAnswer ? 'var(--accent-3)' : isWrong ? 'oklch(0.75 0.18 25)' : 'var(--text)',
                    transform: !revealed ? undefined : undefined,
                  }}
                  onMouseEnter={e => { if (!revealed) { e.currentTarget.style.background = 'rgba(255,255,255,.05)'; e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'translateX(2px)'; } }}
                  onMouseLeave={e => { if (!revealed) { e.currentTarget.style.background = 'rgba(255,255,255,.025)'; e.currentTarget.style.borderColor = 'var(--border-soft)'; e.currentTarget.style.transform = 'none'; } }}>
                  <span className="w-7 h-7 rounded-lg grid place-items-center text-xs font-mono shrink-0 border"
                    style={{
                      background: isAnswer ? 'var(--accent-3)' : isWrong ? 'oklch(0.65 0.22 25)' : 'rgba(255,255,255,.04)',
                      borderColor: isAnswer ? 'var(--accent-3)' : isWrong ? 'oklch(0.65 0.22 25)' : 'var(--border-soft)',
                      color: isAnswer || isWrong ? '#fff' : 'inherit',
                    }}>
                    {String.fromCharCode(65 + oi)}
                  </span>
                  <span className="flex-1">{opt}</span>
                  {isAnswer && <Icon name="check" size={16} />}
                  {isWrong && <Icon name="close" size={16} />}
                </button>
              );
            })}
          </div>

          {revealed && (
            <div className="flex items-center gap-2.5 p-3.5 mt-4 rounded-xl border"
              style={{
                background: 'rgba(255,255,255,.025)',
                borderColor: picked === q.answer ? 'color-mix(in oklch, var(--accent-3) 30%, transparent)' : 'color-mix(in oklch, oklch(0.65 0.22 25) 30%, transparent)',
                color: picked === q.answer ? 'var(--accent-3)' : 'oklch(0.78 0.16 25)',
              }}>
              <Icon name={picked === q.answer ? 'check' : 'close'} size={16} />
              <span className="flex-1 text-[13.5px]" style={{ color: 'var(--text-2)' }}>
                {picked === q.answer ? 'Correct — well done.' : `Not quite. The answer is ${String.fromCharCode(65 + q.answer)}.`}
              </span>
              <button onClick={advance} className="inline-flex items-center gap-1.5 px-3 py-[7px] rounded-[9px] text-xs font-medium text-white border"
                style={{
                  background: 'linear-gradient(180deg, color-mix(in oklch, var(--accent-1) 70%, transparent), color-mix(in oklch, var(--accent-2) 55%, transparent))',
                  borderColor: 'color-mix(in oklch, var(--accent-1) 60%, transparent)',
                }}>
                {idx + 1 < stage.quiz.length ? 'Next' : 'See results'} <Icon name="arrowRight" size={14} />
              </button>
            </div>
          )}
        </div>
      </Reveal>
    </div>
  );
}
