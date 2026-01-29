const Project = require("../models/Project"); // ❗ THIS WAS ALSO MISSING

// ADD PROJECT
exports.addProject = async (req, res) => {
  try {
    console.log("FILE:", req.file);
    console.log("BODY:", req.body);

    const { name, description } = req.body;
    const image = req.file ? req.file.filename : null;

    const project = await Project.create({
      name,
      description,
      image,
    });

    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET ALL PROJECTS
exports.getProjects = async (req, res) => {
  try {
    const projects = await Project.findAll();
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
