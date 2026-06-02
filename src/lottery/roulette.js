const fs = require("fs");

function chooseWinner(participants) {

    if (participants.length === 0) {
        throw new Error(
            "Список участников пуст"
        );
    }

    let winners = [];

    try {

        winners = JSON.parse(
            fs.readFileSync(
                "./data/winners.json",
                "utf8"
            )
        );

    } catch {

        winners = [];
    }

    const availableParticipants =
        participants.filter(
            participant =>
                !winners.includes(
                    participant.id
                )
        );

    if (
        availableParticipants.length === 0
    ) {
        throw new Error(
            "Все участники уже выигрывали"
        );
    }

    const randomIndex =
        Math.floor(
            Math.random() *
            availableParticipants.length
        );

    const winner =
        availableParticipants[
            randomIndex
        ];

    winners.push(winner.id);

    fs.writeFileSync(
        "./data/winners.json",
        JSON.stringify(
            winners,
            null,
            4
        )
    );

    return winner;
}

module.exports = {
    chooseWinner
};