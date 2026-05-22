const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

const Question = require('./models/Question')

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect('mongodb://127.0.0.1:27017/quizdb')
.then(() => console.log('MongoDB Connected'))
.catch((err) => console.log(err))

app.get('/questions/:topic', async (req, res) => {

  try {

    const topic = req.params.topic

    console.log(topic)

    const questions = await Question.find({ topic })

    res.json(questions)

  }

  catch (error) {

    res.status(500).json({
      message: error.message
    })

  }

})

const PORT = 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})