//Manages core logic for login

const validateAccessKey = (providedKey, roleType) => {
  const expectedKey = {
    receptionist: process.env.RECEPTIONIST_KEY,
    race_observer: process.env.OBSERVER_KEY,
    security_officer: process.env.SAFETY_KEY,
  }[roleType];

  return providedKey === expectedKey;
};

module.exports = { validateAccessKey };