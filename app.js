const faces = {
  1: "+-----+\n|     |\n|  o  |\n|     |\n+-----+",
  2: "+-----+\n|o    |\n|     |\n|    o|\n+-----+",
  3: "+-----+\n|o    |\n|  o  |\n|    o|\n+-----+",
  4: "+-----+\n|o   o|\n|     |\n|o   o|\n+-----+",
  5: "+-----+\n|o   o|\n|  o  |\n|o   o|\n+-----+",
  6: "+-----+\n|o   o|\n|o   o|\n|o   o|\n+-----+",
};

const dice = [1, 2, 3].map((number) => ({
  card: document.querySelector(`#die-${number}`).closest(".die-card"),
  face: document.querySelector(`#die-${number}`),
}));
const button = document.querySelector("#roll-button");
const buttonLabel = document.querySelector("#button-label");
const resultLabel = document.querySelector("#result-label");
const resultValue = document.querySelector("#result-value");
const hint = document.querySelector("#hint");
const animationDuration = 650;

function rollDie() {
  const value = Math.floor(Math.random() * 6) + 1;

  if (!Number.isInteger(value) || value < 1 || value > 6) {
    throw new Error("Unexpected die outcome");
  }

  return value;
}

function roll() {
  if (button.disabled) {
    return;
  }

  let result;

  try {
    result = dice.map(rollDie);
  } catch (error) {
    console.error("Failed to roll dice:", error);
    hint.textContent = "Une erreur est survenue lors du lancer.";
    return;
  }

  if (!result.every((value) => Number.isInteger(value) && value >= 1 && value <= 6)) {
    console.error("Invalid dice result detected");
    hint.textContent = "Résultat invalide détecté.";
    return;
  }

  button.disabled = true;
  buttonLabel.textContent = "Les dés roulent…";
  resultLabel.textContent = "Votre total";
  hint.textContent = "Le hasard est en train de décider.";
  dice.forEach(({ card }) => card.classList.add("is-rolling"));

  window.setTimeout(() => {
    dice.forEach(({ card, face }, index) => {
      card.classList.remove("is-rolling");
      face.textContent = faces[result[index]];
      card.setAttribute("aria-label", `Dé ${index + 1} : ${result[index]}`);
    });

    resultValue.textContent = String(result.reduce((total, value) => total + value, 0));
    resultLabel.textContent = "Total du lancer";
    hint.textContent = `Résultat : ${result.join(" · ")}. À vous de relancer !`;
    button.disabled = false;
    buttonLabel.textContent = "Relancer les dés";
    button.focus();
  }, animationDuration);
}

button.addEventListener("click", roll);
