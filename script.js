// ========================================
// CLASS SELECTION
// ========================================

const classCards = document.querySelectorAll(".class-card");

const selectedClass = document.getElementById("selected-class");

const subjectContainer = document.getElementById("subject-container");


// ========================================
// SUBJECT LIST
// ========================================

const subjects = [
    "📐 Maths",
    "🔬 Science",
    "📖 English",
    "🇮🇳 Hindi",
    "🌍 Social Science"
];


// ========================================
// CLASS BUTTON CLICK
// ========================================

classCards.forEach(function (card) {

    card.addEventListener("click", function () {

        const className = card.textContent;

        selectedClass.textContent =
            className + " - Subjects";

        subjectContainer.innerHTML = "";


        subjects.forEach(function (subject) {

            const button =
                document.createElement("button");

            button.className = "subject-card";

            button.textContent = subject;


            button.addEventListener("click", function () {

                showBooks(className, subject);

            });


            subjectContainer.appendChild(button);

        });


        document
            .getElementById("subjects")
            .scrollIntoView({
                behavior: "smooth"
            });

    });

});


// ========================================
// SHOW BOOKS
// ========================================

function showBooks(className, subject) {

    const bookTitle =
        document.getElementById("selected-subject");

    const bookContainer =
        document.getElementById("book-container");

    let books = [];


    // ========================================
    // SUBJECT BOOKS
    // ========================================

    switch (subject) {

        case "📐 Maths":

            books = [
                "📘 Mathematics Textbook",
                "📗 Mathematics Practice Book",
                "📙 Mathematics Reference Book"
            ];

            break;


        case "🔬 Science":

            books = [
                "🔬 Science Textbook",
                "🧪 Science Practice Book",
                "📗 Science Reference Book"
            ];

            break;


        case "📖 English":

            books = [
                "📖 English Textbook",
                "📕 English Grammar",
                "📘 English Practice Book"
            ];

            break;


        case "🇮🇳 Hindi":

            books = [
                "📕 Hindi Textbook",
                "📗 Hindi Vyakaran",
                "📘 Hindi Practice Book"
            ];

            break;


        case "🌍 Social Science":

            books = [
                "🌍 History Book",
                "🗺️ Geography Book",
                "🏛️ Civics Book"
            ];

            break;


        default:

            books = [
                "📚 Book 1",
                "📚 Book 2",
                "📚 Book 3"
            ];
    }


    bookTitle.textContent =
        className + " - " + subject + " Books";

    bookContainer.innerHTML = "";


    // ========================================
    // CREATE BOOK CARDS
    // ========================================

    books.forEach(function (book) {

        const bookCard =
            document.createElement("div");

        bookCard.className = "book-card";


        bookCard.innerHTML = `
            <h3>${book}</h3>

            <p>${className}</p>

            <button class="read-button">
                View Chapters
            </button>
        `;


        const readButton =
            bookCard.querySelector(".read-button");


        readButton.addEventListener("click", function () {

            showChapters(className, subject, book);

        });


        bookContainer.appendChild(bookCard);

    });


    document
        .getElementById("books")
        .scrollIntoView({
            behavior: "smooth"
        });

}


// ========================================
// SHOW CHAPTERS
// ========================================

function showChapters(className, subject, book) {

    const chapterTitle =
        document.getElementById("chapter-title");

    const chapterContainer =
        document.getElementById("chapter-container");


    // ========================================
    // TEMPORARY CHAPTERS
    // ========================================

    let chapters = [];


    if (subject === "📐 Maths") {

        chapters = [
            "Chapter 1 - Real Numbers",
            "Chapter 2 - Polynomials",
            "Chapter 3 - Pair of Linear Equations",
            "Chapter 4 - Quadratic Equations",
            "Chapter 5 - Arithmetic Progressions"
        ];

    }

    else if (subject === "🔬 Science") {

        chapters = [
            "Chapter 1 - Chemical Reactions",
            "Chapter 2 - Acids, Bases and Salts",
            "Chapter 3 - Metals and Non-metals",
            "Chapter 4 - Carbon Compounds",
            "Chapter 5 - Life Processes"
        ];

    }

    else if (subject === "📖 English") {

        chapters = [
            "Chapter 1 - Introduction",
            "Chapter 2 - Literature",
            "Chapter 3 - Grammar",
            "Chapter 4 - Writing Skills",
            "Chapter 5 - Reading Skills"
        ];

    }

    else if (subject === "🇮🇳 Hindi") {

        chapters = [
            "Chapter 1 - पाठ 1",
            "Chapter 2 - पाठ 2",
            "Chapter 3 - पाठ 3",
            "Chapter 4 - व्याकरण",
            "Chapter 5 - लेखन"
        ];

    }

    else if (subject === "🌍 Social Science") {

        chapters = [
            "Chapter 1 - History",
            "Chapter 2 - Geography",
            "Chapter 3 - Political Science",
            "Chapter 4 - Economics",
            "Chapter 5 - Resources"
        ];

    }

    else {

        chapters = [
            "Chapter 1",
            "Chapter 2",
            "Chapter 3"
        ];

    }


    chapterTitle.textContent =
        book + " - Chapters";


    chapterContainer.innerHTML = "";


    // ========================================
    // CREATE CHAPTER CARDS
    // ========================================

    chapters.forEach(function (chapter, index) {

        const chapterCard =
            document.createElement("div");

        chapterCard.className =
            "chapter-card";


        chapterCard.innerHTML = `
            <h3>📖 ${chapter}</h3>

            <button class="chapter-read-button">
                Read Chapter
            </button>
        `;


        const chapterButton =
            chapterCard.querySelector(
                ".chapter-read-button"
            );


        chapterButton.addEventListener(
            "click",
            function () {

                openChapter(
                    className,
                    subject,
                    book,
                    chapter,
                    index + 1
                );

            }
        );


        chapterContainer.appendChild(
            chapterCard
        );

    });


    document
        .getElementById("chapters")
        .scrollIntoView({
            behavior: "smooth"
        });

}


// ========================================
// OPEN CHAPTER
// ========================================

function openChapter(
    className,
    subject,
    book,
    chapter,
    chapterNumber
) {

    const readerTitle =
        document.getElementById("reader-title");

    const readerInfo =
        document.getElementById("reader-info");

    const pdfViewer =
        document.getElementById("pdf-viewer");


    readerTitle.textContent =
        chapter;


    readerInfo.textContent =
        className +
        " • " +
        subject +
        " • " +
        book;


    // TEST PDF
    pdfViewer.src =
        "pdfs/maths-class-10.pdf";


    document
        .getElementById("reader")
        .scrollIntoView({
            behavior: "smooth"
        });

}


// ========================================
// BACK TO BOOKS
// ========================================

const backToBooks =
    document.getElementById("back-to-books");


backToBooks.addEventListener(
    "click",
    function () {

        document
            .getElementById("books")
            .scrollIntoView({
                behavior: "smooth"
            });

    }
);