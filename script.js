function click1(event) {
  "use strict";
  event.preventDefault();

  let f1 = document.getElementsByName("field1");
  let s1 = document.getElementsByName("select1");
  let r = document.getElementById("result");
  let err = document.getElementById("error");

  let str = f1[0].value;
  let m = str.match(/^\d+$/);

  if (m === null) {
    err.innerHTML = "Ошибка: введите только цифры";
    r.innerHTML = "";
    return;
  }

  let count = parseInt(str, 10);
  if (count <= 0) {
    err.innerHTML = "Ошибка: количество должно быть больше нуля";
    r.innerHTML = "";
    return;
  }

  let price = parseInt(s1[0].value, 10);
  let total = price * count;
  let name = s1[0].options[s1[0].selectedIndex].text;

  err.innerHTML = "";
  r.innerHTML =
    "Товар: " + name + "<br>" +
    "Цена: " + price + " руб.<br>" +
    "Количество: " + count + "<br>" +
    "<b>Стоимость заказа: " + total + " руб.</b>";

  console.log("total = " + total);
}

document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  let b = document.getElementById("button1");
  b.addEventListener("click", click1);
});
