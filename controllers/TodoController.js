const Todo = require('../models/TodoSchema')


const createTodo = async(req,res) => {
    const {title,description} = req.body
    try {
        const newTodos = new Todo({title,description})
        await newTodos.save()

        res.status(201).json({
            success: true,
            message:'created successFull..',
            data: newTodos
        })
    } catch (error) {
        console.log(error.message);
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
        
    }
}

const getTodo = async(req,res) => {
    const {id} = req.params
    try {
        const GetTodos = await Todo.findById(id)

        if(!GetTodos || GetTodos.length === 0){
            res.json({
                message: "There are no any todos"
            })
        }

        res.status(200).json({
            success: true,
            data: GetTodos
        })
    } catch (error) {
         console.log(error.message);
         res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}
module.exports = {createTodo,getTodo}