let surahs = [];
let currentIndex = 0;

// تحميل السور
fetch("quran.json")
    .then(res => res.json())
    .then(data => {
        surahs = data;

        // ملء القائمة
        let select = document.getElementById("surahSelect");
        surahs.forEach((s, i) => {
            select.innerHTML += `<option value="${i}">${s.name}</option>`;
        });

        loadSurah();
    });

// تحميل سورة
function loadSurah() {
    let index = document.getElementById("surahSelect").value;
    currentIndex = parseInt(index);

    let s = surahs[currentIndex];

    document.getElementById("surahName").innerText = s.name;
    document.getElementById("ayahCount").innerText = `${s.ayahs.length} آية`;

    // عرض الآيات
    let ayatBox = document.getElementById("ayat");
    ayatBox.innerHTML = "";

    s.ayahs.forEach((a, i) => {
        ayatBox.innerHTML += `
            <span>${a}</span>
            <span class="ayah-num">${i + 1}</span>
        `;
    });

    // تعيين صوت السورة
    document.getElementById("audio").src =
        `https://server8.mp3quran.net/afs/${String(currentIndex + 1).padStart(3, '0')}.mp3`;
}

// أزرار التنقل
function nextSurah() {
    if (currentIndex < surahs.length - 1) {
        currentIndex++;
        document.getElementById("surahSelect").value = currentIndex;
        loadSurah();
    }
}

function prevSurah() {
    if (currentIndex > 0) {
        currentIndex--;
        document.getElementById("surahSelect").value = currentIndex;
        loadSurah();
    }
}

// التحكم في الصوت
let audio = document.getElementById("audio");

function playAudio() { audio.play(); }
function pauseAudio() { audio.pause(); }
function rewind10() { audio.currentTime -= 10; }
function forward10() { audio.currentTime += 10; }

// التحكم بالخط
let fontSize = 30;
function increaseFont() {
    fontSize += 2;
    document.getElementById("ayat").style.fontSize = fontSize + "px";
}
function decreaseFont() {
    fontSize -= 2;
    document.getElementById("ayat").style.fontSize = fontSize + "px";
}

// الوضع الليلي (Black Gold)
function toggleTheme() {
    document.body.classList.toggle("dark");
}

// سكرول
function scrollDown() { window.scrollBy(0, 300); }
function scrollUp() { window.scrollBy(0, -300); }
