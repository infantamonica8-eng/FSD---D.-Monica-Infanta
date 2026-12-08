
// Get both pages

const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");

// Get buttons

const academicBtn = document.getElementById("academicBtn");
const homeBtn = document.getElementById("homeBtn");

// Open Academic Page

academicBtn.addEventListener("click", function() {

    page1.classList.remove("active");
    page2.classList.add("active");

    window.scrollTo(0, 0);

});

// Back to Portfolio Page

homeBtn.addEventListener("click", function() {

    page2.classList.remove("active");
    page1.classList.add("active");

    window.scrollTo(0, 0);

});

console.log("Student Portfolio Loaded Successfully!");
