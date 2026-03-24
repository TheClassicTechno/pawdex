import { useState } from 'react'
import AnswerOption from './AnswerOption'

/**
 * QuizCard – the main cream card containing the full quiz UI.
 *
 * Sections (top → bottom):
 *   1. Header bar  – CozyQuiz logo + score badge
 *   2. Title banner – "Guess the Dog Breed!" with decorations
 *   3. Question text
 *   4. Dog image  – with question counter badge + decorative elements
 *   5. Answer options (4 pills)
 *   6. Feedback message (after submit)
 *   7. Hint area
 *   8. Action buttons  – Use Hint | Submit / Next
 */
export default function QuizCard({
  question,
  currentQ,
  total,
  selected,
  onSelect,
  phase,
  showHint,
  hintsLeft,
  score,
  onSubmit,
  onHint,
  onNext,
}) {
  const [imgFailed, setImgFailed] = useState(false)

  const isCorrect = phase === 'submitted' && selected === question.breed
  const isWrong = phase === 'submitted' && selected !== question.breed

  // Reset imgFailed when question changes
  // (handled externally by key prop on QuizCard in App)

  return (
    <div className="bg-[#FFF8F0] rounded-3xl shadow-2xl overflow-hidden border border-[#E8D5C0]">

      {/* ── 1. HEADER ── */}
      <div className="flex justify-between items-center px-5 pt-4 pb-3 border-b border-[#F0E4D8]">
        <div className="flex items-center gap-2">
          <span className="text-xl" role="img" aria-label="paw">🐾</span>
          <span className="font-black text-[#3A1506] text-lg tracking-tight">CozyQuiz</span>
        </div>
        <div className="flex items-center gap-1.5 bg-amber-100 border border-amber-200 rounded-full px-3 py-1 shadow-sm">
          <span className="text-sm">🐾</span>
          <span className="font-black text-amber-700 text-sm">{score}</span>
        </div>
      </div>

      {/* ── 2. TITLE BANNER ── */}
      <div className="mx-4 mt-4 bg-[#F5E8D0] rounded-2xl px-4 py-2.5 text-center border border-[#E0CEB4]">
        <div className="flex items-center justify-center gap-2">
          <span className="text-base">⭐</span>
          <span className="font-black text-[#3A1506] text-base">Guess the Dog Breed!</span>
          <span className="text-base">🍃</span>
        </div>
      </div>

      {/* ── 3. QUESTION TEXT ── */}
      <div className="mx-4 mt-3">
        <div className="bg-[#FFFBF4] border border-[#E8D5C0] rounded-xl px-4 py-2.5 text-center">
          <p className="text-[#5C3520] font-semibold text-sm">{question.question}</p>
        </div>
      </div>

      {/* ── 4. DOG IMAGE ── */}
      <div className="mx-4 mt-3 relative">
        <div
          className="rounded-2xl overflow-hidden bg-[#F5E8D0]"
          style={{ aspectRatio: '4 / 3' }}
        >
          {imgFailed ? (
            /* Friendly fallback if image fails to load */
            <div className="w-full h-full flex flex-col items-center justify-center gap-2">
              <span className="text-6xl">🐕</span>
              <span className="text-[#9B6B4A] text-xs font-semibold">Image unavailable</span>
            </div>
          ) : (
            <img
              key={question.id}
              src={question.image}
              alt={`Dog breed quiz – question ${currentQ + 1}`}
              className="w-full h-full object-cover"
              onError={() => setImgFailed(true)}
            />
          )}
        </div>

        {/* Question counter badge */}
        <div className="absolute top-2 left-2 flex items-center gap-1 bg-[#3A1506]/85 rounded-full px-2.5 py-1 backdrop-blur-sm">
          <span className="text-white text-xs">⏱</span>
          <span className="text-white text-xs font-black">{currentQ + 1}/{total}</span>
        </div>

        {/* Decorative emoji overlays */}
        <span
          className="absolute top-2 right-2 text-base pointer-events-none select-none drop-shadow"
          aria-hidden="true"
        >❤️</span>
        <span
          className="absolute bottom-2 right-2 text-xs pointer-events-none select-none drop-shadow"
          aria-hidden="true"
        >⭐</span>
        <span
          className="absolute bottom-2 left-3 text-xs pointer-events-none select-none drop-shadow"
          aria-hidden="true"
        >✨</span>

        {/* Result overlay after submitting */}
        {phase === 'submitted' && (
          <div
            className={[
              'absolute inset-0 rounded-2xl flex items-center justify-center',
              isCorrect
                ? 'bg-green-500/20 border-2 border-green-500'
                : 'bg-red-400/15 border-2 border-red-400',
            ].join(' ')}
          >
            <span className="text-5xl drop-shadow-lg">
              {isCorrect ? '🎉' : '😅'}
            </span>
          </div>
        )}
      </div>

      {/* ── 5. ANSWER OPTIONS ── */}
      <div className="mx-4 mt-4 flex flex-col gap-2">
        {question.options.map((option) => (
          <AnswerOption
            key={option}
            label={option}
            selected={selected === option}
            isCorrect={phase === 'submitted' && option === question.breed}
            phase={phase}
            onSelect={() => onSelect(option)}
          />
        ))}
      </div>

      {/* ── 6. FEEDBACK MESSAGE ── */}
      {phase === 'submitted' && (
        <div
          className={[
            'mx-4 mt-3 rounded-xl px-4 py-2.5 text-center text-sm font-bold border',
            isCorrect
              ? 'bg-green-50 text-green-800 border-green-200'
              : 'bg-red-50 text-red-700 border-red-200',
          ].join(' ')}
        >
          {isCorrect
            ? '🎉 Correct! You got it right!'
            : `❌ The correct answer is: ${question.breed}`}
        </div>
      )}

      {/* ── 7. HINT ── */}
      {showHint && (
        <div className="mx-4 mt-3 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5">
          <p className="text-amber-800 text-xs font-semibold">
            💡 Hint: {question.hint}
          </p>
        </div>
      )}

      {/* ── 8. ACTION BUTTONS ── */}
      <div className="mx-4 mt-4 mb-5 flex gap-3">
        {/* Hint button */}
        <button
          type="button"
          onClick={onHint}
          disabled={hintsLeft === 0 || showHint || phase === 'submitted'}
          className={[
            'flex-1 flex items-center justify-center gap-1.5 py-3 rounded-full',
            'border-2 border-[#9B6B4A] text-[#7A3D20] font-bold text-sm',
            'transition-all duration-150 active:scale-95',
            'disabled:opacity-40 disabled:cursor-not-allowed',
          ].join(' ')}
        >
          🔍 Use Hint
          {hintsLeft < 3 && phase === 'playing' && !showHint && (
            <span className="text-xs opacity-60">({hintsLeft})</span>
          )}
        </button>

        {/* Submit / Next button */}
        {phase === 'playing' ? (
          <button
            type="button"
            onClick={onSubmit}
            disabled={!selected}
            className={[
              'flex-1 py-3 rounded-full font-black text-sm text-white',
              'bg-[#5C2A1A] shadow-md',
              'transition-all duration-150 active:scale-95',
              'disabled:opacity-40 disabled:cursor-not-allowed',
            ].join(' ')}
          >
            Submit →
          </button>
        ) : (
          <button
            type="button"
            onClick={onNext}
            className={[
              'flex-1 py-3 rounded-full font-black text-sm text-white',
              'bg-[#5C2A1A] shadow-md',
              'transition-all duration-150 active:scale-95',
            ].join(' ')}
          >
            {currentQ + 1 >= total ? '🏁 Finish!' : 'Next →'}
          </button>
        )}
      </div>
    </div>
  )
}
