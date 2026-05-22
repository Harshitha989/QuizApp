import { useState } from 'react'

import Navbar from './components/Navbar'
import Home from './components/Home'
import TopicSelection from './components/TopicSelection'
import Quiz from './components/Quiz'

import './styles/App.css'

function App() {

  const [screen, setScreen] = useState('home')
  const [selectedTopic, setSelectedTopic] = useState('')

  const startQuiz = () => {
    setScreen('topics')
  }

  const chooseTopic = (topic) => {
    setSelectedTopic(topic)
    setScreen('quiz')
  }

  return (

    <div className="app">

      <Navbar />

      {
        screen === 'home' &&
        <Home startQuiz={startQuiz} />
      }

      {
        screen === 'topics' &&
        <TopicSelection chooseTopic={chooseTopic} />
      }

      {
        screen === 'quiz' &&
        <Quiz topic={selectedTopic} />
      }

    </div>
  )
}

export default App