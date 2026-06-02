const fs = require("fs");

function resetWinners() {

    fs.writeFileSync(
        "./data/winners.json",
        "[]"
    );

}

module.exports = {
    resetWinners
};