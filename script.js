const targetDate = new Date("2026-06-04T03:00:00").getTime();

const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const quoteEl = document.getElementById("quote");

const quotes = [
    "Cái gì cũng được, học đi nếu không muốn RỚT MÔN!",
    "Tắt tab này và quay lại ôn tập ngay!",
    "Chỉ còn vài tiếng nữa thôi, ráng lên!",
    "Facebook, TikTok không cứu được điểm của bạn đâu!",
    "Bạn có muốn học lại môn CTDL&GT không? KHÔNG! HỌC ĐI!",
    "Cuộc đời nở hoa hay bế tắc là do lúc này đây!",
    "Tập trung cao độ! Đừng để hối hận!"
];

let quoteIndex = 0;

function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) {
        hoursEl.innerText = "00";
        minutesEl.innerText = "00";
        secondsEl.innerText = "00";
        quoteEl.innerText = "HẾT GIỜ! CHÚC BẠN THI TỐT!";
        document.querySelector('.warning-text').innerText = "ĐẾN LÚC RA TRẬN!";
        return;
    }

    const totalHours = Math.floor(distance / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    hoursEl.innerText = totalHours < 10 ? "0" + totalHours : totalHours;
    minutesEl.innerText = minutes < 10 ? "0" + minutes : minutes;
    secondsEl.innerText = seconds < 10 ? "0" + seconds : seconds;
}

setInterval(updateCountdown, 1000);
updateCountdown();

setInterval(() => {
    quoteEl.style.transition = "opacity 0.5s ease";
    quoteEl.style.opacity = 0;
    setTimeout(() => {
        quoteIndex = (quoteIndex + 1) % quotes.length;
        quoteEl.innerText = quotes[quoteIndex];
        quoteEl.style.opacity = 1;
    }, 500);
}, 5000);
