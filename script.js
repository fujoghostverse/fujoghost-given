/* =========================================
   GIVEN NIGHT — FUJOGHOST (FLU KADIKÖY)
   15 Soruluk Given Quiz Motoru
   ========================================= */

const QUESTIONS = [
    // Kolay — Isınma (1–4)
    {
        id: 1,
        section: "KOLAY — ISINMA (1–4)",
        text: "Mafuyu'nun Yuki'den kalan gitarının gerçek dünyadaki model karşılığı hangisidir?",
        options: [
            { key: "A", text: "Fender Stratocaster" },
            { key: "B", text: "Gibson Les Paul" },
            { key: "C", text: "Gibson ES-330" },
            { key: "D", text: "Gibson ES-335" }
        ],
        correct: "C"
    },
    {
        id: 2,
        section: "KOLAY — ISINMA (1–4)",
        text: "Akihiko, üniversitede hangi enstrüman üzerine eğitim almaktadır?",
        options: [
            { key: "A", text: "Kontrbas" },
            { key: "B", text: "Viyolonsel" },
            { key: "C", text: "Piyano" },
            { key: "D", text: "Keman" }
        ],
        correct: "D"
    },
    {
        id: 3,
        section: "KOLAY — ISINMA (1–4)",
        text: "Ritsuka, okul merdivenlerinde uyuyan Mafuyu ile karşılaştığında aralarındaki iletişimi başlatan olay nedir?",
        options: [
            { key: "A", text: "Mafuyu'yu Haruki ve Akihiko ile tanıştırması" },
            { key: "B", text: "Mafuyu'nun paslanmış ve kopmuş gitar tellerini değiştirip akordunu yapması" },
            { key: "C", text: "Mafuyu'dan şarkı sözlerini tamamlamasını istemesi" },
            { key: "D", text: "Ona kendi elektro gitarını ödünç vermesi" }
        ],
        correct: "B"
    },
    {
        id: 4,
        section: "KOLAY — ISINMA (1–4)",
        text: "Mafuyu gruba katılmadan önce Ritsuka, Haruki ve Akihiko'nun kurduğu grubun adı neydi?",
        options: [
            { key: "A", text: "Kizuna" },
            { key: "B", text: "syh" },
            { key: "C", text: "The Seasons" },
            { key: "D", text: "Fuyu no Hanashi" }
        ],
        correct: "C"
    },

    // Orta — Seri ve Müzik Detayları (5–10)
    {
        id: 5,
        section: "ORTA — SERİ VE MÜZİK DETAYLARI (5–10)",
        text: "Given grubunun adı nasıl ortaya çıkmıştır?",
        options: [
            { key: "A", text: "İlk konser verdikleri mekânın isminden" },
            { key: "B", text: "Haruki'nin önerdiği bir müzik teriminden" },
            { key: "C", text: "Mafuyu'nun gitarındaki etiketten" },
            { key: "D", text: "Mafuyu'nun önerdiği \"Give\" kelimesi ile eski grubun \"Seasons\" adının birleşmesinden" }
        ],
        correct: "D"
    },
    {
        id: 6,
        section: "ORTA — SERİ VE MÜZİK DETAYLARI (5–10)",
        text: "Fuyu no Hanashi'nin temel melodisinin hikâye içindeki ilk kaynağı nedir?",
        options: [
            { key: "A", text: "Akihiko'nun keman provası" },
            { key: "B", text: "Mafuyu'nun Yuki'ye mırıldandığı melodi" },
            { key: "C", text: "Okul zilinin melodisi" },
            { key: "D", text: "Haruki'nin bas gitar solosu" }
        ],
        correct: "B"
    },
    {
        id: 7,
        section: "ORTA — SERİ VE MÜZİK DETAYLARI (5–10)",
        text: "syh grubunun adı nereden gelmektedir?",
        options: [
            { key: "A", text: "Shizusumi, Yuki ve Hiiragi'nin isimlerinden" },
            { key: "B", text: "\"Sing Your Heart\" ifadesinden" },
            { key: "C", text: "İlk sahne aldıkları stüdyodan" },
            { key: "D", text: "Sato, Yagi ve Haruki'nin isimlerinden" }
        ],
        correct: "A"
    },
    {
        id: 8,
        section: "ORTA — SERİ VE MÜZİK DETAYLARI (5–10)",
        text: "Ugetsu Murata hakkında hangi bilgi doğrudur?",
        options: [
            { key: "A", text: "Mafuyu'nun lisedeki müzik öğretmenidir." },
            { key: "B", text: "Given grubunun vokalistidir." },
            { key: "C", text: "Uluslararası tanınan bir kemancıdır ve Akihiko ile geçmişte romantik bir ilişkisi olmuştur." },
            { key: "D", text: "syh grubunun bateristidir." }
        ],
        correct: "C"
    },
    {
        id: 9,
        section: "ORTA — SERİ VE MÜZİK DETAYLARI (5–10)",
        text: "Given grubu, müzik festivali seçmelerindeki canlı performansında hangi şarkıyı seslendirmiştir?",
        options: [
            { key: "A", text: "Kizuato" },
            { key: "B", text: "Yorugaakeru" },
            { key: "C", text: "Marutsuke" },
            { key: "D", text: "Fuyu no Hanashi" }
        ],
        correct: "B"
    },
    {
        id: 10,
        section: "ORTA — SERİ VE MÜZİK DETAYLARI (5–10)",
        text: "Haruki Nakayama hakkında hangi bilgi doğrudur?",
        options: [
            { key: "A", text: "Hukuk öğrencisidir ve bateristtir." },
            { key: "B", text: "Mimarlık öğrencisidir ve vokalisttir." },
            { key: "C", text: "Lisans öğrencisidir ve gitaristtir." },
            { key: "D", text: "Üniversite yüksek lisans öğrencisidir ve bas gitar çalar." }
        ],
        correct: "D"
    },

    // Zor — Gerçek Fan Seviyesi (11–15)
    {
        id: 11,
        section: "ZOR — GERÇEK FAN SEVİYESİ (11–15)",
        text: "Ritsuka'nın ablası Yayoi, hikâyenin başında kime karşı platonik bir ilgi duymaktadır?",
        options: [
            { key: "A", text: "Ugetsu'ya" },
            { key: "B", text: "Haruki'ye" },
            { key: "C", text: "Akihiko'ya" },
            { key: "D", text: "Hiiragi'ye" }
        ],
        correct: "C"
    },
    {
        id: 12,
        section: "ZOR — GERÇEK FAN SEVİYESİ (11–15)",
        text: "Ugetsu'nun Akihiko'dan ayrılma kararının arkasındaki temel neden nedir?",
        options: [
            { key: "A", text: "Akihiko ile birbirlerini boğduklarını ve bu ilişkinin müzikte özgür olmasını engellediğini fark etmesi" },
            { key: "B", text: "Akihiko'nun kemanı tamamen bırakması" },
            { key: "C", text: "Haruki'nin ilişkilerine müdahale etmesi" },
            { key: "D", text: "Yurt dışına taşınmaya karar vermesi" }
        ],
        correct: "A"
    },
    {
        id: 13,
        section: "ZOR — GERÇEK FAN SEVİYESİ (11–15)",
        text: "Mafuyu'nun Pomeranian cinsi köpeğinin adı nedir?",
        options: [
            { key: "A", text: "Hachi" },
            { key: "B", text: "Shiro" },
            { key: "C", text: "Tama" },
            { key: "D", text: "Kedama" }
        ],
        correct: "D"
    },
    {
        id: 14,
        section: "ZOR — GERÇEK FAN SEVİYESİ (11–15)",
        text: "Given TV animesinin açılış şarkısı (OP) hangisidir?",
        options: [
            { key: "A", text: "Marutsuke" },
            { key: "B", text: "Kizuato" },
            { key: "C", text: "Hetakuso" },
            { key: "D", text: "Yorugaakeru" }
        ],
        correct: "B"
    },
    {
        id: 15,
        section: "ZOR — GERÇEK FAN SEVİYESİ (11–15)",
        text: "Ritsuka, syh grubuna destek gitaristi olarak katıldığı süreçte Yuki'nin yarım bıraktığı hangi şarkıyı tamamlar?",
        options: [
            { key: "A", text: "Fuyu no Hanashi" },
            { key: "B", text: "Stage Kara Kimi e" },
            { key: "C", text: "Umi e" },
            { key: "D", text: "Bokura dake no Shudaika" }
        ],
        correct: "C"
    }
];

const homeSection = document.getElementById("home-section");
const quizSection = document.getElementById("quiz-section");
const resultSection = document.getElementById("result-section");

const startQuizBtn = document.getElementById("start-quiz-btn");
const restartBtn = document.getElementById("restart-btn");
const homeBtn = document.getElementById("home-btn");

const sectionLabel = document.getElementById("section-label");
const questionCounter = document.getElementById("question-counter");
const progressFill = document.getElementById("progress-fill");
const questionText = document.getElementById("question-text");
const optionsList = document.getElementById("options-list");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

const scoreBadge = document.getElementById("score-badge");
const resultRank = document.getElementById("result-rank");
const resultSummary = document.getElementById("result-summary");
const answerReviewList = document.getElementById("answer-review-list");

let currentIndex = 0;
let selectedAnswers = Array(QUESTIONS.length).fill(null);

function getScoreFeedback(score) {
    if (score === 15) {
        return {
            rank: "Kusursuz Performans · 15 / 15",
            summary: "Hiç fire vermeden tüm soruları doğru bildin! Given evrenine, şarkılara ve sahne ayrıntılarına tam anlamıyla hâkimsin."
        };
    }
    if (score >= 12) {
        return {
            rank: "Sıkı Bir Dinleyici",
            summary: "Yalnızca birkaç ince ayrıntıda takıldın; sıkı bir Given dinleyicisi ve seriyi yakından takip eden biri olduğun çok belli."
        };
    }
    if (score >= 9) {
        return {
            rank: "Sağlam Aşinalık",
            summary: "Hikâyenin akışını ve önemli parçaları iyi hatırlıyorsun. Birkaç küçük detayı daha yakaladığında zirveye çok yaklaşırsın."
        };
    }
    if (score >= 6) {
        return {
            rank: "Daha Yolun Başındasın",
            summary: "Bazı noktaları yakalamışsın ama henüz yolun başındasın. Şarkılar ve sahnelerle biraz daha vakit geçirdikçe çok daha fazlasını hatırlayacaksın."
        };
    }
    return {
        rank: "Animeyi Yeniden İzlemeye Ne Dersin?",
        summary: "Bu sefer biraz geride kalmış olabilir; kulaklığı takıp Given animeyi ve şarkılarını baştan bir kez daha izlemeye ne dersin?"
    };
}

function renderQuestion(index) {
    const q = QUESTIONS[index];
    if (!q) return;

    sectionLabel.textContent = q.section;
    questionCounter.textContent = `Soru ${index + 1} / ${QUESTIONS.length}`;
    progressFill.style.width = `${((index + 1) / QUESTIONS.length) * 100}%`;
    questionText.textContent = `${q.id}. ${q.text}`;
    optionsList.innerHTML = "";

    const currentAnswer = selectedAnswers[index];

    q.options.forEach((opt) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn";
        btn.setAttribute("role", "radio");
        btn.setAttribute("aria-checked", String(currentAnswer === opt.key));

        if (currentAnswer === opt.key) {
            btn.classList.add("is-selected");
        }

        const keyEl = document.createElement("span");
        keyEl.className = "option-key";
        keyEl.textContent = opt.key;

        const textEl = document.createElement("span");
        textEl.textContent = opt.text;

        btn.appendChild(keyEl);
        btn.appendChild(textEl);

        btn.addEventListener("click", () => {
            selectedAnswers[index] = opt.key;
            renderQuestion(index);
        });

        optionsList.appendChild(btn);
    });

    prevBtn.disabled = index === 0;
    nextBtn.disabled = currentAnswer === null;
    nextBtn.textContent = index === QUESTIONS.length - 1 ? "SONUCU GÖR" : "SONRAKİ SORU";
}

function renderAnswerReview() {
    answerReviewList.innerHTML = "";

    QUESTIONS.forEach((q, idx) => {
        const userKey = selectedAnswers[idx];
        const isCorrect = userKey === q.correct;
        const correctOpt = q.options.find((o) => o.key === q.correct);
        const userOpt = q.options.find((o) => o.key === userKey);

        const item = document.createElement("div");
        item.className = `review-item ${isCorrect ? "is-correct" : "is-wrong"}`;

        item.innerHTML = `
            <div><strong>${q.id}.</strong> ${q.text}</div>
            <div>Senin cevabın: <strong>${userKey || "-"}</strong> ${userOpt ? `(${userOpt.text})` : ""}</div>
            <div>Doğru cevap: <strong>${q.correct}</strong> (${correctOpt ? correctOpt.text : ""})</div>
        `;

        answerReviewList.appendChild(item);
    });
}

function renderResult() {
    const score = QUESTIONS.reduce((acc, q, idx) => {
        return acc + (selectedAnswers[idx] === q.correct ? 1 : 0);
    }, 0);

    const feedback = getScoreFeedback(score);

    scoreBadge.textContent = `${score} / ${QUESTIONS.length}`;
    resultRank.textContent = feedback.rank;
    resultSummary.textContent = feedback.summary;

    renderAnswerReview();

    quizSection.hidden = true;
    resultSection.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function startQuiz() {
    currentIndex = 0;
    selectedAnswers = Array(QUESTIONS.length).fill(null);
    homeSection.hidden = true;
    resultSection.hidden = true;
    quizSection.hidden = false;
    renderQuestion(currentIndex);
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function goHome() {
    quizSection.hidden = true;
    resultSection.hidden = true;
    homeSection.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
}

startQuizBtn.addEventListener("click", startQuiz);
restartBtn.addEventListener("click", startQuiz);
homeBtn.addEventListener("click", goHome);

prevBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
        currentIndex -= 1;
        renderQuestion(currentIndex);
    }
});

nextBtn.addEventListener("click", () => {
    if (selectedAnswers[currentIndex] === null) return;

    if (currentIndex < QUESTIONS.length - 1) {
        currentIndex += 1;
        renderQuestion(currentIndex);
    } else {
        renderResult();
    }
});

const exitQuizBtn = document.getElementById("exit-quiz-btn");
exitQuizBtn.addEventListener("click", goHome);