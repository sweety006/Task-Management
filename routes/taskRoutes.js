const express = require('express');
const router = express.Router();
const Task = require('./../models/Task');
const mongoose = require('mongoose');

router.post('/', async (req, res) => {
  try{
    const task = new Task(req.body);
    await newTask.save();
    // console.log('Task data saved successfully');
    //res.status(201).json(taskData);
    res.status(201).send(task);
  }catch(error){
    console.log(error);//
    //res.status(500).json({ error:'Eror saving Task data' });
     res.status(400).send(error);  
}
});

router.get('/', async (req, res) => {
  try{
    const tasks = await Task.find();
    res.status(200).send(tasks);
  } catch(error) {
    res.status(500).send(error);
  }
});

router.get('/:priority', async(req, res) => {
  try{
    const priority = req.params.priority;
    if(priority == 'high' || priority == 'low' || priority == 'moderate'){
      const response = await Task.find({ priority: priority });
      console.log('Resposne fetched');
      res.status(200).json(response);
    } else{
      res.status(404).json({ err: 'Invalid priority type' });
    }
  }catch(err){
    console.log(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

router.put('/:id', async(req, res) => {
  try{
    const taskId = req.params.id;
     // Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(taskId)) {
      return res.status(400).json({ message: "Invalid Task ID" });
    }
    const updateTaskData = req.body;
    const response = await Task.findByIdAndUpdate(taskId, updateTaskData, {
      new: true,
      runValidators: true,
    })
    if(!response) {
      res.status(404).json({ message: 'Task not found'});
    }
    console.log('Data updated')
    res.status(200).json(response);
  }catch(err){
    console.log(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

router.delete('/:id', async(req, res) => {
  try{
    const taskId = req.params.id;
    const response = await Task.findByIdAndDelete(taskId);
    if(!response) {
      res.status(404).json({ message: 'Task not found'});
    }
    console.log('Task deleted')
    res.status(200).json({ message: 'Task deleted successfully' });
  }catch(err){
    console.log(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = router;