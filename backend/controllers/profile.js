import { User } from "../models/User.js";
import { Subject } from "../models/subject.js";
import { Task } from "../models/tasks.js";

export const getProfile = async (req, res) => {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId).select("-password");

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

    res.json({
      user,
      totalSubjects,
      totalTasks,
      completedTasks,
      pendingTasks,
    });
  } catch (err) {
    console.log(err);
  }
};

export const updateProfile = async (req, res) => {
  try {
    const userId = req.user.id;

    const { name, email } = req.body;

    const user = await User.findByIdAndUpdate(
      userId,
      {
        name,
        email,
      },
      {
        new: true,
      }
    ).select("-password");

    res.json(user);
  } catch (err) {
    console.log(err);
  }
};