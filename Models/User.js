import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
    name: {type: String, required: true},
    age: {type: Number, required: true},
    email: {type: String, required: true},
    password: {type: String, required: true},
    gender: {type: String, required: true},
    addiction: {type: [String], default: []},
    responses:[{questionNumber: Number, answer: String, score: Number}],
    addictionResult: String
},{timestamps:true})

export const User = mongoose.model("user", userSchema)
