const minInput = document.getElementById("min");
const maxInput = document.getElementById("max");
const generateBtn = document.getElementById("generate-btn");
const resultDisplay = document.getElementById("result");

generateBtn.addEventListener("click", () => {
  const min = parseInt(minInput.value, 10);
  const max = parseInt(maxInput.value, 10);

  if (isNaN(min) || isNaN(max) || min > max) {
    resultDisplay.textContent = "Invalid range";
    resultDisplay.style.fontSize = "1.2rem";
    return;
  }

  const randomNumber = Math.floor(Math.random() * (max - min + 1)) + min;
  resultDisplay.style.fontSize = "2.5rem";
  resultDisplay.textContent = randomNumber;
});
