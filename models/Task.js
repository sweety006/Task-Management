const mongoose = require('mongoose');
const taskSchema = new mongoose.Schema({
 title: {
   type: String,
   required: true,
   unique: true
 },
 description: {
    type: String,
    required: true
 },
 priority: {
    type: String,
    enum: ['high','low','moderate'],
    required: true
 },
 dueDate:{
    type: Date,
    required: true
 }
});

const Task = mongoose.model('Task', taskSchema);
module.exports = Task;