let currentLang = "en";

const translations = {
  title: {
    ar: "حاسبة الكهرباء",
    en: "Electric Calculator",
    tr: "Elektrik Hesaplayıcı"
},
  voltageTitle: {
    ar: "احسب الفولت",
    en: "Calculate Voltage",
    tr: "Voltaj Hesapla"
},
  voltageResult: {
    ar: "الفولت الناتج:",
    en: "Voltage:",
    tr: "Voltaj:"
},
  currentTitle: {
    ar: "احسب الأمبير",
    en: "Calculate Current",
    tr: "Amper Hesapla"
},
  currentResult: {
    ar: "الأمبير الناتج:",
    en: "Current:",
    tr: "Amper:"
},
  resistanceTitle: {
    ar: "احسب المقاومة",
    en: "Calculate Resistance",
    tr: "Direnci Hesapla"
},
  resistanceResult: {
    ar: "المقاومة الناتجة:",
    en: "Resistance:",
    tr: "Direnç:"
},
  colorTitle: {
    ar: "حاسبة ألوان المقاومات",
    en: "Resistor Color Calculator",
    tr: "Renk Kodlu Direnç Hesaplayıcı"
},
  colorResult: {
    ar: "قيمة المقاومة:",
    en: "Resistance Value:",
    tr: "Direnç Değeri:"
},
  invalidInput: {
    ar: "المدخلات غير صالحة",
    en: "Invalid input",
    tr: "Geçersiz giriş"
}
};

function changeLanguage() {
  currentLang = document.getElementById("language").value;

  document.getElementById("title").innerText = translations.title[currentLang];
  document.getElementById("voltageTitle").innerText = translations.voltageTitle[currentLang];
  document.getElementById("currentTitle").innerText = translations.currentTitle[currentLang];
  document.getElementById("resistanceTitle").innerText = translations.resistanceTitle[currentLang];
  document.getElementById("colorTitle").innerText = translations.colorTitle[currentLang];
}