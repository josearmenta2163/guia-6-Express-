const assignmentService = require("../services/assignmentService");

const getAssignments = async (req, res) => {
    try {
        const assignments =
            await assignmentService.getAllAssignments();

        return res.status(200).json(assignments);
    } catch (error) {
        return res.status(500).json({
            error: error.message
        });
    }
};

const getAssignment = async (req, res) => {
    try {
        const assignment =
            await assignmentService.getAssignment(
                req.params.id
            );

        return res.status(200).json(assignment);
    } catch (error) {
        return res.status(404).json({
            error: error.message
        });
    }
};

const createAssignment = async (req, res) => {
    try {
        const newAssignment =
            await assignmentService.registerAssignment(
                req.body
            );

        return res.status(201).json(newAssignment);
    } catch (error) {
        return res.status(400).json({
            error: error.message
        });
    }
};

const updateAssignment = async (req, res) => {
    try {
        const updatedAssignment =
            await assignmentService.updateAssignment(
                req.params.id,
                req.body
            );

        return res.status(200).json(updatedAssignment);
    } catch (error) {
        return res.status(400).json({
            error: error.message
        });
    }
};

const deleteAssignment = async (req, res) => {
    try {
        const deletedAssignment =
            await assignmentService.removeAssignment(
                req.params.id
            );

        return res.status(200).json(deletedAssignment);
    } catch (error) {
        return res.status(404).json({
            error: error.message
        });
    }
};

module.exports = {
    getAssignments,
    getAssignment,
    createAssignment,
    updateAssignment,
    deleteAssignment
};