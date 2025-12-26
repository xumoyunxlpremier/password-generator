//elementlarni get qilish
const charSlider = document.getElementById("charSlider");
const charValue = document.getElementById("charValue");
const uppercase = document.getElementById("uppercase");
const lowercase = document.getElementById("lowercase");
const numbers = document.getElementById("numbers");
const symbols = document.getElementById("symbols");
const generateBtn = document.getElementById("generateBtn");
const passwordText = document.getElementById("passwordText");
const copyBtn = document.getElementById("copyBtn");
const copyNotification = document.getElementById("copyNotification");
const strengthText = document.getElementById("strengthText");
const bar1 = document.getElementById("bar1");
const bar2 = document.getElementById("bar2");
const bar3 = document.getElementById("bar3");
const bar4 = document.getElementById("bar4");
const welcomeScreen = document.getElementById("welcomeScreen");
const startBtn = document.getElementById("startBtn");
//klaviatura
const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
const numberChars = "0123456789";
const symbolChars = "!@#$%^&*()_+-=[]{}|;:,.<>?";

const guideBtn = document.getElementById("guideBtn");
const guideModal = document.getElementById("guideModal");
const guideClose = document.getElementById("guideClose");

startBtn.onclick = function () {
  welcomeScreen.classList.add("hide");
};

guideBtn.onclick = function () {
  guideModal.classList.add("show");
};

guideClose.onclick = function () {
  guideModal.classList.remove("show");
};

guideModal.onclick = function (e) {
  if (e.target === guideModal) {
    guideModal.classList.remove("show");
  }
};

charSlider.oninput = function () {
  charValue.textContent = charSlider.value;
  updateStrength();
};

uppercase.onchange = updateStrength;
lowercase.onchange = updateStrength;
numbers.onchange = updateStrength;
symbols.onchange = updateStrength;

function updateStrength() {
  let count = 0;
  if (uppercase.checked) count++;
  if (lowercase.checked) count++;
  if (numbers.checked) count++;
  if (symbols.checked) count++;

  bar1.className = "strength-bar";
  bar2.className = "strength-bar";
  bar3.className = "strength-bar";
  bar4.className = "strength-bar";

  if (count === 0) {
    strengthText.textContent = "TOO WEAK!";
    bar1.classList.add("filled", "too-weak");
  } else if (count === 1) {
    strengthText.textContent = "TOO WEAK!";
    bar1.classList.add("filled", "too-weak");
  } else if (count === 2) {
    strengthText.textContent = "WEAK";
    bar1.classList.add("filled", "weak");
    bar2.classList.add("filled", "weak");
  } else if (count === 3) {
    strengthText.textContent = "MEDIUM";
    bar1.classList.add("filled", "medium");
    bar2.classList.add("filled", "medium");
    bar3.classList.add("filled", "medium");
  } else if (count === 4) {
    strengthText.textContent = "STRONG";
    bar1.classList.add("filled", "strong");
    bar2.classList.add("filled", "strong");
    bar3.classList.add("filled", "strong");
    bar4.classList.add("filled", "strong");
  }
}

generateBtn.onclick = function () {
  const length = charSlider.value;

  if (length == 0) {
    alert("Parol uzunligini tanlang BRODAR!");
    return;
  }

  let chars = "";

  if (uppercase.checked) chars += uppercaseChars;
  if (lowercase.checked) chars += lowercaseChars;
  if (numbers.checked) chars += numberChars;
  if (symbols.checked) chars += symbolChars;

  if (chars === "") {
    alert("Kamida bitta checkbox tanlang!");
    return;
  }

  let password = "";
  for (let i = 0; i < length; i++) {
    const randomNumber = Math.floor(Math.random() * chars.length);
    password += chars[randomNumber];
  }

  passwordText.textContent = password;
  passwordText.classList.remove("placeholder");
};

copyBtn.onclick = function () {
  const text = passwordText.textContent;
  if (text && !passwordText.classList.contains("placeholder")) {
    navigator.clipboard.writeText(text);
    copyNotification.classList.add("show");
    setTimeout(function () {
      copyNotification.classList.remove("show");
    }, 2000);
  }
};

updateStrength();
