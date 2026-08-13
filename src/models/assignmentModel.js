const fs = require("fs").promises;
const path = require("path");

const filePath = path.join(
    __dirname,
    "../../data/assignments.json"
);

const getAssignments = async () => {
    const data = await fs.readFile(filePath, "utf-8");

    return JSON.parse(data);
};

const getAssignmentById = async (id) => {
    const assignments = await getAssignments();

    return assignments.find(
        assignment => assignment.idAsignacion === Number(id)
    );
};

const createAssignment = async (assignment) => {
    const assignments = await getAssignments();

    assignments.push(assignment);

    await fs.writeFile(
        filePath,
        JSON.stringify(assignments, null, 2)
    );

    return assignment;
};

const updateAssignment = async (id, updatedAssignment) => {
    const assignments = await getAssignments();

    const index = assignments.findIndex(
        assignment => assignment.idAsignacion === Number(id)
    );

    if (index === -1) {
        return null;
    }

    assignments[index] = {
        ...assignments[index],
        ...updatedAssignment,
        idAsignacion: Number(id)
    };

    await fs.writeFile(
        filePath,
        JSON.stringify(assignments, null, 2)
    );

    return assignments[index];
};

const deleteAssignment = async (id) => {
    const assignments = await getAssignments();

    const index = assignments.findIndex(
        assignment => assignment.idAsignacion === Number(id)
    );

    if (index === -1) {
        return null;
    }

    const deletedAssignment = assignments.splice(index, 1)[0];

    await fs.writeFile(
        filePath,
        JSON.stringify(assignments, null, 2)
    );

    return deletedAssignment;
};

module.exports = {
    getAssignments,
    getAssignmentById,
    createAssignment,
    updateAssignment,
    deleteAssignment
};