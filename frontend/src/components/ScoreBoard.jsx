import { motion } from 'framer-motion'
import '../styles/ScoreBoard.css'

function ScoreBoard({ score, total }) {

  return (

    <motion.div
      className="score-card"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >

      <h1>Quiz Completed</h1>

      <h2>
        Your Score: {score} / {total}
      </h2>

    </motion.div>
  )
}

export default ScoreBoard