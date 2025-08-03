const inputPassword = document.querySelector('#password');
const passwordLengthEl = document.querySelector('#password-length');
const passwordLengthText = document.querySelector('#password-length-text');
const uppercaseEl = document.querySelector('#uppercase');
const numbersEl = document.querySelector('#numbers');
const symbolsEl = document.querySelector('#symbols');
const indicatorBar = document.querySelector('#security-indicator-bar');

function generatePassword() {
  const length = +passwordLengthEl.value;
  let charset = 'abcdefghijklmnopqrstuvwxyz';
  if (uppercaseEl.checked) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  if (numbersEl.checked) charset += '0123456789';
  if (symbolsEl.checked) charset += '!@#$%^&*()_+{}[]<>?/';

  let password = '';
  for (let i = 0; i < length; i++) {
    const index = Math.floor(Math.random() * charset.length);
    password += charset[index];
  }

  inputPassword.value = password;
  updateSecurityBar(length);
}

function updateSecurityBar(length) {
  let strength = 0;
  if (length >= 12) strength++;
  if (uppercaseEl.checked) strength++;
  if (numbersEl.checked) strength++;
  if (symbolsEl.checked) strength++;

  let width = Math.min((strength / 4) * 100, 100);
  indicatorBar.style.width = width + '%';

  if (strength <= 1) {
    indicatorBar.style.backgroundColor = '#eb5757'; // fraca
  } else if (strength === 2 || strength === 3) {
    indicatorBar.style.backgroundColor = '#f2c94c'; // média
  } else {
    indicatorBar.style.backgroundColor = '#27ae60'; // forte
  }
}

function copyPassword() {
  navigator.clipboard.writeText(inputPassword.value).then(() => {
    alert('Senha copiada!');
  });
}

passwordLengthEl.addEventListener('input', () => {
  passwordLengthText.textContent = passwordLengthEl.value;
  generatePassword();
});

document.querySelector('#renew').addEventListener('click', generatePassword);
document.querySelector('#copy-1').addEventListener('click', copyPassword);
document.querySelector('#copy-2').addEventListener('click', copyPassword);
uppercaseEl.addEventListener('change', generatePassword);
numbersEl.addEventListener('change', generatePassword);
symbolsEl.addEventListener('change', generatePassword);

generatePassword(); // senha inicial
