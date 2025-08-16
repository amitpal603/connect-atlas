const express = require('express')
require('dotenv').config()
const TodoRouter = require('./routers/TodoRouter')
const connectDB = require('./config/db')

const app = express()
app.use(express.json())
app.use('/api/v1',TodoRouter)
connectDB()

const PORT = process.env.PORT

app.get('/',(req,res) => {
    res.send("Home page")
})

app.listen(PORT,() => {
    console.log(`Server listen on PORT No : ${PORT}`);
    
})