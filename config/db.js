const mongoose = require('mongoose')
require('dotenv').config()

const MONGODB_CONNECT = process.env.MONGODB_URI

const connectDB = async() => {
    try {
        const connect = mongoose.connect(MONGODB_CONNECT)
        console.log('MongoDb connected successFully..');
        
    } catch (error) {
        console.log(error.message);
    }
}

module.exports = connectDB