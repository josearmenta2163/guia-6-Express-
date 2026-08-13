const fs = require("fs").promises;
const path = require("path");

const filePath = path.join(
    __dirname,
    "../../data/airplanes.json"
);

const getAirplanes = async () => {
    const data = await fs.readFile(filePath, "utf-8");

    return JSON.parse(data);
};

const getAirplaneById = async (id) => {
    const airplanes = await getAirplanes();

    return airplanes.find(
        airplane => airplane.id === Number(id)
    );
};

const createAirplane = async (airplane) => {
    const airplanes = await getAirplanes();

    airplanes.push(airplane);

    await fs.writeFile(
        filePath,
        JSON.stringify(airplanes, null, 2)
    );

    return airplane;
};

const updateAirplane = async (id, updatedAirplane) => {
    const airplanes = await getAirplanes();

    const index = airplanes.findIndex(
        airplane => airplane.id === Number(id)
    );

    if (index === -1) {
        return null;
    }

    airplanes[index] = {
        ...airplanes[index],
        ...updatedAirplane,
        id: Number(id)
    };

    await fs.writeFile(
        filePath,
        JSON.stringify(airplanes, null, 2)
    );

    return airplanes[index];
};

const deleteAirplane = async (id) => {
    const airplanes = await getAirplanes();

    const index = airplanes.findIndex(
        airplane => airplane.id === Number(id)
    );

    if (index === -1) {
        return null;
    }

    const deletedAirplane = airplanes.splice(index, 1)[0];

    await fs.writeFile(
        filePath,
        JSON.stringify(airplanes, null, 2)
    );

    return deletedAirplane;
};

module.exports = {
    getAirplanes,
    getAirplaneById,
    createAirplane,
    updateAirplane,
    deleteAirplane
};