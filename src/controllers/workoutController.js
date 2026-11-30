const workoutService = require("../services/workoutService");

const getAllWorkouts = (req, res) => {
  const { mode, equipment, limit } = req.query;
  const allWorkouts = workoutService.getAllWorkouts({ mode, equipment, limit });
  res.send({ status: "OK", data: allWorkouts });
};

const getOneWorkout = (req, res) => {
  const {
    params: { workoutId },
  } = req;

  if (!workoutId) {
    return res.status(400).send({
      status: "FAILED",
      data: { error: "Parameter ':workoutId' can not be empty" },
    });
  }

  const workout = workoutService.getOneWorkout(workoutId);
  if (!workout) {
    return res.status(404).send({
      status: "FAILED",
      data: { error: `Can't find workout with the id '${workoutId}'` },
    });
  }
  res.send({ status: "OK", data: workout });
};

const createNewWorkout = (req, res) => {
  const createdWorkout = workoutService.createNewWorkout();
  res.send("Create a new workout");
};

const updateOneWorkout = (req, res) => {
  const updatedWorkout = workoutService.updateOneWorkout();
  res.send("Update an existing workout");
};

const deleteOneWorkout = (req, res) => {
  workoutService.deleteOneWorkout();
  res.send("Delete an existing workout");
};

module.exports = {
  getAllWorkouts,
  getOneWorkout,
  createNewWorkout,
  updateOneWorkout,
  deleteOneWorkout,
};