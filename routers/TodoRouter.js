const express = require('express')
const router = express.Router()
const {createTodo,getTodo} = require('../controllers/TodoController')

router.post('/todo',createTodo)
router.get('/todo:id',getTodo)

module.exports = router