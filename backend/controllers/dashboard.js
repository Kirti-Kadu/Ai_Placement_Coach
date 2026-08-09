import { Subject } from "../models/subject.js";
import { Task } from "../models/tasks.js";

export const getDashboard = async (req, res) => {
  try {
    const userId = req.user.id;

    const totalSubjects = await Subject.countDocuments({ userId });

    const totalTasks = await Task.countDocuments({ userId });

    const completedTasks = await Task.countDocuments({
      userId,
      completed: true,
    });

    const pendingTasks = await Task.countDocuments({
      userId,
      completed: false,
    });

    const completion =
      totalTasks === 0
        ? 0
        : Math.round((completedTasks / totalTasks) * 100);

    res.json({
      totalSubjects,
      totalTasks,
      completedTasks,
      pendingTasks,
      completion,
    });
  } catch (err) {
    console.log(err);
  }
};