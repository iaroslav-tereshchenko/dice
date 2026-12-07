const gameInfo = document.querySelector("[data-game-info");
const throwDiceButton = document.querySelector("[data-throw-dice-button");
const diceContainer = document.querySelector("[data-dice-container");

const generateRandomNumber = () => Math.ceil(Math.random() * 6);

throwDiceButton.addEventListener("click", () => {
    const firstPlayer = generateRandomNumber();
    const secondPlayer = generateRandomNumber();

    diceContainer.innerHTML="";

    diceContainer.insertAdjacentHTML("afterbegin", `
        <svg class="dice dice-red">
            <use href="sprites.svg#dice-${firstPlayer}-icon"/>
        </svg>
        <svg class="dice dice-blue">
            <use href="sprites.svg#dice-${secondPlayer}-icon"/>
        </svg>`
    )

    if (firstPlayer === secondPlayer) {
        gameInfo.textContent = "Ничья";
    } else if (firstPlayer > secondPlayer) {
        gameInfo.textContent = "Победил первый игрок";
         gameInfo.style.color = "#ff0000e6";
    } else {
        gameInfo.textContent = "Победил второй игрок";
        gameInfo.style.color = "#0000ffcc";
    }
})