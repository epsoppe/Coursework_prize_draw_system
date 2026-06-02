
const {
    loadParticipantsCSV
} = require("./loader/csvLoader");

const {
    validateParticipants
} = require("./utils/validator");

const participants =
    loadParticipantsCSV(
        "./data/participants.csv"
    );

try {

    validateParticipants(participants);

    console.log(
        "Данные корректны!"
    );

    console.log(participants);

} catch (error) {

    console.error(
        "Ошибка:",
        error.message
    );
}
