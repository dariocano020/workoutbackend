const { v4: uuid } = require("uuid");//renombro la versión 4 de uuid a uuid por facilidad al leer código
const Workout = require("../database/workout")
const getAllWorkouts = (filterParams) => {
  const allWorkouts = Workout.getAllWorkouts(filterParams);
  return allWorkouts;
};
const getOneWorkout = (workoutId) => {
  const workout = Workout.getOneWorkout(workoutId)
  return workout;
};

const createNewWorkout = (newWorkout) => {
  const workoutToInsert = {
    ...newWorkout,//crea una copia del objeto
    id: uuid(),
    createdAt: new Date().toLocaleString("en-US", { timeZone: "UTC" }),
    updatedAt: new Date().toLocaleString("en-US", { timeZone: "UTC" }),
  };
  const createdWorkout = Workout.createNewWorkout(workoutToInsert);
  return createdWorkout;
};

const updateOneWorkout = () => {
  return;
};

const deleteOneWorkout = () => {
  return;
};

module.exports = {
  getAllWorkouts,
  getOneWorkout,
  createNewWorkout,
  updateOneWorkout,
  deleteOneWorkout,
};