// ============= DARAJALAR VA SO'ZLAR =============
// Har bir darajada 30 tadan so'z, osonlari boshida (1-daraja), qiyinlari oxirida (10-daraja)

const levels = [
    { id: 1, name: "Boshlang'ich 1", difficulty: "Easy", color: "#4caf50", words: [] },
    { id: 2, name: "Boshlang'ich 2", difficulty: "Easy", color: "#8bc34a", words: [] },
    { id: 3, name: "O'rta 1", difficulty: "Medium", color: "#ffc107", words: [] },
    { id: 4, name: "O'rta 2", difficulty: "Medium", color: "#ff9800", words: [] },
    { id: 5, name: "O'rta 3", difficulty: "Medium", color: "#ff5722", words: [] },
    { id: 6, name: "Yuqori o'rta 1", difficulty: "Upper-Intermediate", color: "#9c27b0", words: [] },
    { id: 7, name: "Yuqori o'rta 2", difficulty: "Upper-Intermediate", color: "#673ab7", words: [] },
    { id: 8, name: "Ilg'or 1", difficulty: "Advanced", color: "#3f51b5", words: [] },
    { id: 9, name: "Ilg'or 2", difficulty: "Advanced", color: "#2196f3", words: [] },
    { id: 10, name: "Mukammal", difficulty: "Expert", color: "#e91e63", words: [] }
];

// ============= 300 TA ENG KENG TARQALGAN SO'ZLAR (Har bir daraja 30 tadan) =============
// 1-daraja: Eng oson so'zlar (A1)
const level1Words = [
    { english: "I", uzbek: "Men" }, { english: "You", uzbek: "Sen/Siz" }, { english: "He", uzbek: "U (erkak)" },
    { english: "She", uzbek: "U (ayol)" }, { english: "It", uzbek: "U (narsa)" }, { english: "We", uzbek: "Biz" },
    { english: "They", uzbek: "Ular" }, { english: "A", uzbek: "Bir" }, { english: "An", uzbek: "Bir (unli)" },
    { english: "The", uzbek: "Aniq artikl" }, { english: "This", uzbek: "Bu" }, { english: "That", uzbek: "Ana o'sha" },
    { english: "Here", uzbek: "Bu yerda" }, { english: "There", uzbek: "U yerda" }, { english: "Good", uzbek: "Yaxshi" },
    { english: "Bad", uzbek: "Yomon" }, { english: "Big", uzbek: "Katta" }, { english: "Small", uzbek: "Kichik" },
    { english: "Hot", uzbek: "Issiq" }, { english: "Cold", uzbek: "Sovuq" }, { english: "New", uzbek: "Yangi" },
    { english: "Old", uzbek: "Eski" }, { english: "Happy", uzbek: "Baxtli" }, { english: "Sad", uzbek: "G'amgin" },
    { english: "Red", uzbek: "Qizil" }, { english: "Blue", uzbek: "Ko'k" }, { english: "Green", uzbek: "Yashil" },
    { english: "Yellow", uzbek: "Sariq" }, { english: "Black", uzbek: "Qora" }, { english: "White", uzbek: "Oq" }
];

// 2-daraja: Oddiy so'zlar (A2)
const level2Words = [
    { english: "Mother", uzbek: "Ona" }, { english: "Father", uzbek: "Ota" }, { english: "Brother", uzbek: "Aka/uka" },
    { english: "Sister", uzbek: "Opa/singil" }, { english: "Friend", uzbek: "Do'st" }, { english: "House", uzbek: "Uy" },
    { english: "Car", uzbek: "Mashina" }, { english: "School", uzbek: "Maktab" }, { english: "Work", uzbek: "Ish" },
    { english: "Food", uzbek: "Ovqat" }, { english: "Water", uzbek: "Suv" }, { english: "Time", uzbek: "Vaqt" },
    { english: "Day", uzbek: "Kun" }, { english: "Night", uzbek: "Tun" }, { english: "Week", uzbek: "Hafta" },
    { english: "Month", uzbek: "Oy" }, { english: "Year", uzbek: "Yil" }, { english: "Today", uzbek: "Bugun" },
    { english: "Tomorrow", uzbek: "Ertaga" }, { english: "Yesterday", uzbek: "Kecha" }, { english: "Morning", uzbek: "Ertalab" },
    { english: "Evening", uzbek: "Kechqurun" }, { english: "Night", uzbek: "Tun" }, { english: "Hello", uzbek: "Salom" },
    { english: "Goodbye", uzbek: "Xayr" }, { english: "Please", uzbek: "Iltimos" }, { english: "Sorry", uzbek: "Kechirasiz" },
    { english: "Thank you", uzbek: "Rahmat" }, { english: "Yes", uzbek: "Ha" }, { english: "No", uzbek: "Yo'q" }
];

// 3-daraja: O'rta so'zlar (B1)
const level3Words = [
    { english: "Beautiful", uzbek: "Go'zal" }, { english: "Handsome", uzbek: "Kelishgan" }, { english: "Delicious", uzbek: "Mazali" },
    { english: "Interesting", uzbek: "Qiziqarli" }, { english: "Boring", uzbek: "Zerikarli" }, { english: "Exciting", uzbek: "Hayajonli" },
    { english: "Important", uzbek: "Muhim" }, { english: "Different", uzbek: "Turli xil" }, { english: "Same", uzbek: "Bir xil" },
    { english: "Easy", uzbek: "Oson" }, { english: "Difficult", uzbek: "Qiyin" }, { english: "Fast", uzbek: "Tez" },
    { english: "Slow", uzbek: "Sekin" }, { english: "Cheap", uzbek: "Arzon" }, { english: "Expensive", uzbek: "Qimmat" },
    { english: "Clean", uzbek: "Toza" }, { english: "Dirty", uzbek: "Kirlangan" }, { english: "Empty", uzbek: "Bo'sh" },
    { english: "Full", uzbek: "To'la" }, { english: "Open", uzbek: "Ochiq" }, { english: "Closed", uzbek: "Yopiq" },
    { english: "Bright", uzbek: "Yorqin" }, { english: "Dark", uzbek: "Qorong'i" }, { english: "Light", uzbek: "Yengil" },
    { english: "Heavy", uzbek: "Og'ir" }, { english: "Strong", uzbek: "Kuchli" }, { english: "Weak", uzbek: "Kuchsiz" },
    { english: "Rich", uzbek: "Boy" }, { english: "Poor", uzbek: "Kambag'al" }, { english: "Young", uzbek: "Yosh" }
];

// 4-daraja: O'rta so'zlar davomi (B1-B2)
const level4Words = [
    { english: "Achieve", uzbek: "Erishmoq" }, { english: "Believe", uzbek: "Ishonmoq" }, { english: "Create", uzbek: "Yaratmoq" },
    { english: "Destroy", uzbek: "Yo'q qilmoq" }, { english: "Explain", uzbek: "Tushuntirmoq" }, { english: "Forget", uzbek: "Unutmoq" },
    { english: "Remember", uzbek: "Eslamoq" }, { english: "Imagine", uzbek: "Tasavvur qilmoq" }, { english: "Know", uzbek: "Bilmoq" },
    { english: "Learn", uzbek: "O'rganmoq" }, { english: "Understand", uzbek: "Tushunmoq" }, { english: "Speak", uzbek: "Gapirmoq" },
    { english: "Talk", uzbek: "Suhbatlashmoq" }, { english: "Listen", uzbek: "Tinglamoq" }, { english: "Hear", uzbek: "Eshitmoq" },
    { english: "See", uzbek: "Ko'rmoq" }, { english: "Watch", uzbek: "Tomosha qilmoq" }, { english: "Look", uzbek: "Qaramoq" },
    { english: "Feel", uzbek: "His qilmoq" }, { english: "Touch", uzbek: "Tegmoq" }, { english: "Smell", uzbek: "Hidlamoq" },
    { english: "Taste", uzbek: "Ta'mga qaramoq" }, { english: "Eat", uzbek: "Yemoq" }, { english: "Drink", uzbek: "Ichmoq" },
    { english: "Sleep", uzbek: "Uxlamoq" }, { english: "Wake up", uzbek: "Uyg'onmoq" }, { english: "Work", uzbek: "Ishlamoq" },
    { english: "Study", uzbek: "O'qimoq" }, { english: "Play", uzbek: "O'ynamoq" }, { english: "Run", uzbek: "Yugurmoq" }
];

// 5-daraja: O'rta yuqori so'zlar (B2)
const level5Words = [
    { english: "Absolutely", uzbek: "Mutlaqo" }, { english: "Actually", uzbek: "Aslida" }, { english: "Basically", uzbek: "Asosan" },
    { english: "Certainly", uzbek: "Albatta" }, { english: "Definitely", uzbek: "Aniq" }, { english: "Eventually", uzbek: "Oxir-oqibat" },
    { english: "Exactly", uzbek: "Aynan" }, { english: "Frequently", uzbek: "Tez-tez" }, { english: "Generally", uzbek: "Umuman" },
    { english: "Honestly", uzbek: "Rostan" }, { english: "Immediately", uzbek: "Darhol" }, { english: "Luckily", uzbek: "Yaxshiyamki" },
    { english: "Naturally", uzbek: "Tabiiyki" }, { english: "Obviously", uzbek: "Shubhasiz" }, { english: "Probably", uzbek: "Ehtimol" },
    { english: "Quickly", uzbek: "Tezda" }, { english: "Slowly", uzbek: "Sekin" }, { english: "Suddenly", uzbek: "To'satdan" },
    { english: "Usually", uzbek: "Odatda" }, { english: "Carefully", uzbek: "Ehtiyotkorlik bilan" }, { english: "Easily", uzbek: "Osonlik bilan" },
    { english: "Happily", uzbek: "Baxtli holda" }, { english: "Sadly", uzbek: "Afsuski" }, { english: "Seriously", uzbek: "Jiddiy" },
    { english: "Simply", uzbek: "Oddiygina" }, { english: "Together", uzbek: "Birgalikda" }, { english: "Alone", uzbek: "Yolg'iz" },
    { english: "Maybe", uzbek: "Balki" }, { english: "Perhaps", uzbek: "Ehtimol" }, { english: "Always", uzbek: "Har doim" }
];

// 6-daraja: Yuqori o'rta so'zlar (B2-C1)
const level6Words = [
    { english: "Accommodation", uzbek: "Turar joy" }, { english: "Achievement", uzbek: "Yutuq" }, { english: "Advantage", uzbek: "Afzallik" },
    { english: "Disadvantage", uzbek: "Kamchilik" }, { english: "Advertisement", uzbek: "Reklama" }, { english: "Agriculture", uzbek: "Qishloq xo'jaligi" },
    { english: "Atmosphere", uzbek: "Atmosfera" }, { english: "Attitude", uzbek: "Munosabat" }, { english: "Benefit", uzbek: "Foyda" },
    { english: "Challenge", uzbek: "Qiyinchilik" }, { english: "Character", uzbek: "Xarakter" }, { english: "Circumstance", uzbek: "Vaziyat" },
    { english: "Community", uzbek: "Jamiyat" }, { english: "Consequence", uzbek: "Natija" }, { english: "Development", uzbek: "Rivojlanish" },
    { english: "Difference", uzbek: "Farq" }, { english: "Education", uzbek: "Ta'lim" }, { english: "Environment", uzbek: "Atrof-muhit" },
    { english: "Experience", uzbek: "Tajriba" }, { english: "Government", uzbek: "Hukumat" }, { english: "Health", uzbek: "Sog'liq" },
    { english: "Knowledge", uzbek: "Bilim" }, { english: "Language", uzbek: "Til" }, { english: "Opportunity", uzbek: "Imkoniyat" },
    { english: "Quality", uzbek: "Sifat" }, { english: "Relationship", uzbek: "Munosabat" }, { english: "Situation", uzbek: "Holat" },
    { english: "Society", uzbek: "Jamiyat" }, { english: "Technology", uzbek: "Texnologiya" }, { english: "Tradition", uzbek: "An'ana" }
];

// 7-daraja: Yuqori o'rta so'zlar davomi (C1)
const level7Words = [
    { english: "Analyze", uzbek: "Tahlil qilmoq" }, { english: "Assess", uzbek: "Baholamoq" }, { english: "Collaborate", uzbek: "Hamkorlik qilmoq" },
    { english: "Communicate", uzbek: "Muloqot qilmoq" }, { english: "Concentrate", uzbek: "Diqqatni jamlamoq" }, { english: "Conclude", uzbek: "Xulosa chiqarmoq" },
    { english: "Conduct", uzbek: "O'tkazmoq" }, { english: "Consider", uzbek: "Ko'rib chiqmoq" }, { english: "Contribute", uzbek: "Hissa qo'shmoq" },
    { english: "Demonstrate", uzbek: "Ko'rsatmoq" }, { english: "Determine", uzbek: "Aniqlamoq" }, { english: "Develop", uzbek: "Rivojlantirmoq" },
    { english: "Encourage", uzbek: "Rag'batlantirmoq" }, { english: "Establish", uzbek: "O'rnatmoq" }, { english: "Evaluate", uzbek: "Baholamoq" },
    { english: "Identify", uzbek: "Aniqlamoq" }, { english: "Implement", uzbek: "Amalga oshirmoq" }, { english: "Improve", uzbek: "Yaxshilamoq" },
    { english: "Investigate", uzbek: "Tekshirmoq" }, { english: "Maintain", uzbek: "Saqlab turmoq" }, { english: "Negotiate", uzbek: "Muzokara qilmoq" },
    { english: "Participate", uzbek: "Ishtirok etmoq" }, { english: "Provide", uzbek: "Ta'minlamoq" }, { english: "Recommend", uzbek: "Tavsiya qilmoq" },
    { english: "Reflect", uzbek: "Aks ettirmoq" }, { english: "Respond", uzbek: "Javob bermoq" }, { english: "Summarize", uzbek: "Xulosa qilmoq" },
    { english: "Support", uzbek: "Qo'llab-quvvatlamoq" }, { english: "Transform", uzbek: "O'zgartirmoq" }, { english: "Verify", uzbek: "Tasdiqlamoq" }
];

// 8-daraja: Ilg'or so'zlar (C1-C2)
const level8Words = [
    { english: "Abundant", uzbek: "Mo'l-ko'l" }, { english: "Ambiguous", uzbek: "Noaniq" }, { english: "Comprehensive", uzbek: "Keng qamrovli" },
    { english: "Conventional", uzbek: "An'anaviy" }, { english: "Critical", uzbek: "Tanqidiy" }, { english: "Diverse", uzbek: "Turli xil" },
    { english: "Efficient", uzbek: "Samarali" }, { english: "Essential", uzbek: "Muhim" }, { english: "Flexible", uzbek: "Moslashuvchan" },
    { english: "Fundamental", uzbek: "Asosiy" }, { english: "Global", uzbek: "Global" }, { english: "Innovative", uzbek: "Innovatsion" },
    { english: "Intense", uzbek: "Kuchli" }, { english: "Major", uzbek: "Asosiy" }, { english: "Objective", uzbek: "Ob'ektiv" },
    { english: "Positive", uzbek: "Ijobiy" }, { english: "Potential", uzbek: "Potensial" }, { english: "Practical", uzbek: "Amaliy" },
    { english: "Reliable", uzbek: "Ishonchli" }, { english: "Significant", uzbek: "Muhim" }, { english: "Strategic", uzbek: "Strategik" },
    { english: "Sustainable", uzbek: "Barqaror" }, { english: "Traditional", uzbek: "An'anaviy" }, { english: "Unique", uzbek: "Noyob" },
    { english: "Valid", uzbek: "Asosli" }, { english: "Valuable", uzbek: "Qimmatli" }, { english: "Versatile", uzbek: "Ko'p qirrali" },
    { english: "Vital", uzbek: "Hayotiy" }, { english: "Voluntary", uzbek: "Ixtiyoriy" }, { english: "Widespread", uzbek: "Keng tarqalgan" }
];

// 9-daraja: Ilg'or so'zlar davomi (C2)
const level9Words = [
    { english: "Accelerate", uzbek: "Tezlashtirmoq" }, { english: "Accommodate", uzbek: "Joylashtirmoq" }, { english: "Accumulate", uzbek: "To'plamoq" },
    { english: "Alleviate", uzbek: "Yengillashtirmoq" }, { english: "Articulate", uzbek: "Aniq ifodalamoq" }, { english: "Assimilate", uzbek: "O'zlashtirmoq" },
    { english: "Collaborate", uzbek: "Hamkorlik qilmoq" }, { english: "Compensate", uzbek: "Kompensatsiya qilmoq" }, { english: "Comprehend", uzbek: "Tushunmoq" },
    { english: "Conceive", uzbek: "O'ylab topmoq" }, { english: "Confront", uzbek: "Qarshi turmoq" }, { english: "Consolidate", uzbek: "Mustahkamlamoq" },
    { english: "Contemplate", uzbek: "O'ylamoq" }, { english: "Contradict", uzbek: "Qarama-qarshilik qilmoq" }, { english: "Coordinate", uzbek: "Muvofiqlashtirmoq" },
    { english: "Deteriorate", uzbek: "Yomonlashmoq" }, { english: "Differentiate", uzbek: "Farqlamoq" }, { english: "Disseminate", uzbek: "Tarqatmoq" },
    { english: "Elaborate", uzbek: "Batafsil bayon qilmoq" }, { english: "Empower", uzbek: "Vakolat bermoq" }, { english: "Enhance", uzbek: "Kuchaytirmoq" },
    { english: "Envision", uzbek: "Tasavvur qilmoq" }, { english: "Equate", uzbek: "Tenglashtirmoq" }, { english: "Exemplify", uzbek: "Misollar bilan ko'rsatmoq" },
    { english: "Facilitate", uzbek: "Osonlashtirmoq" }, { english: "Formulate", uzbek: "Shakllantirmoq" }, { english: "Generate", uzbek: "Ishlab chiqarmoq" },
    { english: "Illuminate", uzbek: "Yoritmoq" }, { english: "Implement", uzbek: "Amalga oshirmoq" }, { english: "Incorporate", uzbek: "Birlashtirmoq" }
];

// 10-daraja: Mukammal so'zlar (C2+)
const level10Words = [
    { english: "Acquiesce", uzbek: "Rozi bo'lmoq" }, { english: "Benevolent", uzbek: "Xayrixoh" }, { english: "Cacophony", uzbek: "Chaqqonlik" },
    { english: "Debilitate", uzbek: "Zaiflashtirmoq" }, { english: "Ebullient", uzbek: "Jo'shqin" }, { english: "Fastidious", uzbek: "Talabchan" },
    { english: "Gregarious", uzbek: "Ochiqko'ngil" }, { english: "Haphazard", uzbek: "Tartibsiz" }, { english: "Inevitable", uzbek: "Muqarrar" },
    { english: "Juxtapose", uzbek: "Yonma-yon qo'ymoq" }, { english: "Kaleidoscope", uzbek: "Kaleydoskop" }, { english: "Labyrinth", uzbek: "Labirint" },
    { english: "Meticulous", uzbek: "Sinchkov" }, { english: "Notorious", uzbek: "Mashhur (salbiy)" }, { english: "Obsolete", uzbek: "Eskirgan" },
    { english: "Paradox", uzbek: "Paradoks" }, { english: "Quintessential", uzbek: "Eng mukammal" }, { english: "Renaissance", uzbek: "Qayta tug'ilish" },
    { english: "Spontaneous", uzbek: "O'z-o'zidan" }, { english: "Tranquil", uzbek: "Sokin" }, { english: "Ubiquitous", uzbek: "Hamma joyda uchraydigan" },
    { english: "Vivacious", uzbek: "Jonli" }, { english: "Whimsical", uzbek: "G'alati" }, { english: "Xenophobia", uzbek: "Ksenofobiya" },
    { english: "Yearning", uzbek: "Intizorlik" }, { english: "Zealous", uzbek: "G'ayratli" }, { english: "Ambivalent", uzbek: "Ikki tomonlama" },
    { english: "Clandestine", uzbek: "Maxfiy" }, { english: "Dichotomy", uzbek: "Ikkiga bo'linish" }, { english: "Ephemeral", uzbek: "O'tkinchi" }
];

// So'zlarni darajalarga qo'shish
level1Words.forEach((word, index) => { levels[0].words.push({ id: `l1_${index}`, ...word, level: 1, learned: false }); });
level2Words.forEach((word, index) => { levels[1].words.push({ id: `l2_${index}`, ...word, level: 2, learned: false }); });
level3Words.forEach((word, index) => { levels[2].words.push({ id: `l3_${index}`, ...word, level: 3, learned: false }); });
level4Words.forEach((word, index) => { levels[3].words.push({ id: `l4_${index}`, ...word, level: 4, learned: false }); });
level5Words.forEach((word, index) => { levels[4].words.push({ id: `l5_${index}`, ...word, level: 5, learned: false }); });
level6Words.forEach((word, index) => { levels[5].words.push({ id: `l6_${index}`, ...word, level: 6, learned: false }); });
level7Words.forEach((word, index) => { levels[6].words.push({ id: `l7_${index}`, ...word, level: 7, learned: false }); });
level8Words.forEach((word, index) => { levels[7].words.push({ id: `l8_${index}`, ...word, level: 8, learned: false }); });
level9Words.forEach((word, index) => { levels[8].words.push({ id: `l9_${index}`, ...word, level: 9, learned: false }); });
level10Words.forEach((word, index) => { levels[9].words.push({ id: `l10_${index}`, ...word, level: 10, learned: false }); });

// Barcha so'zlar ro'yxati
let allWords = [];
levels.forEach(level => {
    allWords = allWords.concat(level.words);
});

// LocalStorage kalitlari
const STORAGE_KEYS = {
    LEARNED_WORDS: 'learnedWordsMaster',
    POINTS: 'totalPointsMaster',
    QUIZ_SCORE: 'quizScoreMaster',
    QUIZ_ATTEMPTS: 'quizAttemptsMaster',
    COMPLETED_LEVELS: 'completedLevels'
};

// Global o'zgaruvchilar
let learnedWordsIds = JSON.parse(localStorage.getItem(STORAGE_KEYS.LEARNED_WORDS)) || [];
let totalPoints = parseInt(localStorage.getItem(STORAGE_KEYS.POINTS)) || 0;
let quizScore = parseInt(localStorage.getItem(STORAGE_KEYS.QUIZ_SCORE)) || 0;
let quizAttempts = parseInt(localStorage.getItem(STORAGE_KEYS.QUIZ_ATTEMPTS)) || 0;
let completedLevels = JSON.parse(localStorage.getItem(STORAGE_KEYS.COMPLETED_LEVELS)) || [];

let currentLevel = 1;
let currentQuizIndex = 0;
let currentQuizQuestions = [];
let currentQuizScore_temp = 0;
let selectedAnswer = null;
let searchTerm = "";

// So'zlarni yuklash
function loadLearnedStatus() {
    allWords.forEach(word => {
        word.learned = learnedWordsIds.includes(word.id);
    });
    updateStats();
}

// So'zlarni o'rganilgan deb belgilash
function markAsLearned(wordId, levelId) {
    if (!learnedWordsIds.includes(wordId)) {
        learnedWordsIds.push(wordId);
        localStorage.setItem(STORAGE_KEYS.LEARNED_WORDS, JSON.stringify(learnedWordsIds));
        
        totalPoints += 5;
        localStorage.setItem(STORAGE_KEYS.POINTS, totalPoints);
        
        // Daraja tugallanganligini tekshirish
        const levelWords = levels[levelId - 1].words;
        const allLearned = levelWords.every(word => learnedWordsIds.includes(word.id));
        if (allLearned && !completedLevels.includes(levelId)) {
            completedLevels.push(levelId);
            localStorage.setItem(STORAGE_KEYS.COMPLETED_LEVELS, JSON.stringify(completedLevels));
            showNotification(`🎉 Tabriklaymiz! ${levels[levelId - 1].name} darajasini to'liq o'zlashtirdingiz! +100 ball`);
            totalPoints += 100;
            localStorage.setItem(STORAGE_KEYS.POINTS, totalPoints);
        }
        
        updateStats();
        renderWordsByLevel(currentLevel);
        showNotification('✅ So\'z o\'rganildi! +5 ball');
    }
}

// Statistikani yangilash
function updateStats() {
    const learnedCount = learnedWordsIds.length;
    document.getElementById('totalWordsCount').innerText = learnedCount;
    document.getElementById('totalPoints').innerText = totalPoints;
    document.getElementById('pointsDisplay').innerHTML = `⭐ ${totalPoints} ball`;
    document.getElementById('completedLevels').innerText = completedLevels.length;
    
    const totalQuizCorrect = quizScore;
    document.getElementById('totalQuizCount').innerText = totalQuizCorrect;
    
    // Progress bar
    const wordsProgress = (learnedCount / allWords.length) * 100;
    const wordsProgressFill = document.getElementById('wordsProgressFill');
    if (wordsProgressFill) wordsProgressFill.style.width = `${wordsProgress}%`;
    const wordsProgressText = document.getElementById('wordsProgressText');
    if (wordsProgressText) wordsProgressText.innerText = `${learnedCount} / ${allWords.length}`;
    
    const quizProgressText = document.getElementById('quizProgressText');
    if (quizProgressText && quizAttempts > 0) {
        const avgScore = (quizScore / (quizAttempts * 20)) * 100;
        const quizProgressFill = document.getElementById('quizProgressFill');
        if (quizProgressFill) quizProgressFill.style.width = `${avgScore}%`;
        quizProgressText.innerText = `${Math.round(avgScore)}%`;
    }
    
    // Darajalar progressini ko'rsatish
    renderLevelsProgress();
    renderLevelsPreview();
}

// Darajalar progressini ko'rsatish
function renderLevelsProgress() {
    const container = document.getElementById('levelsProgressList');
    if (!container) return;
    
    container.innerHTML = levels.map(level => {
        const levelWords = level.words;
        const learnedInLevel = levelWords.filter(w => learnedWordsIds.includes(w.id)).length;
        const percent = (learnedInLevel / levelWords.length) * 100;
        const isCompleted = completedLevels.includes(level.id);
        
        return `
            <div class="level-progress-item">
                <div class="level-name">
                    ${level.name} 
                    ${isCompleted ? '✅' : ''}
                    <span style="float: right;">${learnedInLevel}/${levelWords.length}</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${percent}%; background: ${level.color};"></div>
                </div>
            </div>
        `;
    }).join('');
}

// Darajalar ko'rinishini ko'rsatish
function renderLevelsPreview() {
    const container = document.getElementById('levelsPreview');
    if (!container) return;
    
    container.innerHTML = levels.map(level => {
        const learnedInLevel = level.words.filter(w => learnedWordsIds.includes(w.id)).length;
        const isCompleted = completedLevels.includes(level.id);
        const percent = (learnedInLevel / level.words.length) * 100;
        
        return `
            <div class="level-badge ${isCompleted ? 'completed' : ''}" onclick="changeToLevel(${level.id})">
                <div>${level.name}</div>
                <small>${learnedInLevel}/${level.words.length}</small>
            </div>
        `;
    }).join('');
}

// Darajaga o'tish
function changeToLevel(levelId) {
    currentLevel = levelId;
    renderWordsByLevel(levelId);
    // Darajalar sahifasiga o'tish
    document.querySelector('[data-page="levels"]').click();
}

// So'zlarni daraja bo'yicha ko'rsatish
function renderWordsByLevel(levelId) {
    const level = levels[levelId - 1];
    const container = document.getElementById('wordsContainer');
    if (!container) return;
    
    let filteredWords = level.words;
    if (searchTerm) {
        filteredWords = filteredWords.filter(word => 
            word.english.toLowerCase().includes(searchTerm) || 
            word.uzbek.toLowerCase().includes(searchTerm)
        );
    }
    
    container.innerHTML = `
        <div class="level-header">
            <h3>${level.name} darajasi</h3>
            <p>${level.words.length} ta so'z | Qiyinlik: ${level.difficulty}</p>
        </div>
        <div class="words-grid">
            ${filteredWords.map(word => `
                <div class="word-card ${word.learned ? 'learned' : ''}">
                    <div class="word-eng">${word.english}</div>
                    <div class="word-uz">${word.uzbek}</div>
                    <div class="word-level">Daraja ${levelId}</div>
                    ${word.learned ? 
                        '<div class="word-status">✅ O\'rganildi</div>' : 
                        `<button class="learn-btn" onclick="markAsLearned('${word.id}', ${levelId})">📚 O\'rganildi deb belgilash</button>`
                    }
                </div>
            `).join('')}
        </div>
    `;
}

// Darajalar tablarini ko'rsatish
function renderLevelsTabs() {
    const container = document.getElementById('levelsTabs');
    if (!container) return;
    
    container.innerHTML = levels.map(level => {
        const isCompleted = completedLevels.includes(level.id);
        return `
            <div class="level-tab ${currentLevel === level.id ? 'active' : ''} ${isCompleted ? 'completed' : ''}" 
                 onclick="changeLevelTab(${level.id})">
                ${level.name}
            </div>
        `;
    }).join('');
}

// Daraja tabini o'zgartirish
function changeLevelTab(levelId) {
    currentLevel = levelId;
    renderLevelsTabs();
    renderWordsByLevel(levelId);
}

// Test savollarini tayyorlash
function prepareQuizQuestions() {
    const selectedLevel = document.getElementById('quizLevelSelect').value;
    let wordsForQuiz = [];
    
    if (selectedLevel === 'all') {
        wordsForQuiz = [...allWords];
    } else {
        wordsForQuiz = [...levels[parseInt(selectedLevel) - 1].words];
    }
    
    // Random 20 ta so'zni tanlash
    const shuffled = [...wordsForQuiz].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 20);
    
    currentQuizQuestions = selected.map(word => ({
        question: `"${word.uzbek}" so'zining inglizchasi?`,
        options: generateOptions(word.english, selected),
        correct: word.english,
        wordId: word.id
    }));
}

// Variantlar yaratish
function generateOptions(correctWord, allWords) {
    let options = [correctWord];
    const otherWords = allWords.filter(w => w.english !== correctWord).map(w => w.english);
    const shuffledOthers = [...otherWords].sort(() => 0.5 - Math.random());
    options.push(...shuffledOthers.slice(0, 3));
    return options.sort(() => 0.5 - Math.random());
}

// Testni boshlash
function startQuiz() {
    prepareQuizQuestions();
    currentQuizIndex = 0;
    currentQuizScore_temp = 0;
    selectedAnswer = null;
    
    document.getElementById('quizContainer').style.display = 'block';
    document.getElementById('quizResult').style.display = 'none';
    document.getElementById('checkAnswerBtn').style.display = 'block';
    document.getElementById('nextQuestionBtn').style.display = 'none';
    
    loadQuizQuestion();
}

// Test savolini yuklash
function loadQuizQuestion() {
    if (currentQuizIndex >= currentQuizQuestions.length) {
        finishQuiz();
        return;
    }
    
    const q = currentQuizQuestions[currentQuizIndex];
    document.getElementById('quizQuestion').innerHTML = `${currentQuizIndex + 1}. ${q.question}`;
    document.getElementById('quizProgress').innerHTML = `Savol ${currentQuizIndex + 1} / ${currentQuizQuestions.length}`;
    
    const optionsContainer = document.getElementById('quizOptions');
    optionsContainer.innerHTML = q.options.map((opt, idx) => `
        <div class="quiz-option" onclick="selectQuizAnswer('${opt}', ${idx})">
            <input type="radio" name="quizOption" value="${opt}">
            <span>${opt}</span>
        </div>
    `).join('');
    
    document.getElementById('quizFeedback').innerHTML = '';
    document.getElementById('quizFeedback').className = 'quiz-feedback';
    selectedAnswer = null;
}

// Javobni tanlash
function selectQuizAnswer(answer) {
    selectedAnswer = answer;
    const options = document.querySelectorAll('.quiz-option');
    options.forEach(opt => {
        opt.classList.remove('selected');
        if (opt.querySelector('span').innerText === answer) {
            opt.classList.add('selected');
        }
    });
}

// Javobni tekshirish
function checkQuizAnswer() {
    if (selectedAnswer === null) {
        showNotification('Iltimos, javobni tanlang!');
        return;
    }
    
    const q = currentQuizQuestions[currentQuizIndex];
    const isCorrect = selectedAnswer === q.correct;
    
    const feedback = document.getElementById('quizFeedback');
    if (isCorrect) {
        currentQuizScore_temp += 10;
        feedback.innerHTML = '✅ To\'g\'ri javob! +10 ball';
        feedback.className = 'quiz-feedback correct';
    } else {
        feedback.innerHTML = `❌ Xato! To\'g\'ri javob: ${q.correct}`;
        feedback.className = 'quiz-feedback wrong';
    }
    
    document.getElementById('checkAnswerBtn').style.display = 'none';
    document.getElementById('nextQuestionBtn').style.display = 'block';
}

// Keyingi savol
function nextQuizQuestion() {
    currentQuizIndex++;
    selectedAnswer = null;
    document.getElementById('checkAnswerBtn').style.display = 'block';
    document.getElementById('nextQuestionBtn').style.display = 'none';
    loadQuizQuestion();
}

// Testni yakunlash
function finishQuiz() {
    totalPoints += currentQuizScore_temp;
    quizScore += currentQuizScore_temp;
    quizAttempts++;
    
    localStorage.setItem(STORAGE_KEYS.POINTS, totalPoints);
    localStorage.setItem(STORAGE_KEYS.QUIZ_SCORE, quizScore);
    localStorage.setItem(STORAGE_KEYS.QUIZ_ATTEMPTS, quizAttempts);
    
    updateStats();
    
    document.getElementById('quizContainer').style.display = 'none';
    document.getElementById('quizResult').style.display = 'block';
    document.getElementById('resultText').innerHTML = `
        Siz ${currentQuizScore_temp} ball toʻpladingiz!<br>
        Jami ${currentQuizScore_temp} / ${currentQuizQuestions.length * 10} ball<br>
        ${currentQuizScore_temp === currentQuizQuestions.length * 10 ? "🎉 Mukammal! Siz ingliz tilini juda yaxshi bilasiz!" : 
          currentQuizScore_temp >= (currentQuizQuestions.length * 7) ? "👍 Yaxshi! Davom eting!" : 
          "💪 Ko'proq mashq qiling! Muvaffaqiyatga erishasiz!"}
    `;
}

// Bugungi so'z
let currentDailyIndex = 0;
function updateDailyWord() {
    const randomWord = allWords[Math.floor(Math.random() * allWords.length)];
    document.getElementById('dailyWord').innerText = randomWord.english;
    document.getElementById('dailyTranslation').innerText = randomWord.uzbek;
    document.getElementById('dailyLevel').innerHTML = `Daraja ${randomWord.level}`;
}

// Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = message;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 3000);
}

// Sahifani o'zgartirish
function changePage(pageId) {
    const pages = ['home', 'levels', 'quiz', 'progress'];
    pages.forEach(page => {
        const pageElement = document.getElementById(`${page}Page`);
        if (pageElement) pageElement.classList.remove('active-page');
    });
    
    document.getElementById(`${pageId}Page`).classList.add('active-page');
    
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.page === pageId) {
            link.classList.add('active');
        }
    });
    
    if (pageId === 'levels') {
        renderLevelsTabs();
        renderWordsByLevel(currentLevel);
    } else if (pageId === 'quiz') {
        // Quiz daraja selectni to'ldirish
        const select = document.getElementById('quizLevelSelect');
        select.innerHTML = '<option value="all">Barcha darajalar</option>' + 
            levels.map(l => `<option value="${l.id}">${l.name}</option>`).join('');
        startQuiz();
    } else if (pageId === 'progress') {
        updateStats();
    }
}

// Progressni tozalash
function resetProgress() {
    if (confirm('Hamma progressni tozalashni xohlaysizmi? Bu amalni qaytarib bo\'lmaydi!')) {
        learnedWordsIds = [];
        totalPoints = 0;
        quizScore = 0;
        quizAttempts = 0;
        completedLevels = [];
        
        localStorage.setItem(STORAGE_KEYS.LEARNED_WORDS, JSON.stringify(learnedWordsIds));
        localStorage.setItem(STORAGE_KEYS.POINTS, totalPoints);
        localStorage.setItem(STORAGE_KEYS.QUIZ_SCORE, quizScore);
        localStorage.setItem(STORAGE_KEYS.QUIZ_ATTEMPTS, quizAttempts);
        localStorage.setItem(STORAGE_KEYS.COMPLETED_LEVELS, JSON.stringify(completedLevels));
        
        allWords.forEach(word => word.learned = false);
        updateStats();
        renderWordsByLevel(currentLevel);
        showNotification('Progress tozalandi!');
    }
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    loadLearnedStatus();
    updateDailyWord();
    updateStats();
    
    // Navigation
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            changePage(link.dataset.page);
        });
    });
    
    // Start learning button
    const startBtn = document.getElementById('startLearningBtn');
    if (startBtn) {
        startBtn.addEventListener('click', () => changePage('levels'));
    }
    
    // Next daily word
    const nextDailyBtn = document.getElementById('nextDailyWord');
    if (nextDailyBtn) {
        nextDailyBtn.addEventListener('click', updateDailyWord);
    }
    
    // Search input
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchTerm = e.target.value.toLowerCase();
            renderWordsByLevel(currentLevel);
        });
    }
    
    // Quiz buttons
    const checkBtn = document.getElementById('checkAnswerBtn');
    if (checkBtn) {
        checkBtn.addEventListener('click', checkQuizAnswer);
    }
    
    const nextBtn = document.getElementById('nextQuestionBtn');
    if (nextBtn) {
        nextBtn.addEventListener('click', nextQuizQuestion);
    }
    
    const restartBtn = document.getElementById('restartQuizBtn');
    if (restartBtn) {
        restartBtn.addEventListener('click', () => {
            startQuiz();
        });
    }
    
    const quizLevelSelect = document.getElementById('quizLevelSelect');
    if (quizLevelSelect) {
        quizLevelSelect.addEventListener('change', () => startQuiz());
    }
    
    // Reset progress
    const resetBtn = document.getElementById('resetProgressBtn');
    if (resetBtn) {
        resetBtn.addEventListener('click', resetProgress);
    }
});