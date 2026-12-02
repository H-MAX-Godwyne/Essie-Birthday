
import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Heart, Sparkles, Trophy } from 'lucide-react'

const questions = [
  {
    question: 'Where did our paths finally cross?',
    options: ['A shopping mall', 'TULWET Hill', 'A university', 'A restaurant'],
    answer: 'TULWET Hill',
  },
  {
    question: 'When did we finally meet?',
    options: ['December 2024', 'June 2025', 'October 2025', 'January 2026'],
    answer: 'October 2025',
  },
  {
    question: 'When had I first seen you?',
    options: ['2020', '2021', '2022', '2024'],
    answer: '2022',
  },
  {
    question: 'Who was with you at TULWET?',
    options: ['Dorah', 'Your sister', 'Your cousin', 'Your classmate'],
    answer: 'Dorah',
  },
  {
    question: 'Who is my cousin who was there?',
    options: ['Brian', 'Kevin', 'Duncan', 'David'],
    answer: 'Duncan',
  },
]

export default function BirthdayQuiz() {
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState('')
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const [showFeedback, setShowFeedback] = useState(false)

  const question = questions[current]

  const chooseAnswer = (option) => {
    if (selected || showFeedback) return

    setSelected(option)
    setShowFeedback(true)

    if (option === question.answer) {
      setScore((previous) => previous + 1)
    }
  }

  const nextQuestion = () => {
    if (current === questions.length - 1) {
      setFinished(true)
    } else {
      setCurrent((previous) => previous + 1)
    }

    setSelected('')
    setShowFeedback(false)
  }

  const restartQuiz = () => {
    setCurrent(0)
    setSelected('')
    setScore(0)
    setFinished(false)
    setShowFeedback(false)
  }

  return (
    <section className="quiz-section" id="birthday-quiz">
      <div className="quiz-heading">
        <span className="section-eyebrow">A LITTLE GAME FOR YOU</span>
        <h2>How well do you know <span>our story?</span></h2>
        <p>
          Five little questions about some memories.
          Let's see how many you remember!
        </p>
        <Sparkles size={22} className="quiz-sparkle" />
      </div>

      <div className="quiz-container">
        <AnimatePresence mode="wait">
          {!finished ? (
            <motion.div
              key={current}
              className="quiz-card"
              initial={{ opacity: 0, x: 35 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -35 }}
              transition={{ duration: 0.3 }}
            >
              <div className="quiz-progress">
                <span>QUESTION {current + 1} OF {questions.length}</span>
                <span>{score} CORRECT</span>
              </div>

              <div className="quiz-progress-track">
                <div
                  className="quiz-progress-fill"
                  style={{
                    width: `${((current + 1) / questions.length) * 100}%`,
                  }}
                />
              </div>

              <h3>{question.question}</h3>

              <div className="quiz-options">
                {question.options.map((option) => {
                  const isCorrect = option === question.answer
                  const isSelected = option === selected

                  let optionClass = ''

                  if (showFeedback && isCorrect) {
                    optionClass = 'correct'
                  } else if (showFeedback && isSelected && !isCorrect) {
                    optionClass = 'incorrect'
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      className={`quiz-option ${optionClass}`}
                      onClick={() => chooseAnswer(option)}
                      disabled={showFeedback}
                    >
                      {option}
                      {showFeedback && isCorrect && (
                        <span>✓</span>
                      )}
                      {showFeedback && isSelected && !isCorrect && (
                        <span>×</span>
                      )}
                    </button>
                  )
                })}
              </div>

              {showFeedback && (
                <motion.div
                  className="quiz-feedback"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <p>
                    {selected === question.answer
                      ? 'You got it right, beautiful! ❤️'
                      : `The answer is ${question.answer}. Every memory matters! ♡`}
                  </p>

                  <button
                    type="button"
                    className="quiz-next-button"
                    onClick={nextQuestion}
                  >
                    {current === questions.length - 1
                      ? 'SEE MY RESULT'
                      : 'NEXT QUESTION'}
                  </button>
                </motion.div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="result"
              className="quiz-result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <Trophy size={43} className="quiz-trophy" />

              <span className="section-eyebrow">YOUR FINAL RESULT</span>

              <h3>{score} / {questions.length}</h3>

              <h4>
                {score === 5
                  ? 'You remember every little detail!'
                  : score >= 3
                    ? 'You know our story beautifully!'
                    : 'There are still memories to discover!'}
              </h4>

              <p>
                No matter your score, you will always be
                someone special in this story.
              </p>

              <Heart size={23} fill="currentColor" />

              <button
                type="button"
                className="quiz-next-button"
                onClick={restartQuiz}
              >
                PLAY AGAIN
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
