// Leen Aljammaz - CV
// This file does three things:
// 1) changes the page between English and Arabic
// 2) changes the page between light mode and dark mode
// 3) shows the details of a skill when I click it

var lang = "en";        // the language that is on the page now
var isDark = false;     // true when the page is in dark mode
var currentSkill = -1;  // the skill that is open (-1 means none)

// All the texts of the page in English.
// The number of each text is the number in the id of the element: t0, t1, t2 ...
var english = [
    "LEEN ALJAMMAZ",                                   // t0
    "Senior Computer Science Student",                 // t1
    "Email",                                           // t2
    "Phone",                                           // t3
    "LinkedIn",                                        // t4
    "Location",                                        // t5
    "Shaqra, SA",                                      // t6
    "Profile",                                         // t7
    "Motivated Computer Science student with a strong foundation in technology and a growing interest in various IT fields. I am passionate about technology, eager to learn, and I work well within a team. I am looking for a Co-op training opportunity to gain hands-on industry experience, develop practical skills, and contribute to real-world projects.",  // t8
    "Education",                                       // t9
    "Bachelor of Science in Computer Science",         // t10
    "Shaqra University, Saudi Arabia",                 // t11
    "2024 – present",                                  // t12
    "Languages",                                       // t13
    "Arabic",                                          // t14
    "English",                                         // t15
    "Skills",                                          // t16
    "Projects",                                        // t17
    "Fake Reviews Detection",                          // t18
    "A web application that classifies English hotel reviews as genuine or fake using machine learning (TF-IDF with Logistic Regression, Naive Bayes and Linear SVM).",  // t19
    "Recommendation Planner",                          // t20
    "A recipe recommendation AI system that suggests the top 3 recipes based on the available ingredients and dietary preferences.",  // t21
    "Certificates",                                    // t22
    "Click a certificate to open it",                  // t23
    "© 2026 Leen Aljammaz"                             // t24
];

// All the texts of the page in Arabic (same order as the English array)
var arabic = [
    "لين الجماز",                                      // t0
    "طالبة علوم حاسب في السنة الأخيرة",                // t1
    "الإيميل",                                         // t2
    "الجوال",                                          // t3
    "لينكدإن",                                         // t4
    "الموقع",                                          // t5
    "شقراء، السعودية",                                // t6
    "نبذة عني",                                        // t7
    "طالبة علوم حاسب مجتهدة، لديّ أساس قوي في التقنية واهتمام متزايد بمجالات تقنية المعلومات المختلفة. أحب التقنية وأحب التعلم، وأعمل بشكل جيد ضمن فريق. أبحث عن فرصة تدريب تعاوني (Co-op) لاكتساب خبرة عملية، وتطوير مهاراتي، والمشاركة في مشاريع حقيقية.",  // t8
    "التعليم",                                         // t9
    "بكالوريوس العلوم في علوم الحاسب",                 // t10
    "جامعة شقراء، السعودية",                           // t11
    "2024 – الآن",                                     // t12
    "اللغات",                                          // t13
    "العربية",                                         // t14
    "الإنجليزية",                                      // t15
    "المهارات",                                        // t16
    "المشاريع",                                        // t17
    "كشف التقييمات المزيفة",                           // t18
    "تطبيق ويب يصنّف تقييمات الفنادق الإنجليزية إلى حقيقية أو مزيفة باستخدام تعلّم الآلة (TF-IDF مع Logistic Regression و Naive Bayes و Linear SVM).",  // t19
    "مخطط التوصيات",                                   // t20
    "نظام ذكاء اصطناعي لتوصية الوصفات، يقترح أفضل 3 وصفات بناءً على المكونات المتوفرة والتفضيلات الغذائية.",  // t21
    "الشهادات",                                        // t22
    "اضغطي على الشهادة لفتحها",                        // t23
    "© 2026 لين الجماز"                                // t24
];

// The names of the 8 skill buttons
var skillNamesEn = ["Programming", "Web Development", "Databases", "Microsoft Office",
                    "UI/UX Design", "Testing", "Tools", "Soft Skills"];
var skillNamesAr = ["البرمجة", "تطوير الويب", "قواعد البيانات", "مايكروسوفت أوفيس",
                    "تصميم UI/UX", "الاختبار", "الأدوات", "المهارات الشخصية"];

// The details of each skill
var skillInfoEn = [
    "Python, Java, JavaScript and Flutter.",
    "HTML and CSS for building and styling web pages.",
    "MySQL and Firebase.",
    "Word, Excel, PowerPoint and Power BI.",
    "Designing clear and easy-to-use interfaces.",
    "Automation, integration and unit testing.",
    "GitHub and Netlify.",
    "Analytical thinking and problem solving, communication, teamwork, leadership, time management, adaptability and fast learning."
];
var skillInfoAr = [
    "Python و Java و JavaScript و Flutter.",
    "HTML و CSS لبناء صفحات الويب وتنسيقها.",
    "MySQL و Firebase.",
    "Word و Excel و PowerPoint و Power BI.",
    "تصميم واجهات واضحة وسهلة الاستخدام.",
    "الاختبار الآلي واختبار التكامل واختبار الوحدة.",
    "GitHub و Netlify.",
    "التفكير التحليلي وحل المشكلات، التواصل، العمل الجماعي، القيادة، إدارة الوقت، التكيّف وسرعة التعلم."
];

// The sentence that shows before any skill is clicked
var hintEn = "Click a skill to see details";
var hintAr = "اضغطي على مهارة لرؤية التفاصيل";


// ---------- gives the body its classes: "arabic" and/or "dark" ----------
function setBodyClass() {
    var c = "";
    if (lang == "ar") {
        c = c + "arabic ";
    }
    if (isDark == true) {
        c = c + "dark";
    }
    document.body.className = c;
}


// ---------- 1) change the language ----------
function changeLanguage() {
    var texts;
    var names;

    if (lang == "en") {
        lang = "ar";
        texts = arabic;
        names = skillNamesAr;
        document.body.dir = "rtl";            // Arabic is written from right to left
        document.getElementById("langBtn").innerHTML = "English";
    }
    else {
        lang = "en";
        texts = english;
        names = skillNamesEn;
        document.body.dir = "ltr";
        document.getElementById("langBtn").innerHTML = "العربية";
    }
    setBodyClass();
    setModeText();

    // put every text in its place
    for (var i = 0; i < texts.length; i++) {
        document.getElementById("t" + i).innerHTML = texts[i];
    }

    // put the names on the skill buttons
    for (var j = 0; j < names.length; j++) {
        document.getElementById("chip" + j).innerHTML = names[j];
    }

    // the skill box: show the open skill, or the hint if no skill is open
    if (currentSkill == -1) {
        if (lang == "en") {
            document.getElementById("skillInfo").innerHTML = hintEn;
        }
        else {
            document.getElementById("skillInfo").innerHTML = hintAr;
        }
    }
    else {
        showSkill(currentSkill);
    }
}


// ---------- 2) light mode / dark mode ----------
// the button shows the mode you will GET when you click it
function setModeText() {
    var t;
    if (isDark == false) {
        if (lang == "en") {
            t = "Dark";
        }
        else {
            t = "داكن";
        }
    }
    else {
        if (lang == "en") {
            t = "Light";
        }
        else {
            t = "فاتح";
        }
    }
    document.getElementById("modeBtn").innerHTML = t;
}

function changeMode() {
    if (isDark == false) {
        isDark = true;
    }
    else {
        isDark = false;
    }
    setBodyClass();
    setModeText();
}


// ---------- 3) show the details of a skill ----------
function showSkill(n) {
    currentSkill = n;

    if (lang == "en") {
        document.getElementById("skillInfo").innerHTML = skillInfoEn[n];
    }
    else {
        document.getElementById("skillInfo").innerHTML = skillInfoAr[n];
    }

    // the clicked button gets the class "chipOn" (dark color), the others stay normal
    for (var i = 0; i < 8; i++) {
        if (i == n) {
            document.getElementById("chip" + i).className = "chip chipOn";
        }
        else {
            document.getElementById("chip" + i).className = "chip";
        }
    }
}
