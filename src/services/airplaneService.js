const airplaneModel = require("../models/airplaneModel");

const getAllAirplanes = async () => {
    return await airplaneModel.getAirplanes();
};

const getAirplane = async (id) => {
    const airplane = await airplaneModel.getAirplaneById(id);

    if (!airplane) {
        throw new Error("El avión no existe");
    }

    return airplane;
};

const registerAirplane = async (airplaneData) => {

    if (!airplaneData.modelo) {
        throw new Error("El modelo es obligatorio");
    }

    if (!airplaneData.matricula) {
        throw new Error("La matrícula es obligatoria");
    }

    if (airplaneData.capacidadMaxima === undefined) {
        throw new Error("La capacidad máxima es obligatoria");
    }

    if (!airplaneData.fabricante) {
        throw new Error("El fabricante es obligatorio");
    }

    const airplanes = await airplaneModel.getAirplanes();

    const newId = airplanes.length > 0
        ? Math.max(...airplanes.map(airplane => airplane.id)) + 1
        : 1;

    const newAirplane = {
        id: newId,
        modelo: airplaneData.modelo,
        matricula: airplaneData.matricula,
        capacidadMaxima: airplaneData.capacidadMaxima,
        fabricante: airplaneData.fabricante
    };

    return await airplaneModel.createAirplane(newAirplane);
};

const updateAirplane = async (id, airplaneData) => {

    const airplane = await airplaneModel.getAirplaneById(id);

    if (!airplane) {
        throw new Error("El avión no existe");
    }

    return await airplaneModel.updateAirplane(id, airplaneData);
};

const removeAirplane = async (id) => {

    const airplane = await airplaneModel.getAirplaneById(id);

    if (!airplane) {
        throw new Error("El avión no existe");
    }

    return await airplaneModel.deleteAirplane(id);
};

module.exports = {
    getAllAirplanes,
    getAirplane,
    registerAirplane,
    updateAirplane,
    removeAirplane
};