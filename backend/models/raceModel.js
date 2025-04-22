let races = [
  {
    id: 1,
    name: "Beachside Sprint",
    state: "waiting",
    drivers: [],
    laps: []
  },
  {
    id: 2,
    name: "Desert Rally",
    state: "in-progress",
    drivers: [],
    laps: []
  },
  {
    id: 3,
    name: "Night Thunder",
    state: "finished",
    drivers: [],
    laps: []
  }
];

const getAllRaces = () => {
    return races;
};

const addRace = (newRace) => {
    races.push(newRace);
}

module.exports = { getAllRaces, addRace };