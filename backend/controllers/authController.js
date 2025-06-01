//Deals with http requests
//Validates input, uses model functions
//Prepares and sends back responses (res.json, res.status, etc.) 

const { validateAccessKey } = require("../services/authService");

const loginHandler = async (req, res) => {
  const { token, type } = req.body;

  const isValid = validateAccessKey(token, type);

  if (!isValid) {
    return res.status(401).json({ message: "Invalid access key" });
  }

  res.status(200).json({ message: "Authentication successful" });
};

module.exports = { loginHandler };