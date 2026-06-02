const fs = require("fs");

function clearHistory() {

    fs.writeFileSync(
        "./data/history.json",
        "[]"
    );

}

module.exports = {
    clearHistory
};