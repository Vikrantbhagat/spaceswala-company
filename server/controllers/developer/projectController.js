const Project = require("../../models/project");

// ✅ Get all projects
exports.getAllProjects = async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json({ success: true, projects });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ Create a new project
exports.createProject = async (req, res) => {
  try {
    const {
      developerId,
      name,
      location,
      type,
      priceRange,
      totalUnits,
      status,
      launchDate,
      completionDate,
      description,
    } = req.body;

    const newProject = await Project.create({
      developerId,
      name,
      location,
      type,
      priceRange,
      totalUnits,
      status,
      launchDate,
      completionDate,
      description,
    });

    res.status(201).json({
      success: true,
      message: "Project created successfully",
      project: newProject,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ Update a project
exports.updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedProject = await Project.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    if (!updatedProject)
      return res
        .status(404)
        .json({ success: false, message: "Project not found" });

    res.json({
      success: true,
      message: "Project updated successfully",
      project: updatedProject,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ Delete a project
exports.deleteProject = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedProject = await Project.findByIdAndDelete(id);

    if (!deletedProject)
      return res
        .status(404)
        .json({ success: false, message: "Project not found" });

    res.json({
      success: true,
      message: "Project deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
