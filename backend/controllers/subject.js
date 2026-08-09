import { Subject } from "../models/subject.js";

export const getSubjects = async (req, res) => {
  const subjects = await Subject.find({
    userId: req.user.id
  });

  res.json(subjects);
};

export const newSubject = async (req, res) => {
  const { name } = req.body;

  const subject = await Subject.create({
    name,
    userId: req.user.id,
  });

  res.status(201).json(subject);
};
export const updateSubject = async (req, res) => {
  const { id } = req.params;
  const { name } = req.body;

  const subject = await Subject.findOneAndUpdate(
    {
        _id: id,
        userId: req.user.id,
    },
    {
        name,
    },
    { returnDocument: "after" }
);

  res.json(subject);
};

export const deleteSubject = async (req, res) => {
  const { id } = req.params;

  await Subject.findOneAndDelete(
    {
      _id: id,
      userId:req.user.id,
    });

  res.json({
    message: "Deleted",
  });

};