import { motion } from 'framer-motion'
import '../styles/TopicSelection.css'

function TopicSelection({ chooseTopic }) {

  const topics = [
    'React',
    'JavaScript',
    'MongoDB',
    'Python'
  ]

  return (

    <motion.div
      className="topics-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >

      <div className="topics-card">

        <h1>Select Quiz Topic</h1>

        <div className="topic-grid">

          {
            topics.map((topic, index) => (

              <button
                key={index}
                className="topic-btn"
                onClick={() => chooseTopic(topic)}
              >
                {topic}
              </button>

            ))
          }

        </div>

      </div>

    </motion.div>
  )
}

export default TopicSelection