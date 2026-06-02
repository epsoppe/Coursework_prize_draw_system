const chalk = require("chalk");

const {
    clearHistory
} = require("./history/clearHistory");

const {
    resetWinners
} = require("./history/resetWinners");

const {
    addParticipant
} = require("./cli/addParticipant");

const {
    loadParticipantsJSON
} = require("./loader/jsonLoader");

const {
    chooseWinner
} = require("./lottery/roulette");

const {
    spinAnimation
} = require("./lottery/animation");

const {
    saveHistory,
    getHistory
} = require("./history/logger");

const {
    showMenu,
    askQuestion
} = require("./cli/menu");

async function runLottery() {

    const participants =
    loadParticipantsJSON(
        "./data/participants.json"
    );

    const winner =
        chooseWinner(
            participants
        );

    await spinAnimation(
        participants,
        winner
    );

    saveHistory(
        participants,
        winner
    );

    console.log(
    chalk.green("🏆 Победитель:")
);

    console.log(
        winner.name
    );

    console.log(
        "📧 Контакт:",
        winner.contact
    );

    await askQuestion(
    "\nНажмите Enter для возврата в меню..."
    );
}

async function showHistory() {

    const history =
        getHistory();

    if (history.length === 0) {

        console.log(
            "\nИстория пуста."
        );

        return;
    }

    console.log(
        "\nИстория розыгрышей:\n"
    );

    history.forEach(
        (draw, index) => {

            console.log(
                `${index + 1}. ${draw.date} ${draw.time}`
            );

            console.log(
                `Победитель: ${draw.winner.name}`
            );

            console.log("-------------------");
        }
    );

    await askQuestion(
    "\nНажмите Enter для возврата в меню..."
    );
}

async function addParticipantMenu() {

    const name =
        await askQuestion(
            "Введите имя участника: "
        );

    const contact =
        await askQuestion(
            "Введите контакт: "
        );

    addParticipant(
        name,
        contact
    );

    console.log(
        "\nУчастник успешно добавлен!"
    );

    await askQuestion(
        "\nНажмите Enter для возврата в меню..."
    );
}

async function main() {

    while (true) {

        showMenu();

        const choice =
            await askQuestion(
                "Выберите пункт: "
            );

        try {

            switch (choice) {

    case "1":
        await runLottery();
        break;

    case "2":
        await showHistory();
        break;

    case "3":
        await addParticipantMenu();
        break;

    case "4":

        clearHistory();

        console.log(
            "\nИстория очищена!"
        );

        await askQuestion(
            "\nНажмите Enter для возврата в меню..."
        );

        break;

    case "5":

        resetWinners();

        console.log(
            "\nСписок победителей очищен!"
        );

        await askQuestion(
            "\nНажмите Enter для возврата в меню..."
        );

        break;

    case "6":

        console.log(
            "\nДо свидания!"
        );

        process.exit(0);

    default:

        console.log(
            "\nНеверная команда!"
        );
}

        } catch (error) {

            console.error(
                chalk.red(
                `Ошибка: ${error.message}`
                 )
            );
        }
    }
}
async function addParticipantMenu() {

    const name =
        await askQuestion(
            "Введите имя участника: "
        );

    const contact =
        await askQuestion(
            "Введите контакт: "
        );

    addParticipant(
        name,
        contact
    );

    console.log(
        "\nУчастник успешно добавлен!"
    );

    await askQuestion(
        "\nНажмите Enter для возврата в меню..."
    );
}
main();