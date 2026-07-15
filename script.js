let s = 10;
const e = document.getElementById("t");
const l = "https://t.me/+-LASlF6daGsyN2U1";

const timer = setInterval(() => {
    s--;
    e.textContent = s;

    if (s <= 0) {
        clearInterval(timer);
        window.location.href = l;
    }
}, 1000);