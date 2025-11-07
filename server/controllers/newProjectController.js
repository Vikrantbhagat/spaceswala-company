const NewProject = require('../models/newProject');

// Create new project
const createNewProject = async (req, res) => {
  try {
    const newProject = new NewProject(req.body);
    const savedProject = await newProject.save();
    res.status(201).json({
      success: true,
      data: savedProject
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Get all projects
const getAllNewProjects = async (req, res) => {
  try {
    const projects = await NewProject.find().populate('createdBy', 'name email');
    res.status(200).json({
      success: true,
      data: projects
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  createNewProject,
  getAllNewProjects
};