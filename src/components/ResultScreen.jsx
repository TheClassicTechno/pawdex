/**
 * ResultScreen – shown after all questions are answered.
 * Displays medal, score, progress bar, and a replay button.
 */
export default function ResultScreen({ score, total, onRestart }) {
  const maxScore = total * 10
  const pct = maxScore > 0 ? Math.round((score / maxScore) * 100) : 0

  let medal = '🐾'
  let message = 'Keep practicing — you\'ll get there!'

  if (pct === 100) {
    medal = '🥇'
    message = 'Perfect score! You\'re a certified dog breed expert!'
  } else if (pct >= 80) {
    medal = '🥈'
    message = 'Impressive! You really know your dogs!'
  } else if (pct >= 60) {
    medal = '🥉'
    message = 'Not bad! Keep studying those breeds!'
  } else if (pct >= 40) {
    medal = '🐕'
    message = 'You\'re learning! Every pup counts!'
  }

  return (
    <div className="min-h-screen bg-[#EFD8B0] flex items-center justify-center px-4 py-8 relative overflow-hidden">
      {/* Background paw decorations */}
      <span className="fixed top-8 left-4 text-4xl opacity-20 rotate-12 pointer-events-none select-none" aria-hidden="true">🐾</span>
      <span className="fixed top-32 right-5 text-3xl opacity-20 -rotate-12 pointer-events-none select-none" aria-hidden="true">🐾</span>
      <span className="fixed bottom-32 left-6 text-2xl opacity-15 rotate-6 pointer-events-none select-none" aria-hidden="true">🐾</span>

      <div className="w-full max-w-sm z-10">
        <div className="bg-[#FFF8F0] rounded-3xl shadow-2xl overflow-hidden border border-[#E8D5C0]">

          {/* Header */}
          <div className="flex justify-center items-center gap-2 px-5 pt-5 pb-4 border-b border-[#F0E4D8]">
            <span className="text-2xl">🐾</span>
            <span className="font-black text-[#3A1506] text-xl tracking-tight">CozyQuiz</span>
          </div>

          <div className="px-6 py-6 text-center">
            {/* Medal */}
            <div className="text-7xl mb-3 drop-shadow">{medal}</div>

            {/* Title */}
            <h2 className="font-black text-[#3A1506] text-2xl mb-2">Quiz Complete!</h2>
            <p className="text-[#7A3D20] font-semibold text-sm mb-6">{message}</p>

            {/* Score card */}
            <div className="bg-[#F5E8D0] rounded-2xl p-5 mb-6 border border-[#E0CEB4]">
              <p className="text-[#9B6B4A] text-xs font-bold uppercase tracking-widest mb-1">
                Your Score
              </p>
              <p className="font-black text-[#3A1506] text-5xl leading-none">{score}</p>
              <p className="text-[#9B6B4A] text-xs mt-1">
                {score} / {maxScore} points
              </p>

              {/* Progress bar */}
              <div className="mt-4 bg-[#E8D5C0] rounded-full h-3 overflow-hidden">
                <div
                  className="h-full bg-[#5C2A1A] rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <p className="text-[#9B6B4A] text-xs mt-1 font-semibold">{pct}% correct</p>
            </div>

            {/* Stars breakdown */}
            <div className="flex justify-center gap-1.5 mb-6">
              {Array.from({ length: total }).map((_, i) => (
                <span
                  key={i}
                  className="text-xl"
                  role="img"
                  aria-label={i * 10 < score ? 'correct' : 'missed'}
                >
                  {i * 10 < score ? '⭐' : '✩'}
                </span>
              ))}
            </div>

            {/* Play again */}
            <button
              type="button"
              onClick={onRestart}
              className="w-full py-4 rounded-full bg-[#5C2A1A] text-white font-black text-base shadow-md active:scale-95 transition-transform"
            >
              Play Again 🐾
            </button>
          </div>
        </div>
      </div>

      {/* Ground decoration */}
      <div className="fixed bottom-0 left-0 right-0 pointer-events-none z-0">
        <div
          className="h-20 bg-[#C4956A]"
          style={{ borderRadius: '60% 60% 0 0 / 40% 40% 0 0' }}
        />
        <span
          className="absolute bottom-3 left-1/2 -translate-x-1/2 text-2xl"
          aria-hidden="true"
        >🦴</span>
      </div>
    </div>
  )
}
