const pilotModel = require("../models/pilotModel");

const getAllPilots = async () => {
    return await pilotModel.getPilots();
};

const getPilot = async (id) => {
    const pilot = await pilotModel.getPilotById(id);

    if (!pilot) {
        throw new Error("El piloto no existe");
    }

    return pilot;
};

const registerPilot = async (pilotData) => {

    if (!pilotData.nombre) {
        throw new Error("El nombre es obligatorio");
    }

    if (!pilotData.licencia) {
        throw new Error("La licencia es obligatoria");
    }

    if (pilotData.horasVuelo === undefined) {
        throw new Error("Las horas de vuelo son obligatorias");
    }

    if (!pilotData.estado) {
        throw new Error("El estado es obligatorio");
    }

    const pilots = await pilotModel.getPilots();

    const newId = pilots.length > 0
        ? Math.max(...pilots.map(pilot => pilot.id)) + 1
        : 1;

    const newPilot = {
        id: newId,
        nombre: pilotData.nombre,
        licencia: pilotData.licencia,
        horasVuelo: pilotData.horasVuelo,
        estado: pilotData.estado
    };

    return await pilotModel.createPilot(newPilot);
};

const updatePilot = async (id, pilotData) => {

    const pilot = await pilotModel.getPilotById(id);

    if (!pilot) {
        throw new Error("El piloto no existe");
    }

    return await pilotModel.updatePilot(id, pilotData);
};

const removePilot = async (id) => {

    const pilot = await pilotModel.getPilotById(id);

    if (!pilot) {
        throw new Error("El piloto no existe");
    }

    return await pilotModel.deletePilot(id);
};

module.exports = {
    getAllPilots,
    getPilot,
    registerPilot,
    updatePilot,
    removePilot
};