const express = require('express');
const { createNewProject, getAllNewProjects } = require('../controllers/newProjectController');

const router = express.Router();

router.post('/', createNewProject);
router.get('/', getAllNewProjects);

module.exports = router;