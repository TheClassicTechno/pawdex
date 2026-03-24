/**
 * AnswerOption – pill-shaped answer button matching CozyQuiz design.
 *
 * Visual states:
 *   playing + unselected  → cream background, brown text
 *   playing + selected    → dark brown background, white text, filled radio dot
 *   submitted + correct   → green background, white text, filled radio dot
 *   submitted + selected wrong → red background, white text, × in circle
 *   submitted + neither   → cream, dimmed
 */
export default function AnswerOption({ label, selected, isCorrect, phase, onSelect }) {
  const isPlayingSelected = phase === 'playing' && selected
  const isSubmittedCorrect = phase === 'submitted' && isCorrect
  const isSubmittedWrong = phase === 'submitted' && selected && !isCorrect
  const isSubmittedNeutral = phase === 'submitted' && !isCorrect && !selected

  // Background + text
  let bg = 'bg-[#F0E4D0]'
  let text = 'text-[#3A1506]'
  let border = 'border border-[#DCC8B0]'
  let opacity = ''

  if (isPlayingSelected) {
    bg = 'bg-[#5C2A1A]'
    text = 'text-white'
    border = 'border border-[#5C2A1A]'
  } else if (isSubmittedCorrect) {
    bg = 'bg-green-600'
    text = 'text-white'
    border = 'border border-green-600'
  } else if (isSubmittedWrong) {
    bg = 'bg-red-500'
    text = 'text-white'
    border = 'border border-red-500'
  } else if (isSubmittedNeutral) {
    opacity = 'opacity-50'
  }

  // Radio circle
  const showDot = isPlayingSelected || isSubmittedCorrect
  const showX = isSubmittedWrong
  const circleBorder = (isPlayingSelected || isSubmittedCorrect || isSubmittedWrong)
    ? 'border-white'
    : 'border-[#9B6B4A]'

  const isClickable = phase === 'playing'

  return (
    <button
      type="button"
      onClick={isClickable ? onSelect : undefined}
      className={[
        'w-full flex items-center gap-3 px-4 py-3 rounded-full font-semibold text-sm text-left',
        'transition-all duration-150',
        bg, text, border, opacity,
        isClickable ? 'cursor-pointer hover:brightness-95 active:scale-[0.98]' : 'cursor-default',
      ].join(' ')}
    >
      {/* Radio circle */}
      <span
        className={[
          'w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0',
          circleBorder,
        ].join(' ')}
      >
        {showDot && <span className="w-2.5 h-2.5 rounded-full bg-white block" />}
        {showX && <span className="text-white text-xs font-black leading-none">✕</span>}
      </span>

      {label}
    </button>
  )
}
