const airplaneService = require("../services/airplaneService");

const getAirplanes = async (req, res) => {
    try {
        const airplanes = await airplaneService.getAllAirplanes();

        return res.status(200).json(airplanes);
    } catch (error) {
        return res.status(500).json({
            error: error.message
        });
    }
};

const getAirplane = async (req, res) => {
    try {
        const airplane = await airplaneService.getAirplane(
            req.params.id
        );

        return res.status(200).json(airplane);
    } catch (error) {
        return res.status(404).json({
            error: error.message
        });
    }
};

const createAirplane = async (req, res) => {
    try {
        const newAirplane =
            await airplaneService.registerAirplane(req.body);

        return res.status(201).json(newAirplane);
    } catch (error) {
        return res.status(400).json({
            error: error.message
        });
    }
};

const updateAirplane = async (req, res) => {
    try {
        const updatedAirplane =
            await airplaneService.updateAirplane(
                req.params.id,
                req.body
            );

        return res.status(200).json(updatedAirplane);
    } catch (error) {
        return res.status(400).json({
            error: error.message
        });
    }
};

const deleteAirplane = async (req, res) => {
    try {
        const deletedAirplane =
            await airplaneService.removeAirplane(req.params.id);

        return res.status(200).json(deletedAirplane);
    } catch (error) {
        return res.status(404).json({
            error: error.message
        });
    }
};

module.exports = {
    getAirplanes,
    getAirplane,
    createAirplane,
    updateAirplane,
    deleteAirplane
};