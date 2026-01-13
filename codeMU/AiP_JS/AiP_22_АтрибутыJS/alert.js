let elem1 = document.querySelector('#elem1');
let value1 = elem1.getAttribute('value');
console.log(value1);
console.log("следующее задание");

let elem2 = document.querySelector('#elem2');
let class2 = elem2.getAttribute('class');
console.log(class2);
console.log("следующее задание");

let elem3 = document.querySelector('#elem3');
elem3.setAttribute('value', 'text');
console.log("следующее задание");

let elem4 = document.querySelector('#elem4');
elem4.setAttribute('class', 'valid');
console.log("следующее задание");

let elem5 = document.querySelector('#elem5');
elem5.removeAttribute('value');
console.log("следующее задание");

let elem6 = document.querySelector('#elem6');
let hasValue = elem6.hasAttribute('value');
console.log(hasValue);
console.log("следующее задание");

let elem7 = document.querySelector('#elem7');
elem7.addEventListener('click', function() {
    let text = this.dataset.text;
    this.textContent += text;
});
console.log("следующее задание");

let task8 = document.querySelectorAll('.task8');
for (let div of task8) {
    div.addEventListener('click', function() {
        let num = this.dataset.num;
        this.textContent += num;
    });
}
console.log("следующее задание");

let button1 = document.querySelector('#button1');
let button2 = document.querySelector('#button2');
button1.addEventListener('click', function() {
    let clicks = this.dataset.clicks || 0;
    clicks = Number(clicks) + 1;
    this.dataset.clicks = clicks;
});
button2.addEventListener('click', function() {
    let clicks = button1.dataset.clicks || 0;
    console.log(clicks);
});
console.log("следующее задание");

let elem8 = document.querySelector('#elem8');
elem8.addEventListener('blur', function() {
    let length = this.dataset.length;
    let value = this.value.length;
    if (value != length) {
        console.log('Неверная длина');
    }
});
console.log("следующее задание");

let elem9 = document.querySelector('#elem9');
elem9.addEventListener('blur', function() {
    let min = this.dataset.min;
    let max = this.dataset.max;
    let value = this.value.length;
    if (value < min || value > max) {
        console.log('Длина не в диапазоне');
    }
});
console.log("следующее задание");

let elem10 = document.querySelector('#elem10');
elem10.addEventListener('click', function() {
    let price = this.dataset.productPrice;
    let amount = this.dataset.productAmount;
    let total = price * amount;
    this.textContent += ' ' + total;
});
console.log("следующее задание");

let task13 = document.querySelectorAll('.task13');
let i = 1;
for (let p of task13) {
    p.setAttribute('data-num', i);
    i++;
}
console.log("следующее задание");

let elem11 = document.querySelector('#elem11');
let length11 = elem11.classList.length;
console.log(length11);
console.log("следующее задание");

let elem12 = document.querySelector('#elem12');
let classNames12 = elem12.classList;
for (let className of classNames12) {
    console.log(className);
}
console.log("следующее задание");

let elem13 = document.querySelector('#elem13');
elem13.classList.add('xxx');
console.log("следующее задание");

let elem14 = document.querySelector('#elem14');
elem14.classList.remove('www');
elem14.classList.remove('zzz');
console.log("следующее задание");

let elem15 = document.querySelector('#elem15');
let hasClass = elem15.classList.contains('ggg');
console.log(hasClass);
console.log("следующее задание");

let elem16 = document.querySelector('#elem16');
elem16.classList.toggle('www');
console.log("следующее задание");

let elem17 = document.querySelector('#elem17');
elem17.classList.toggle('xxx');
console.log("следующее задание");