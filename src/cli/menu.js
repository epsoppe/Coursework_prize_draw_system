const readline = require("readline");

function showMenu() {

    console.log("\n========== МЕНЮ ==========");
    console.log("1. Запустить розыгрыш");
    console.log("2. Посмотреть историю");
    console.log("3. Добавить участника");
    console.log("4. Очистить историю");
    console.log("5. Сбросить победителей");
    console.log("6. Выход");
    console.log("==========================\n");

}

function askQuestion(question) {

    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    return new Promise(resolve => {

        rl.question(question, answer => {

            rl.close();

            resolve(answer);

        });

    });

}

module.exports = {
    showMenu,
    askQuestion
};