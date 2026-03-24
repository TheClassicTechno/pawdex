import { useState } from 'react'
import { questions } from './data/questions'
import QuizCard from './components/QuizCard'
import ResultScreen from './components/ResultScreen'

/**
 * Quiz state machine:
 *   'playing'   – user selects an answer
 *   'submitted' – answer locked in; correct/wrong feedback shown
 *   'finished'  – all questions done; ResultScreen shown
 */
function App() {
  const [currentQ, setCurrentQ] = useState(0)
  const [selected, setSelected] = useState(null)
  const [score, setScore] = useState(0)
  const [phase, setPhase] = useState('playing')
  const [showHint, setShowHint] = useState(false)
  const [hintsLeft, setHintsLeft] = useState(3)

  const total = questions.length
  const question = questions[currentQ]

  const handleSubmit = () => {
    if (!selected || phase !== 'playing') return
    if (selected === question.breed) setScore((s) => s + 10)
    setPhase('submitted')
  }

  const handleNext = () => {
    if (currentQ + 1 >= total) {
      setPhase('finished')
    } else {
      setCurrentQ((q) => q + 1)
      setSelected(null)
      setPhase('playing')
      setShowHint(false)
    }
  }

  const handleHint = () => {
    if (hintsLeft > 0 && !showHint && phase === 'playing') {
      setShowHint(true)
      setHintsLeft((h) => h - 1)
    }
  }

  const handleRestart = () => {
    setCurrentQ(0)
    setSelected(null)
    setScore(0)
    setPhase('playing')
    setShowHint(false)
    setHintsLeft(3)
  }

  if (phase === 'finished') {
    return <ResultScreen score={score} total={total} onRestart={handleRestart} />
  }

  return (
    <div className="min-h-screen bg-[#EFD8B0] flex flex-col items-center justify-start py-6 px-4 relative overflow-hidden">

      {/* Background paw print decorations */}
      <span className="fixed top-8 left-4 text-4xl opacity-20 rotate-12 pointer-events-none select-none" aria-hidden="true">🐾</span>
      <span className="fixed top-40 right-5 text-3xl opacity-15 -rotate-12 pointer-events-none select-none" aria-hidden="true">🐾</span>
      <span className="fixed top-1/2 right-3 text-xl opacity-10 -rotate-6 pointer-events-none select-none" aria-hidden="true">🐾</span>
      <span className="fixed bottom-28 left-6 text-2xl opacity-15 rotate-6 pointer-events-none select-none" aria-hidden="true">🐾</span>

      {/* Quiz card — key resets imgFailed state when question changes */}
      <div className="w-full max-w-sm z-10 pb-24">
        <QuizCard
          key={currentQ}
          question={question}
          currentQ={currentQ}
          total={total}
          selected={selected}
          onSelect={setSelected}
          phase={phase}
          showHint={showHint}
          hintsLeft={hintsLeft}
          score={score}
          onSubmit={handleSubmit}
          onHint={handleHint}
          onNext={handleNext}
        />
      </div>

      {/* Wavy ground decoration */}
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

export default App
