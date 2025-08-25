const express = require("express");
const router = express.Router();
const Task = require("../model/tasks");
router.get("/getAll", async (req, res) => {
  try {
    const allTasks = await Task.find();
    res.send(allTasks);
  } catch (error) {
    res.status(500).send("Error fetching tasks");
  }
});
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Task.findById(id);
    res.render("renderingPage", task);
  } catch (error) {
    res.status(500).send("Error fetching task");
  }
});
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await Task.findByIdAndDelete(id);
    res.redirect('/');
  } catch (error) {
    res.status(500).send("Error deleting task");
  }
});
router.get("/updateTask/:id", async (req, res) => {
  const task = await Task.findById(req.params.id);
  res.render('updateTask', { task });
});
router.post("/Tasks", async (req, res) => {
  try {
    const newTask = new Task(req.body);
    await newTask.save();
    res.redirect('/');
  } catch (error) {
    console.error(error);
    res.status(500).send("Error saving task");
  }
});
router.post("/addTask/:id",async (req,res)=>{
  try
  {
  const newTask=new Task(req.body);
  await newTask.save();
  res.redirect('/');
  }
  catch(error)
  {
    res.status(500).send("Error Adding New Task As Task With This Id Exists")
  }
})
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { Name, Description, Deadline } = req.body;
    const task = await Task.findById(id);
    if (!task) return res.status(404).send("Task not found");

    task.Name = Name;
    task.Description = Description;
    task.Deadline = Deadline;
    await task.save();

    res.redirect('/');
  } catch (error) {
    res.status(500).send("Error updating task");
  }
});
router.get("/updateTask/:id", async (req, res) => {
  const task = await Task.findById(req.params.id);
  res.render('updateTask', { task });
});
module.exports = router;
