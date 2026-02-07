const day = document.getElementById('day');
const hour = document.getElementById('hour');
const minute = document.getElementById('minute');
const second = document.getElementById('second');

const timer = document.getElementById('timer');
const title = document.getElementById('title');

const formatNum = num => num > 9 ? num : `0${num}`;

const deadline = new Date(2026, 1, 7);

const interval = setInterval(() => {
    const now = new Date();
    const kuba = deadline - now;

    if (kuba <= 0) {
        clearInterval(interval);
        timer.style.display = 'none';

        title.innerHTML = `
             С днём рождения!
            <img src="photo.jpg" alt="">
        `;
        return;
    }

    day.textContent = formatNum(Math.floor(kuba / 1000 / 60 / 60 / 24));
    hour.textContent = formatNum(Math.floor(kuba / 1000 / 60 / 60 % 24));
    minute.textContent = formatNum(Math.floor(kuba / 1000 / 60 % 60));
    second.textContent = formatNum(Math.floor(kuba / 1000 % 60));
}, 1000);








// let i = 0
// let interval = setInterval(() => {
//     console.log('Hello World!');
//     i++;
//     if(i > 5) clearInterval(interval)
// }, 1000)


// let timeout = setTimeout(()=>{
//     console.log('Hello World!');
// }, 2000);

// clearTimeout(timeout);


// console.log(461.46451315.toFixed(2));
// console.log(Math.trunc(45.6));
// console.log(Math.round(45.5));
// console.log(Math.ceil(45.000001));
// console.log(Math.floor(45.65612313));
// console.log(Math.random());
// console.log(Math.pow(5, 2));
// console.log(Math.min(456, 510, 9622));
// console.log(Math.max(456, 510, 9622));


// console.log(Number.parseInt('531.421kfjbnldkv'));
// console.log(parseInt('531.421kfjbnldkv'));
// console.log(parseFloat('531.421kfjbnldkv'));
// console.log(Number.parseFloat('531.421kfjbnldkv'));
// console.log(Number.isSafeInteger(1000));
// console.log(isNaN("452sfgb"));
// console.log(Number.isNaN(NaN));
// console.log(Number.isInteger(456));
// console.log(isFinite('465'));
// console.log(Number.isFinite(465));
