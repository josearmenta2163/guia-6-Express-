const fs = require("fs").promises;
const path = require("path");

const filePath = path.join(
    __dirname,
    "../../data/pilots.json"
);

const getPilots = async () => {
    const data = await fs.readFile(filePath, "utf-8");

    return JSON.parse(data);
};

const getPilotById = async (id) => {
    const pilots = await getPilots();

    return pilots.find(
        pilot => pilot.id === Number(id)
    );
};

const createPilot = async (pilot) => {
    const pilots = await getPilots();

    pilots.push(pilot);

    await fs.writeFile(
        filePath,
        JSON.stringify(pilots, null, 2)
    );

    return pilot;
};

const updatePilot = async (id, updatedPilot) => {
    const pilots = await getPilots();

    const index = pilots.findIndex(
        pilot => pilot.id === Number(id)
    );

    if (index === -1) {
        return null;
    }

    pilots[index] = {
        ...pilots[index],
        ...updatedPilot,
        id: Number(id)
    };

    await fs.writeFile(
        filePath,
        JSON.stringify(pilots, null, 2)
    );

    return pilots[index];
};

const deletePilot = async (id) => {
    const pilots = await getPilots();

    const index = pilots.findIndex(
        pilot => pilot.id === Number(id)
    );

    if (index === -1) {
        return null;
    }

    const deletedPilot = pilots.splice(index, 1)[0];

    await fs.writeFile(
        filePath,
        JSON.stringify(pilots, null, 2)
    );

    return deletedPilot;
};

module.exports = {
    getPilots,
    getPilotById,
    createPilot,
    updatePilot,
    deletePilot
};