function calculateVoltage() {
  const I = parseFloat(document.getElementById("current").value);
  const R = parseFloat(document.getElementById("resistance").value);
  if (!isNaN(I) &&!isNaN(R)) {
    const V = I * R;
    document.getElementById("voltageResult").innerText =
      `${translations.voltageResult[currentLang]} ${V.toFixed(2)} V`;
} else {
    document.getElementById("voltageResult").innerText =
      translations.invalidInput[currentLang];
}
}

function calculateCurrent() {
  const V = parseFloat(document.getElementById("voltage").value);
  const R = parseFloat(document.getElementById("resistance2").value);
  if (!isNaN(V) &&!isNaN(R) && R!== 0) {
    const I = V / R;
    document.getElementById("currentResult").innerText =
      `${translations.currentResult[currentLang]} ${I.toFixed(2)} A`;
} else {
    document.getElementById("currentResult").innerText =
      translations.invalidInput[currentLang];
}
}

function calculateResistance() {
  const V = parseFloat(document.getElementById("voltageR").value);
  const I = parseFloat(document.getElementById("currentR").value);
  if (!isNaN(V) &&!isNaN(I) && I!== 0) {
    const R = V / I;
    document.getElementById("resistanceResult").innerText =
      `${translations.resistanceResult[currentLang]} ${R.toFixed(2)} Ω`;
} else {
    document.getElementById("resistanceResult").innerText =
      translations.invalidInput[currentLang];
}
}

function toggleDarkMode() {
  document.getElementById("body").classList.toggle("dark-mode");
}
