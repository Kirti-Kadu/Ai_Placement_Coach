import { Task } from "../models/tasks.js"

export const getTasks = async(req,res) => {
    
    const { subjectId } = req.params;

    const tasks = await Task.find({
       subjectId: subjectId,
       userId: req.user.id,
    });
    
    res.json(tasks);
}

export const addTask = async(req,res) => {

  const { title,priority,deadline,subjectId } = req.body;

  console.log(req.body);
   const task = await Task.create({
    title: title,
    priority: priority,
    deadline: deadline,
    subjectId: subjectId,
    userId: req.user.id,
  });

  res.json(task);
}
export const updateTask = async (req, res) => {
  const { id } = req.params;

  const task = await Task.findByIdAndUpdate(
    id,
    req.body,
    { returnDocument: "after" }
  );

  res.json(task);
};
export const deleteTask = async(req,res) => {

    await Task.findOneAndDelete({
  _id: req.params.id,
  userId: req.user.id,
});

    res.json({
      message: "Deleted",
    });
};

export const toggleComplete = async(req,res) => {

   const task = await Task.findOne({
  _id: req.params.id,
  userId: req.user.id,
});

    if (!task) {
  return res.status(404).json({
    message: "Task not found",
  });
}

  task.completed =
    !task.completed;

  await task.save();

  res.json(task);

}

