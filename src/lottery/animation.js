const chalk = require("chalk");

async function spinAnimation(participants, winner) {

    console.log(
    chalk.yellow(
        "\n🎲 Запуск розыгрыша...\n"
    )
);

    let delay = 50;

    for (let i = 0; i < 25; i++) {

        const participant =
            participants[
                i % participants.length
            ];

        process.stdout.write(
            "\r🎡 Кандидат: " +
            participant.name +
            "                             "
        );

        await new Promise(resolve =>
            setTimeout(resolve, delay)
        );

        delay += 15;
    }

    process.stdout.write(
        "\r🎡 Кандидат: " +
        winner.name +
        "                             \n"
    );

    console.log();
}

module.exports = {
    spinAnimation
};