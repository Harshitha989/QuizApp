import '../styles/QuestionCard.css'

function QuestionCard({ question, handleAnswer }) {

  return (

    <div className="question-card">

      <h2>
        {question.question}
      </h2>

      <div className="options-board">

        {

          question.options.map((option, index) => (

            <button
              key={index}
              className="option-btn"
              onClick={() => handleAnswer(option)}
            >

              {option}

            </button>

          ))

        }

      </div>

    </div>
  )
}

export default QuestionCard