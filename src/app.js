
const {
    loadParticipantsCSV
} = require("./loader/csvLoader");

const {
    chooseWinner
} = require("./lottery/roulette");

const {
    spinAnimation
} = require("./lottery/animation");

async function main() {

    const participants =
        loadParticipantsCSV(
            "./data/participants.csv"
        );

    try {

        await spinAnimation(
            participants
        );

        const winner =
            chooseWinner(
                participants
            );

        console.log(
            "🏆 Победитель:"
        );

        console.log(
            winner.name
        );

        console.log(
            "📧 Контакт:",
            winner.contact
        );

    } catch (error) {

        console.error(
            "Ошибка:",
            error.message
        );
    }
}

main();