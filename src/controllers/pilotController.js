const pilotService = require("../services/pilotService");

const getPilots = async (req, res) => {
    try {
        const pilots = await pilotService.getAllPilots();

        return res.status(200).json(pilots);
    } catch (error) {
        return res.status(500).json({
            error: error.message
        });
    }
};

const getPilot = async (req, res) => {
    try {
        const pilot = await pilotService.getPilot(req.params.id);

        return res.status(200).json(pilot);
    } catch (error) {
        return res.status(404).json({
            error: error.message
        });
    }
};

const createPilot = async (req, res) => {
    try {
        const newPilot =
            await pilotService.registerPilot(req.body);

        return res.status(201).json(newPilot);
    } catch (error) {
        return res.status(400).json({
            error: error.message
        });
    }
};

const updatePilot = async (req, res) => {
    try {
        const updatedPilot =
            await pilotService.updatePilot(
                req.params.id,
                req.body
            );

        return res.status(200).json(updatedPilot);
    } catch (error) {
        return res.status(400).json({
            error: error.message
        });
    }
};

const deletePilot = async (req, res) => {
    try {
        const deletedPilot =
            await pilotService.removePilot(req.params.id);

        return res.status(200).json(deletedPilot);
    } catch (error) {
        return res.status(404).json({
            error: error.message
        });
    }
};

module.exports = {
    getPilots,
    getPilot,
    createPilot,
    updatePilot,
    deletePilot
};