const fs = require("fs");

function addParticipant(name, contact) {

    const participants = JSON.parse(
        fs.readFileSync(
            "./data/participants.json",
            "utf8"
        )
    );

    const newParticipant = {
        id: participants.length + 1,
        name,
        contact
    };

    participants.push(
        newParticipant
    );

    fs.writeFileSync(
        "./data/participants.json",
        JSON.stringify(
            participants,
            null,
            4
        )
    );
}

module.exports = {
    addParticipant
};