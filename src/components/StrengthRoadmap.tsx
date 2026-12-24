import { useState } from 'react'

// Sample outputs from the 1.1 generator. See the reproduction notes in CLAIMS.md.
const examples = {
  Strength: [
    ['Strength-Hypertrophy', 'Combine heavier work with muscle-building sets.'],
    ['Neural/Strength', 'Shift toward heavier sets with fewer reps.'],
    ['STR + Volume', 'Follow heavy sets with lighter sets on the same lift.'],
  ],
  Muscle: [
    ['Strength-Hypertrophy', 'Combine heavier work with muscle-building sets.'],
    ['High-Volume Hypertrophy', 'Shift toward more sets and higher reps.'],
    ['Hypertrophy', 'Keep building muscle with moderate reps.'],
  ],
  Both: [
    ['Strength-Hypertrophy', 'Combine heavier work with muscle-building sets.'],
    ['Daily Undulating', 'Change the emphasis from session to session.'],
    ['Strength-Hypertrophy', 'Return to a mix of heavier and muscle-building sets.'],
  ],
} as const

export default function StrengthRoadmap() {
  const [focus, setFocus] = useState<keyof typeof examples>('Strength')
  return (
    <figure className="roadmap-preview strength-example">
      <figcaption className="eyebrow">Sample plans · Intermediate · 3 days a week</figcaption>
      <p className="preview-heading">What comes after week four?</p>
      <div className="goal-choices" role="group" aria-label="Compare sample goals">
        {(['Strength', 'Muscle', 'Both'] as const).map(goal =>
          <button type="button" key={goal} aria-pressed={goal === focus} onClick={() => setFocus(goal)}>{goal}</button>
        )}
      </div>
      <div aria-live="polite" aria-atomic="true">
        {examples[focus].map(([label, explanation], i) =>
          <div className={i === 1 ? 'roadmap-block active-block' : 'roadmap-block'} key={i}>
            <span className="block-number" aria-hidden="true">0{i + 1}</span>
            <div>
              <span className="eyebrow">Weeks {4 * i + 1}–{4 * i + 4}</span>
              <h3>{label}</h3>
              <p>{explanation}</p>
            </div>
          </div>
        )}
      </div>
      <p className="small-note">These examples share an opening block type. Your goal influences the sequence. Your plan can vary, and each block’s workouts are built when it unlocks.</p>
    </figure>
  )
}
