// Added validation improvements
const bill = document.getElementById('bill');
const customTip = document.getElementById('customTip');
const people = document.getElementById('people');
const tipButtons = document.querySelectorAll('.tip-btn');

let selectedTip = 10;

function update() {
  const billValue = parseFloat(bill.value);
  const peopleValue = parseInt(people.value);

  document.getElementById('billError').textContent = '';
  document.getElementById('tipError').textContent = '';
  document.getElementById('peopleError').textContent = '';

  let valid = true;

  if (bill.value && (!billValue || billValue <= 0)) {
    document.getElementById('billError').textContent = 'Bill must be greater than 0';
    valid = false;
  }

  const tipPercent = customTip.value !== '' ? parseFloat(customTip.value) : selectedTip;

  if (tipPercent < 0 || tipPercent > 100) {
    document.getElementById('tipError').textContent = 'Tip must be between 0 and 100';
    valid = false;
  }

  if (people.value && (!Number.isInteger(peopleValue) || peopleValue < 1)) {
    document.getElementById('peopleError').textContent = 'People must be at least 1';
    valid = false;
  }

  if (!valid) {
    return;
  }

  const tipAmount = (billValue > 0) ? billValue * tipPercent / 100 : 0;
  const grandTotal = (billValue > 0) ? billValue + tipAmount : 0;
  const perPerson = (grandTotal > 0 && peopleValue >= 1) ? grandTotal / peopleValue : 0;

  document.getElementById('tipAmount').textContent = `Rs ${tipAmount.toFixed(2)}`;
  document.getElementById('grandTotal').textContent = `Rs ${grandTotal.toFixed(2)}`;
  document.getElementById('perPerson').textContent = `Rs ${perPerson.toFixed(2)}`;
}

tipButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    tipButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedTip = Number(btn.dataset.tip);
    customTip.value = '';
    update();
  });
});

[bill, customTip, people].forEach(el => el.addEventListener('input', update));

document.getElementById('resetBtn').addEventListener('click', () => {
  bill.value = '';
  customTip.value = '';
  people.value = '';
  selectedTip = 10;
  tipButtons.forEach(b => b.classList.remove('active'));
  tipButtons[0].classList.add('active');
  document.querySelectorAll('.error').forEach(e => e.textContent = '');
  document.getElementById('tipAmount').textContent = 'Rs 0.00';
  document.getElementById('grandTotal').textContent = 'Rs 0.00';
  document.getElementById('perPerson').textContent = 'Rs 0.00';
});
