async function spinAnimation(participants) {

    console.log("\n🎲 Запуск розыгрыша...\n");

    let delay = 50;

    for (let i = 0; i < 30; i++) {

        const participant =
            participants[
                i % participants.length
            ];

        process.stdout.write(
            "\r🎡 Кандидат: " +
            participant.name +
            "                              "
        );

        await new Promise(resolve =>
            setTimeout(resolve, delay)
        );

        delay += 15;
    }

    console.log("\n");
}

module.exports = {
    spinAnimation
};