const colorCodes = {
  black:  { value: 0, multiplier: 1, tolerance: null},
  brown:  { value: 1, multiplier: 10, tolerance: 1},
  red:    { value: 2, multiplier: 100, tolerance: 2},
  orange: { value: 3, multiplier: 1000, tolerance: null},
  yellow: { value: 4, multiplier: 10000, tolerance: null},
  green:  { value: 5, multiplier: 100000, tolerance: 0.5},
  blue:   { value: 6, multiplier: 1000000, tolerance: 0.25},
  violet: { value: 7, multiplier: 10000000, tolerance: 0.1},
  gray:   { value: 8, multiplier: null, tolerance: 0.05},
  white:  { value: 9, multiplier: null, tolerance: null},
  gold:   { value: null, multiplier: 0.1, tolerance: 5},
  silver: { value: null, multiplier: 0.01, tolerance: 10}
};

function populateColorBands() {
  const colors = Object.keys(colorCodes);
  ["band1", "band2", "band3", "band4"].forEach(id => {
    const select = document.getElementById(id);
    select.innerHTML = ""; // تنظيف القائمة قبل إعادة تعبئتها
    colors.forEach(color => {
      const option = document.createElement("option");
      option.value = color;
      option.text = color;
      select.appendChild(option);
});
});
}

function calculateColorResistance() {
  const b1 = colorCodes[document.getElementById("band1").value].value;
  const b2 = colorCodes[document.getElementById("band2").value].value;
  const multiplier = colorCodes[document.getElementById("band3").value].multiplier;
  const tolerance = colorCodes[document.getElementById("band4").value].tolerance;

  if (b1!== null && b2!== null && multiplier!== null) {
    const resistance = ((b1 * 10) + b2) * multiplier;
    const result = `${resistance} Ω ±${tolerance}%`;
    document.getElementById("colorResult").innerText =
      `${translations.colorResult[currentLang]} ${result}`;
} else {
    document.getElementById("colorResult").innerText =
      translations.invalidInput[currentLang];
}
}

document.addEventListener("DOMContentLoaded", populateColorBands);

