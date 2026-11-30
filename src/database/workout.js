const DB = require("./db.json");

const getAllWorkouts = (filterParams) => {
  let workouts = DB.workouts;
  if (filterParams && filterParams.mode) {
    workouts = workouts.filter((workout) =>
      workout.mode.toLowerCase().includes(filterParams.mode.toLowerCase())
    );
  }
  if (filterParams && filterParams.equipment) {
    workouts = workouts.filter((workout) =>
      workout.equipment &&
      workout.equipment.some((item) =>
        item.toLowerCase().includes(filterParams.equipment.toLowerCase())
      )
    );
  }
  if (filterParams && filterParams.limit) {
    const limitNum = parseInt(filterParams.limit, 10);
    if (!isNaN(limitNum) && limitNum > 0) {
      workouts = workouts.slice(0, limitNum);
    }
  }
  return workouts;
};

const getOneWorkout = (workoutId) => {
  const workout = DB.workouts.find((workout) => workout.id === workoutId);

  if (!workout) {
    return;
  }
  return workout;
};

const createNewWorkout = (newWorkout) => {
  const nw = DB.workouts.find((workout) => workout.id === newWorkout.id);
  if (nw) {
    return;
  }
  DB.workouts.push(newWorkout);
  return newWorkout;
};

module.exports = { getAllWorkouts, getOneWorkout, createNewWorkout };