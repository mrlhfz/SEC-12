const express = require('express');
const router = express.Router();
const { userRules, handleValidation }= require('../validators/userValidation');

const users = [];

router.post('/', userRules(), handleValidation, (req, res) => {
    const userCreationRequest = req.body;
    const user = {};
    user.name = userCreationRequest.name;
    user.username = userCreationRequest.username;
    user.age = parseInt(userCreationRequest.age);
    user.phoneNumber = userCreationRequest.phoneNumber;
    user.email = userCreationRequest.email;
    user.id = Date.now().toString();
  
    users.push(user);
    res.status(201).json(user);
})

//READ ALL
router.get("/", (req, res) => {
  const ageQuery = req.query.age || 0;

  if (isNaN(parseInt(ageQuery))) {
    res.status(404).json({ error: "Invalid age query parameter" });
  } else {
    const result = users.filter(user => user.age > parseInt(ageQuery));
    res.status(200).json(result);
  }
})

//READ ONE
router.get("/:id", (req, res) => {
  const userId = req.params.id;
  const user = users.find(user => user.id === userId);
  if (user) {
    res.status(200).json(user);
  } else {
    res.status(404).json({ error: "User not found" });
  }
})

router.put("/:id", userRules(), handleValidation, (req, res) => {
  const userId = req.params.id;
  const payload = req.body;
  const user = users.find(user => user.id === userId);
  if (user) {
    res.status(200).json(user);
  } else {
    res.status(404).end();
  }
})

router.delete("/:id", (req, res) => {
  const userId = req.params.id;
  const user = users.find(user => user.id === userId);
  if (user) {
    const indexOfUser = users.findIndex(user => user.id === userId);
    users.splice(indexOfUser, 1);
  }
  res.status(200).json(user);
})

module.exports = router;
