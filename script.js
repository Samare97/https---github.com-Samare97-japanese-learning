const numberList = document.getElementById("numberList");

const numbers = [
    "", "ichi", "ni", "san", "yon", "go",
    "roku", "nana", "hachi", "kyuu"
];

const japaneseNumbers = [
    "", "一", "二", "三", "四", "五",
    "六", "七", "八", "九"
];

function getJapaneseNumber(num) {

    if (num === 100) {
        return ["百", "hyaku"];
    }

    if (num < 10) {
        return [japaneseNumbers[num], numbers[num]];
    }

    const tens = Math.floor(num / 10);
    const ones = num % 10;

    let kanji = "";
    let romaji = "";

    if (tens === 1) {
        kanji = "十";
        romaji = "juu";
    } else {
        kanji = japaneseNumbers[tens] + "十";
        romaji = numbers[tens] + "juu";
    }

    if (ones > 0) {
        kanji += japaneseNumbers[ones];
        romaji += " " + numbers[ones];
    }

    return [kanji, romaji];
}

// Generate number cards
for (let i = 1; i <= 100; i++) {

    const [kanji, romaji] = getJapaneseNumber(i);

    const card = document.createElement("div");
    card.className = "number-card";

    card.innerHTML = `
        <h2>${i}</h2>
        <h3>${kanji}</h3>
        <p>${romaji}</p>
        <button type="button">🔊 Listen</button>
    `;

    card.querySelector("button").addEventListener("click", () => {
        speakJapanese(i);
    });

    numberList.appendChild(card);
}

// Japanese pronunciation
function speakJapanese(number) {

    if (!("speechSynthesis" in window)) {
        alert("Speech is not supported in this browser.");
        return;
    }

    const speech = new SpeechSynthesisUtterance(
        String(number)
    );

    speech.lang = "ja-JP";
    speech.rate = 0.8;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);
}