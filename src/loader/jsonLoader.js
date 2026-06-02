const fs = require("fs");

function loadParticipantsJSON(filePath) {
    try {
        const data = fs.readFileSync(filePath, "utf8");

        const participants = JSON.parse(data);

        if (!Array.isArray(participants)) {
            throw new Error(
                "Данные должны быть массивом"
            );
        }

        return participants;

    } catch (error) {

        console.error(
            "Ошибка загрузки JSON:",
            error.message
        );

        return [];
    }
}

module.exports = {
    loadParticipantsJSON
};
