require('dotenv').config()

const cors = require('cors')
const express = require('express')

const app = express()
const port = process.env.PORT || 5001

app.use(cors())
app.use(express.json())

app.get('/api/health', (_request, response) => {
  response.json({
    status: 'ok',
    message: 'Resto backend is running',
  })
})

app.listen(port, () => {
  console.log(`Resto backend listening on http://localhost:${port}`)
})
