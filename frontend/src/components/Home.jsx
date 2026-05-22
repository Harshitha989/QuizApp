import { motion } from 'framer-motion'
import '../styles/Home.css'

function Home({ startQuiz }) {

  return (

    <motion.div
      className="home-container"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >

      <div className="glass-card">

        <h1>Welcome To Quiz App</h1>

        <p>
          Test your knowledge with exciting quizzes
        </p>

        <button
          className="start-btn"
          onClick={startQuiz}
        >
          Start Quiz
        </button>

      </div>

    </motion.div>
  )
}

export default Home