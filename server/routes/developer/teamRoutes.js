const express = require("express");
const router = express.Router();
const {
  getAllTeamMembers,
  createTeamMember,
  updateTeamMember,
  deleteTeamMember,
} = require("../../controllers/developer/teamController");

// GET all team members
router.get("/", getAllTeamMembers);

// POST create new team member
router.post("/", createTeamMember);

// PUT update team member
router.put("/:id", updateTeamMember);

// DELETE remove team member
router.delete("/:id", deleteTeamMember);

module.exports = router;
