// const express = require('express');
// const { registerUser, loginUser } = require('../services/user.service');
// const router = express.Router();

// router.post('/register', async (req, res) => {
//   try {
//     const result = await registerUser(req.body);
//     res.status(201).json(result);
//   } catch (err) {
//     res.status(400).json({ error: err.message });
//   }
// });

// router.post('/login', async (req, res) => {
//   try {
//     // const { phoneNumber, password } = req.body;
//     const result = await loginUser(req.body);
//     res.status(200).json(result);
//   } catch (err) {
//     res.status(400).json({ error: err.message });
//   }
// });

// module.exports = router;
// routes/auth.routes.js


const express = require('express');
const { registerUserController, loginUserController } = require('../controller/user.controller');
const router = express.Router();

router.post('/register', registerUserController);
router.post('/login', loginUserController);

module.exports = router;

