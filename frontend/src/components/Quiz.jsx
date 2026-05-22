import { useEffect, useState } from 'react'
import axios from 'axios'

import '../styles/Quiz.css'

function Quiz({ topic }) {

  const [questions, setQuestions] = useState([])
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState('')
  const [score, setScore] = useState(0)
  const [showScore, setShowScore] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {

    axios
      .get(`http://localhost:5000/questions/${topic}`)

      .then((response) => {

        setQuestions(response.data)

        setLoading(false)

      })

      .catch((error) => {

        console.log(error)

        setLoading(false)

      })

  }, [topic])

  if (loading) {

    return <h1 className="loading">Loading...</h1>

  }

  if (questions.length === 0) {

    return <h1 className="loading">No Questions Found</h1>

  }

  const question = questions[currentQuestion]

  const handleOptionClick = (option) => {

    setSelectedAnswer(option)

  }

  const handleNext = () => {

    if (selectedAnswer === question.answer) {

      setScore(score + 1)

    }

    setSelectedAnswer('')

    const nextQuestion = currentQuestion + 1

    if (nextQuestion < questions.length) {

      setCurrentQuestion(nextQuestion)

    }

    else {

      setShowScore(true)

    }
  }

  const handlePrevious = () => {

    if (currentQuestion > 0) {

      setCurrentQuestion(currentQuestion - 1)

      setSelectedAnswer('')

    }
  }

  return (

    <div className="quiz-container">

      {

        showScore

          ?

          (

            <div className="score-card">

              <h1>Quiz Completed 🎉</h1>

              <h2>
                Score: {score} / {questions.length}
              </h2>

            </div>

          )

          :

          (

            <div className="question-card">

              <h2>
                Question {currentQuestion + 1}
              </h2>

              <p className="question-text">
                {question.question}
              </p>

              <div className="options-board">

                {

                  question.options.map((option, index) => {

                    let buttonClass = 'option-btn'

                    if (selectedAnswer) {

                      if (option === question.answer) {

                        buttonClass += ' correct'

                      }

                      else if (
                        option === selectedAnswer
                      ) {

                        buttonClass += ' wrong'

                      }
                    }

                    return (

                      <button
                        key={index}
                        className={buttonClass}
                        onClick={() => handleOptionClick(option)}
                        disabled={selectedAnswer}
                      >

                        {option}

                      </button>

                    )

                  })

                }

              </div>

              {

                selectedAnswer &&
                selectedAnswer !== question.answer && (

                  <div className="explanation-box">

                    <h3>Correct Answer:</h3>

                    <p>{question.answer}</p>

                    <p>
                      Review this concept carefully.
                    </p>

                  </div>

                )

              }

              <div className="navigation-buttons">

                <button
                  onClick={handlePrevious}
                  disabled={currentQuestion === 0}
                  className="nav-btn"
                >
                  Previous
                </button>

                <button
                  onClick={handleNext}
                  disabled={!selectedAnswer}
                  className="nav-btn"
                >
                  Next
                </button>

              </div>

            </div>

          )

      }

    </div>
  )
}

export default Quiz