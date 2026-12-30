/* =========================================
   MERSAD - DIGITAL SAFETY
   JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // MOBILE MENU
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const navItems = document.querySelectorAll(".nav-link");

    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("show");
        const isOpen = navLinks.classList.contains("show");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "إغلاق القائمة" : "فتح القائمة");
    });

    navItems.forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("show");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "فتح القائمة");
        });
    });


    // =====================================
    // ACTIVE NAVIGATION
    // =====================================

    const sections = document.querySelectorAll("main section[id]");

    function updateActiveLink() {
        let currentSection = "home";

        sections.forEach(function (section) {
            const sectionTop = section.offsetTop - 150;
            const sectionBottom = sectionTop + section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionBottom
            ) {
                currentSection = section.id;
            }
        });

        navItems.forEach(function (link) {
            link.classList.toggle(
                "active",
                link.getAttribute("href") === "#" + currentSection
            );
        });
    }

    window.addEventListener("scroll", updateActiveLink);
    updateActiveLink();


    // =====================================
    // CURRENT YEAR
    // =====================================

    document.getElementById("currentYear").textContent =
        new Date().getFullYear();


    // =====================================
    // BULLYING DETECTOR
    // =====================================

    const bullyText = document.getElementById("bullyText");
    const checkBullying = document.getElementById("checkBullying");
    const bullyResult = document.getElementById("bullyResult");

    const harmfulWords = [
        "غبي",
        "غبيه",
        "فاشل",
        "فاشله",
        "حقير",
        "حقيره",
        "تافه",
        "تافهه",
        "قبيح",
        "قبيحه",
        "اكرهك",
        "مكروه",
        "سخيف",
        "سخيفه",
        "عديم الفائدة",
        "عديم الفايده",
        "يا حيوان",
        "يا كلب",
        "يا حمار",
        "يا فاشل",
        "يا غبي",
        "loser",
        "idiot",
        "stupid",
        "hate you",
        "ugly"
    ];

    function normalizeArabic(text) {
        return text
            .toLowerCase()
            .replace(/[أإآ]/g, "ا")
            .replace(/ة/g, "ه")
            .replace(/ى/g, "ي")
            .replace(/[ًٌٍَُِّْـ]/g, "")
            .replace(/[^\p{L}\p{N}\s]/gu, " ")
            .replace(/\s+/g, " ")
            .trim();
    }

    checkBullying.addEventListener("click", function () {

        const originalText = bullyText.value.trim();

        if (!originalText) {
            showResult(
                bullyResult,
                "warning",
                "⚠️",
                "من فضلك اكتب نصًا أولًا."
            );
            return;
        }

        const text = normalizeArabic(originalText);

        const foundWords = harmfulWords.filter(function (word) {
            const normalizedWord = normalizeArabic(word);
            const escapedWord = normalizedWord.replace(
                /[.*+?^${}()|[\]\\]/g,
                "\\$&"
            );

            const pattern = new RegExp(
                "(^|\\s)" + escapedWord + "(?=\\s|$)",
                "i"
            );

            return pattern.test(text);
        });

        if (foundWords.length > 0) {
            showResult(
                bullyResult,
                "warning",
                "⚠️",
                "تم العثور على كلمات قد تكون مسيئة. راجع النص وتأكد من احترام الآخرين."
            );
        } else {
            showResult(
                bullyResult,
                "success",
                "💜",
                "لم يتم العثور على الكلمات الموجودة في قائمة الفحص. هذا لا يعني بالضرورة أن النص خالٍ من الإساءة."
            );
        }
    });


    // =====================================
    // RESULT DISPLAY
    // =====================================

    function showResult(element, type, icon, message) {
        element.className = "result-box " + type;

        const iconElement = element.querySelector(".result-icon");
        const textElement = element.querySelector("p");

        iconElement.textContent = icon;
        textElement.textContent = message;
    }


    // =====================================
    // PASSWORD CHECKER
    // =====================================

    const passwordInput = document.getElementById("passwordInput");
    const togglePassword = document.getElementById("togglePassword");
    const checkPassword = document.getElementById("checkPassword");

    const strengthBar = document.getElementById("strengthBar");
    const strengthText = document.getElementById("strengthText");

    togglePassword.addEventListener("click", function () {

        const isHidden = passwordInput.type === "password";

        passwordInput.type = isHidden ? "text" : "password";
        togglePassword.textContent = isHidden ? "🙈" : "👁️";
    });

    function evaluatePassword(password) {

        let score = 0;

        if (password.length >= 8) score++;
        if (password.length >= 12) score++;
        if (/[a-z]/.test(password)) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^a-zA-Z0-9]/.test(password)) score++;

        return Math.min(score, 6);
    }

    checkPassword.addEventListener("click", function () {

        const password = passwordInput.value;

        if (!password) {
            strengthText.textContent = "اكتب كلمة مرور تجريبية أولًا.";
            strengthBar.style.width = "0";
            return;
        }

        const score = evaluatePassword(password);
        const percentage = (score / 6) * 100;

        strengthBar.style.width = percentage + "%";

        if (score <= 2) {
            strengthBar.style.background = "#ff718f";
            strengthText.textContent = "ضعيفة: حاول استخدام طول أكبر وتنوع أكثر.";
        } else if (score <= 4) {
            strengthBar.style.background = "#fbbf24";
            strengthText.textContent = "متوسطة: يمكن تحسينها بإضافة تنوع وطول أكبر.";
        } else {
            strengthBar.style.background = "#55e6a5";
            strengthText.textContent = "جيدة وفق المعايير البسيطة المستخدمة في هذا الفحص.";
        }
    });


    // =====================================
    // PASSWORD GENERATOR
    // =====================================

    const generatePassword = document.getElementById("generatePassword");
    const generatedPassword = document.getElementById("generatedPassword");
    const copyPassword = document.getElementById("copyPassword");
    const passwordFeedback = document.getElementById("passwordFeedback");

    function randomIndex(max) {
        if (window.crypto && window.crypto.getRandomValues) {
            const values = new Uint32Array(1);
            const limit = Math.floor(4294967296 / max) * max;

            let value;

            do {
                window.crypto.getRandomValues(values);
                value = values[0];
            } while (value >= limit);

            return value % max;
        }

        return Math.floor(Math.random() * max);
    }

    function generateSecurePassword(length = 16) {

        const characters =
            "abcdefghijklmnopqrstuvwxyz" +
            "ABCDEFGHIJKLMNOPQRSTUVWXYZ" +
            "0123456789" +
            "!@#$%^&*()-_=+";

        let result = "";

        for (let i = 0; i < length; i++) {
            result += characters[randomIndex(characters.length)];
        }

        return result;
    }

    generatePassword.addEventListener("click", function () {

        generatedPassword.value = generateSecurePassword();
        passwordFeedback.textContent =
            "تم إنشاء اقتراح عشوائي. احتفظ به في مدير كلمات مرور موثوق.";
    });

    copyPassword.addEventListener("click", async function () {

        const value = generatedPassword.value;

        if (!value) {
            passwordFeedback.textContent = "أنشئ كلمة مرور أولًا.";
            return;
        }

        try {
            await navigator.clipboard.writeText(value);
            passwordFeedback.textContent = "تم نسخ الاقتراح.";
        } catch (error) {
            generatedPassword.select();

            try {
                document.execCommand("copy");
                passwordFeedback.textContent = "تم نسخ الاقتراح.";
            } catch (copyError) {
                passwordFeedback.textContent =
                    "تعذر النسخ تلقائيًا. يمكنك تحديد النص ونسخه يدويًا.";
            }
        }
    });


    // =====================================
    // FAKE NEWS AWARENESS CHECK
    // =====================================

    const checkNews = document.getElementById("checkNews");
    const newsChecks = document.querySelectorAll(".news-check");
    const newsResult = document.getElementById("newsResult");

    checkNews.addEventListener("click", function () {

        let checkedCount = 0;

        newsChecks.forEach(function (checkbox) {
            if (checkbox.checked) {
                checkedCount++;
            }
        });

        if (checkedCount === 0) {
            showResult(
                newsResult,
                "warning",
                "📰",
                "ابدأ بمراجعة الأسئلة قبل التقييم."
            );
            return;
        }

        if (checkedCount === newsChecks.length) {
            showResult(
                newsResult,
                "success",
                "✅",
                "راجعت جميع خطوات التحقق. تذكّر أن الإجابة عن هذه الأسئلة لا تثبت صحة الخبر وحدها."
            );
        } else {
            showResult(
                newsResult,
                "warning",
                "🔎",
                "راجعت " + checkedCount + " من " + newsChecks.length +
                " خطوات. أكمل مراجعة بقية العناصر قبل مشاركة الخبر."
            );
        }
    });


    // =====================================
    // DIGITAL SAFETY QUIZ
    // =====================================

    const questions = [
        {
            question: "ماذا تفعل إذا تعرضت للتنمر الإلكتروني؟",
            answers: [
                "أرد بالإساءة نفسها",
                "أحتفظ بالأدلة وأبلغ عن الحساب",
                "أنشر بيانات الشخص",
                "أشارك المشكلة مع الجميع"
            ],
            correct: 1,
            explanation: "التصرف الصحيح هو الاحتفاظ بالأدلة وطلب المساعدة والإبلاغ."
        },
        {
            question: "أي كلمة مرور تعد أفضل من حيث التنوع؟",
            answers: [
                "123456",
                "password",
                "Mersad@2026!Safe",
                "11111111"
            ],
            correct: 2,
            explanation: "استخدام أحرف وأرقام ورموز وطول مناسب يجعل كلمة المرور أكثر تنوعًا."
        },
        {
            question: "هل يجب مشاركة كلمة المرور مع الآخرين؟",
            answers: [
                "نعم مع الجميع",
                "نعم مع الأصدقاء",
                "لا، يجب الحفاظ عليها سرية",
                "نشرها على مواقع التواصل"
            ],
            correct: 2,
            explanation: "يجب الحفاظ على سرية كلمات المرور وعدم مشاركتها."
        },
        {
            question: "كيف تتعامل مع خبر غريب على الإنترنت؟",
            answers: [
                "أنشره فورًا",
                "أتحقق من مصادر موثوقة",
                "أصدق العنوان فقط",
                "أرسله للجميع"
            ],
            correct: 1,
            explanation: "التحقق من المصدر ومقارنة المعلومات خطوة أساسية."
        },
        {
            question: "ماذا تعني الخصوصية الرقمية؟",
            answers: [
                "نشر جميع بياناتي",
                "حماية معلوماتي الشخصية",
                "مشاركة كلمة المرور",
                "فتح كل الروابط"
            ],
            correct: 1,
            explanation: "الخصوصية الرقمية تعني حماية بياناتك والتحكم في مشاركتها."
        },
        {
            question: "هل يجب فتح الروابط مجهولة المصدر؟",
            answers: [
                "نعم دائمًا",
                "إذا كان عنوانها جذابًا",
                "لا، يجب التحقق منها أولًا",
                "إرسالها للأصدقاء"
            ],
            correct: 2,
            explanation: "قد تقود الروابط المجهولة إلى مواقع ضارة أو محاولات احتيال."
        },
        {
            question: "ما التصرف المسؤول عند استخدام الذكاء الاصطناعي؟",
            answers: [
                "مشاركة بياناتي السرية",
                "تصديق كل النتائج",
                "مراجعة المعلومات واحترام الخصوصية",
                "استخدامه للإساءة"
            ],
            correct: 2,
            explanation: "استخدم الذكاء الاصطناعي بوعي، وتحقق من المعلومات واحترم الخصوصية."
        },
        {
            question: "ماذا تفعل عند تلقي رسالة تطلب بيانات حسابك؟",
            answers: [
                "أرسل بياناتي فورًا",
                "أتحقق من الجهة ولا أشارك بياناتي",
                "أرسل كلمة المرور",
                "أضغط على كل الروابط"
            ],
            correct: 1,
            explanation: "لا تشارك بيانات حسابك مع جهات غير موثوقة."
        },
        {
            question: "ما فائدة المصادقة الثنائية؟",
            answers: [
                "تقليل حماية الحساب",
                "إضافة طبقة حماية أخرى",
                "نشر البيانات",
                "إلغاء كلمة المرور"
            ],
            correct: 1,
            explanation: "المصادقة الثنائية تضيف خطوة تحقق أخرى لحماية الحساب."
        },
        {
            question: "كيف نجعل الإنترنت مكانًا أفضل؟",
            answers: [
                "احترام الآخرين ونشر الوعي",
                "التنمر والسخرية",
                "نشر الشائعات",
                "انتهاك الخصوصية"
            ],
            correct: 0,
            explanation: "الاحترام والوعي والمسؤولية تجعل البيئة الرقمية أكثر أمانًا."
        }
    ];

    const questionNumber = document.getElementById("questionNumber");
    const quizProgressText = document.getElementById("quizProgressText");
    const quizProgress = document.getElementById("quizProgress");
    const questionText = document.getElementById("questionText");
    const answersContainer = document.getElementById("answers");
    const quizFeedback = document.getElementById("quizFeedback");
    const nextQuestion = document.getElementById("nextQuestion");
    const quizResult = document.getElementById("quizResult");
    const finalScore = document.getElementById("finalScore");
    const finalMessage = document.getElementById("finalMessage");
    const restartQuiz = document.getElementById("restartQuiz");

    let currentQuestion = 0;
    let score = 0;
    let answered = false;

    function loadQuestion() {

        answered = false;

        const item = questions[currentQuestion];

        questionNumber.textContent =
            "السؤال " + (currentQuestion + 1) + " من " + questions.length;

        const percentage =
            ((currentQuestion + 1) / questions.length) * 100;

        quizProgress.style.width = percentage + "%";
        quizProgressText.textContent = Math.round(percentage) + "%";

        questionText.textContent = item.question;
        answersContainer.innerHTML = "";
        quizFeedback.textContent = "";

        nextQuestion.disabled = true;

        item.answers.forEach(function (answer, index) {

            const button = document.createElement("button");

            button.className = "answer-option";
            button.textContent = answer;

            button.addEventListener("click", function () {
                selectAnswer(index);
            });

            answersContainer.appendChild(button);
        });

        nextQuestion.textContent =
            currentQuestion === questions.length - 1
                ? "عرض النتيجة 🏆"
                : "السؤال التالي ←";
    }

    function selectAnswer(selectedIndex) {

        if (answered) return;

        answered = true;

        const item = questions[currentQuestion];
        const buttons = answersContainer.querySelectorAll("button");

        buttons.forEach(function (button, index) {

            button.disabled = true;

            if (index === item.correct) {
                button.classList.add("correct");
            }

            if (
                index === selectedIndex &&
                selectedIndex !== item.correct
            ) {
                button.classList.add("wrong");
            }
        });

        if (selectedIndex === item.correct) {
            score++;
            quizFeedback.textContent = "إجابة صحيحة! 💜 " + item.explanation;
        } else {
            quizFeedback.textContent = "ليست الإجابة الصحيحة. " + item.explanation;
        }

        nextQuestion.disabled = false;
    }

    function showFinalResult() {

        document.getElementById("questionNumber").style.display = "none";
        document.querySelector(".quiz-top").style.display = "none";
        document.querySelector(".progress-track").style.display = "none";
        questionText.style.display = "none";
        answersContainer.style.display = "none";
        quizFeedback.style.display = "none";
        nextQuestion.style.display = "none";

        quizResult.classList.remove("hidden");

        finalScore.textContent =
            "حصلت على " + score + " من " + questions.length + " إجابات صحيحة.";

        if (score >= 9) {
            finalMessage.textContent =
                "ممتاز! لديك وعي رائع بأساسيات الأمان الرقمي. 🏆";
        } else if (score >= 6) {
            finalMessage.textContent =
                "أحسنت! لديك معرفة جيدة، واصل التعلم والتطوير. 💜";
        } else {
            finalMessage.textContent =
                "يمكنك تحسين معرفتك بمراجعة أقسام التوعية في مِرْصاد. 🌱";
        }
    }

    nextQuestion.addEventListener("click", function () {

        if (!answered) return;

        if (currentQuestion < questions.length - 1) {
            currentQuestion++;
            loadQuestion();
        } else {
            showFinalResult();
        }
    });

    function restartQuizGame() {

        currentQuestion = 0;
        score = 0;
        answered = false;

        document.getElementById("questionNumber").style.display = "";
        document.querySelector(".quiz-top").style.display = "";
        document.querySelector(".progress-track").style.display = "";
        questionText.style.display = "";
        answersContainer.style.display = "";
        quizFeedback.style.display = "";
        nextQuestion.style.display = "";

        quizResult.classList.add("hidden");

        loadQuestion();
    }

    restartQuiz.addEventListener("click", restartQuizGame);

    loadQuestion();

});
