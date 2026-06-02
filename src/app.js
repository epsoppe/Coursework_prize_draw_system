const {
    loadParticipantsJSON
} = require("./loader/jsonLoader");

const participants =
    loadParticipantsJSON(
        "./data/participants.json"
    );

console.log(participants);
