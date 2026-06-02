const fs = require("fs");

function saveHistory(participants, winner) {

    let history = [];

    try {

        history = JSON.parse(
            fs.readFileSync(
                "./data/history.json",
                "utf8"
            )
        );

    } catch {

        history = [];
    }

    const draw = {
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString(),
        participants,
        winner
    };

    history.push(draw);

    fs.writeFileSync(
        "./data/history.json",
        JSON.stringify(
            history,
            null,
            4
        )
    );
}

function getHistory() {

    try {

        return JSON.parse(
            fs.readFileSync(
                "./data/history.json",
                "utf8"
            )
        );

    } catch {

        return [];
    }
}

module.exports = {
    saveHistory,
    getHistory
};