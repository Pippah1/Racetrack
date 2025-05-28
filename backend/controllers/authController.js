//Deals with http requests
//Validates input, uses model functions
//Prepares and sends back responses (res.json, res.status, etc.) 

const { validateAccessKey } = require("../models/authModel");

const loginHandler = (req, res) => {
  const { token, type } = req.body;

  const isValid = validateAccessKey(token, type);

  if (!isValid) {
    setTimeout(() => {
      return res.status(401).json({ message: "Invalid access key" });
    }, 500);
    return;
  }

  res.status(200).json({ message: "Authentication successful" });
};

module.exports = { loginHandler };