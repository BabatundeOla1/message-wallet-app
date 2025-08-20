const { registerUser, loginUser } = require('../services/user.service');

async function registerController(req, res) {
  try {
    const result = await registerUser(req.body);
    res.status(201).json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
    next(err);
  }
}

async function loginController(req, res) {
  try {
    const result = await loginUser(req.body);
    res.status(200).json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
    next(err);
  }
}

module.exports = {
  registerController,
  loginController,
};
