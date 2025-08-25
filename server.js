const express = require("express");
const methodOverride = require('method-override');
const app = express();
const port = 3019;
const mongoose = require('mongoose');
const Task = require("./model/tasks");
app.set('view engine', 'hbs');
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));
const tasksRouter = require("./routes/tasks");
app.use('/Tasks', tasksRouter);
app.use((req, res, next) => {
  console.log("Self made Global Middleware running");
  next();
});
mongoose.connect('mongodb://127.0.0.1:27017/students1')
  .then(() => console.log("Connected To The Database"))
  .catch((err) => console.log(err));
app.get('/', async (req, res) => {
  try 
  {
    let ok = await Task.find();
    res.render("tasksRender", { ok });
  } 
  catch (error) 
  {
    console.error(error);
    res.status(500).send("Error fetching tasks");
  }
});
app.get("/updateTask", (req, res) => {
  res.render('updateTask', { query: req.query });
});
app.get("/addTask", (req, res) => {
  res.render('addTask');
});
app.get("/updateTask/:id", async (req, res) => {
  const task = await Task.findById(req.params.id);
  res.render('updateTask', { task });
});
app.post("/Tasks", async (req, res) => {
  try {
    const newTask = new Task(req.body);
    await newTask.save();
    res.redirect('/');
  } catch (error) {
    console.error(error);
    res.status(500).send("Error saving task");
  }
});
app.post("/addTask/:id",async (req,res)=>{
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
app.listen(port, () => {
  console.log("Server Running on port: " + port);
});