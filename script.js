const diceFaces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];
const historyEl = document.getElementById("history");
const tempelete = document.getElementById("box-template")

let rollCount = 0;

function rollDice() {
  const dice = document.getElementById("dice");

  dice.classList.add("rotate-[360deg]");

  setTimeout(() => {
    let random = Math.floor(Math.random() * 6);
    dice.innerText = diceFaces[random];
    dice.classList.remove("rotate-[360deg]");

    rollCount++;

    const clone = tempelete.content.cloneNode(true);
   
    clone.querySelector(".roll-text").innerText = "Roll" + rollCount + ":";
    clone.querySelector(".dice-icon").innerText = diceFaces[random];

    historyEl.appendChild(clone)
    
  }, 500);   
}


