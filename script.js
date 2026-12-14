'use strict';

function calculate() {
  var quantityInput = document.getElementById('quantity');
  var productSelect = document.getElementById('product');
  var errorEl = document.getElementById('error');
  var resultEl = document.getElementById('result');
  var raw = quantityInput.value.trim();
  var pattern = /^\d+$/;
  var quantity;
  var price;
  var total;

  errorEl.textContent = '';
  resultEl.textContent = '';

  if (!pattern.test(raw)) {
    errorEl.textContent = 'Ошибка: введите целое положительное число.';
    return;
  }

  quantity = parseInt(raw, 10);

  if (quantity <= 0) {
    errorEl.textContent = 'Ошибка: количество должно быть больше нуля.';
    return;
  }

  price = parseInt(productSelect.value, 10);
  total = price * quantity;

  resultEl.textContent = 'Стоимость заказа: ' + total + ' ₽';
}

document.addEventListener('DOMContentLoaded', function () {
  var button = document.getElementById('calc-button');
  button.addEventListener('click', calculate);
});
