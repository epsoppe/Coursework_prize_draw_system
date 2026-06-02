const fs = require("fs");

function loadParticipantsCSV(filePath) {
    try {
        const data = fs.readFileSync(filePath, "utf8");

        const rows = data.trim().split("\n");

        rows.shift();

        const participants = rows.map(row => {
            const [id, name, contact] = row.split(",");

            return {
                id: Number(id),
                name: name.trim(),
                contact: contact.trim()
            };
        });

        return participants;

    } catch (error) {

        console.error(
            "Ошибка загрузки CSV:",
            error.message
        );

        return [];
    }
}

module.exports = {
    loadParticipantsCSV
};