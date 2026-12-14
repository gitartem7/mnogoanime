function click1() {
  "use strict";

  var f1 = document.getElementsByName("field1");
  var s1 = document.getElementsByName("select1");
  var r = document.getElementById("result");
  var err = document.getElementById("error");

  var str = f1[0].value;
  var m = str.match(/^\d+$/);

  if (m === null) {
    err.textContent = "Ошибка: введите только цифры";
    r.textContent = "";
    return;
  }

  var count = parseInt(str, 10);

  if (count <= 0) {
    err.textContent = "Ошибка: количество должно быть больше нуля";
    r.textContent = "";
    return;
  }

  var price = parseInt(s1[0].value, 10);
  var total = price * count;

  err.textContent = "";
  r.textContent = "Стоимость заказа: " + total + " ₽";
}

document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var b = document.getElementById("button1");
  b.addEventListener("click", click1);
});
