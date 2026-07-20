const cookie = document.getElementById('cookie');
const counter = document.getElementById('clicker__counter');

let clicks = 0;

const bigSize = 200;
const smallSize = 170;

cookie.onclick = function () {
    clicks += 1;
    counter.textContent = clicks;

    cookie.width = smallSize;
    cookie.height = smallSize;

    setTimeout(function () {
        cookie.width = bigSize;
        cookie.height = bigSize;
    }, 100);
};
