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

// ==================================
// Lesson 2: Counting People
// ==================================

const peopleList = document.getElementById("peopleList");

// Japanese counting for people
const peopleNumbers = [
    { number: 1, kanji: "一人", hiragana: "ひとり", romaji: "hitori" },
    { number: 2, kanji: "二人", hiragana: "ふたり", romaji: "futari" },
    { number: 3, kanji: "三人", hiragana: "さんにん", romaji: "sannin" },
    { number: 4, kanji: "四人", hiragana: "よにん", romaji: "yonin" },
    { number: 5, kanji: "五人", hiragana: "ごにん", romaji: "gonin" },
    { number: 6, kanji: "六人", hiragana: "ろくにん", romaji: "rokunin" },
    { number: 7, kanji: "七人", hiragana: "しちにん", romaji: "shichinin" },
    { number: 8, kanji: "八人", hiragana: "はちにん", romaji: "hachinin" },
    { number: 9, kanji: "九人", hiragana: "きゅうにん", romaji: "kyuunin" },
    { number: 10, kanji: "十人", hiragana: "じゅうにん", romaji: "juunin" }
];

// Generate cards
peopleNumbers.forEach(person => {

    const card = document.createElement("div");

    card.className = "number-card";

    card.innerHTML = `
        <h2>${person.number} People</h2>
        <h3>${person.kanji}</h3>
        <p>${person.hiragana}</p>
        <p>${person.romaji}</p>

        <button type="button">🔊 Listen</button>
    `;

    card.querySelector("button").addEventListener("click", () => {
        speakPeople(person.hiragana);
    });

    peopleList.appendChild(card);

});

// Japanese pronunciation
function speakPeople(text) {

    if (!("speechSynthesis" in window)) {
        alert("Speech is not supported in this browser.");
        return;
    }

    const speech = new SpeechSynthesisUtterance(text);

    speech.lang = "ja-JP";
    speech.rate = 0.8;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);
}
