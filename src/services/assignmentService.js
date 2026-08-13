const assignmentModel = require("../models/assignmentModel");
const pilotModel = require("../models/pilotModel");
const airplaneModel = require("../models/airplaneModel");

const getAllAssignments = async () => {
    return await assignmentModel.getAssignments();
};

const getAssignment = async (id) => {
    const assignment = await assignmentModel.getAssignmentById(id);

    if (!assignment) {
        throw new Error("La asignación no existe");
    }

    return assignment;
};

const registerAssignment = async (assignmentData) => {

    if (assignmentData.idPiloto === undefined) {
        throw new Error("El idPiloto es obligatorio");
    }

    if (assignmentData.idAvion === undefined) {
        throw new Error("El idAvion es obligatorio");
    }

    if (!assignmentData.fechaVuelo) {
        throw new Error("La fecha del vuelo es obligatoria");
    }

    if (!assignmentData.rutaAsignada) {
        throw new Error("La ruta asignada es obligatoria");
    }

    // Verificar que el piloto exista
    const pilot = await pilotModel.getPilotById(
        assignmentData.idPiloto
    );

    if (!pilot) {
        throw new Error(
            `El piloto con ID ${assignmentData.idPiloto} no existe`
        );
    }

    // Verificar que el avión exista
    const airplane = await airplaneModel.getAirplaneById(
        assignmentData.idAvion
    );

    if (!airplane) {
        throw new Error(
            `El avión con ID ${assignmentData.idAvion} no existe`
        );
    }

    // Obtener asignaciones actuales para generar ID
    const assignments = await assignmentModel.getAssignments();

    const newId = assignments.length > 0
        ? Math.max(
            ...assignments.map(
                assignment => assignment.idAsignacion
            )
        ) + 1
        : 1;

    const newAssignment = {
        idAsignacion: newId,
        idPiloto: Number(assignmentData.idPiloto),
        idAvion: Number(assignmentData.idAvion),
        fechaVuelo: assignmentData.fechaVuelo,
        rutaAsignada: assignmentData.rutaAsignada
    };

    return await assignmentModel.createAssignment(newAssignment);
};

const updateAssignment = async (id, assignmentData) => {

    const assignment =
        await assignmentModel.getAssignmentById(id);

    if (!assignment) {
        throw new Error("La asignación no existe");
    }

    if (assignmentData.idPiloto !== undefined) {

        const pilot = await pilotModel.getPilotById(
            assignmentData.idPiloto
        );

        if (!pilot) {
            throw new Error(
                `El piloto con ID ${assignmentData.idPiloto} no existe`
            );
        }
    }

    if (assignmentData.idAvion !== undefined) {

        const airplane = await airplaneModel.getAirplaneById(
            assignmentData.idAvion
        );

        if (!airplane) {
            throw new Error(
                `El avión con ID ${assignmentData.idAvion} no existe`
            );
        }
    }

    return await assignmentModel.updateAssignment(
        id,
        assignmentData
    );
};

const removeAssignment = async (id) => {

    const assignment =
        await assignmentModel.getAssignmentById(id);

    if (!assignment) {
        throw new Error("La asignación no existe");
    }

    return await assignmentModel.deleteAssignment(id);
};

module.exports = {
    getAllAssignments,
    getAssignment,
    registerAssignment,
    updateAssignment,
    removeAssignment
};