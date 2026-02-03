const adviceId = document.getElementById("advice-id");
const adviceText = document.getElementById("advice-text");
const diceBtn = document.getElementById("dice-btn");

async function getAdvice() {
  try {
    const response = await fetch("https://api.adviceslip.com/advice", {
      cache: "no-cache"
    });
    const data = await response.json();

    adviceId.textContent = data.slip.id;
    adviceText.textContent = `"${data.slip.advice}"`;
  } catch (error) {
    adviceText.textContent = "Failed to load advice.";
  }
}

// Carrega um conselho ao abrir a página
getAdvice();

// Gera novo conselho ao clicar
diceBtn.addEventListener("click", getAdvice);
