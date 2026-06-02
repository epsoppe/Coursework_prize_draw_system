function validateParticipants(participants) {

    if (!Array.isArray(participants)) {
        throw new Error(
            "Список участников должен быть массивом"
        );
    }

    for (const participant of participants) {

        if (!participant.id) {
            throw new Error(
                "Участник без ID"
            );
        }

        if (!participant.name) {
            throw new Error(
                "Участник без имени"
            );
        }

        if (!participant.contact) {
            throw new Error(
                "Участник без контакта"
            );
        }
    }

    return true;
}

module.exports = {
    validateParticipants
};