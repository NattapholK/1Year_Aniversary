// --- Intro Logic ---
const introContainer = document.getElementById('intro-container');
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const noBtnContainer = document.querySelector('.intro-buttons');

// Move the 'No' button on mouseover
noBtn.addEventListener('mouseover', () => {
    const containerRect = noBtnContainer.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();

    const newTop = Math.random() * (containerRect.height - btnRect.height);
    const newLeft = Math.random() * (containerRect.width - btnRect.width);

    noBtn.style.top = `${newTop}px`;
    noBtn.style.left = `${newLeft}px`;
});

// Transition from Intro to Login screen
yesBtn.addEventListener('click', () => {
    introContainer.style.opacity = '0';
    setTimeout(() => {
        introContainer.classList.add('hidden');
        loginContainer.classList.remove('hidden');
    }, 700); // Match CSS transition time
});


// --- General Element Selection ---
const loginContainer = document.getElementById('login-container');
const mainContent = document.getElementById('main-content');
const passwordInput = document.getElementById('password-input');
const errorMessage = document.getElementById('error-message');
const hintText = document.getElementById('hint-text');


// --- Login Logic ---
function checkPassword() {
    if (passwordInput.value.trim() === '0808') {
        loginContainer.classList.add('hidden');
        mainContent.classList.remove('hidden');
    } else {
        errorMessage.classList.remove('hidden');
        setTimeout(() => {
            errorMessage.classList.add('hidden');
        }, 2000);
    }
}

function showHint() {
    hintText.classList.remove('hidden');
}

// Allow pressing 'Enter' to submit password
passwordInput.addEventListener('keyup', function (event) {
    if (event.key === 'Enter') {
        checkPassword();
    }
});


// --- Book Logic & Element Selection ---
const book = document.getElementById("book");
const papers = document.querySelectorAll('.paper');
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

let currentLocation = 0;
const numOfPapers = papers.length;
const maxLocation = numOfPapers + 1;

prevBtn.addEventListener("click", goPrevPage);
nextBtn.addEventListener("click", goNextPage);


function openBook() {
    book.style.transform = "translateX(50%)";
    prevBtn.style.transform = "translateX(-220px)";
    nextBtn.style.transform = "translateX(220px)";
}

function closeBook(isAtBeginning) {
    const transformValue = isAtBeginning ? "translateX(0%)" : "translateX(100%)";
    book.style.transform = transformValue;
    prevBtn.style.transform = "translateX(0px)";
    nextBtn.style.transform = "translateX(0px)";
}

function goNextPage() {
    if (currentLocation < maxLocation) {
        switch (currentLocation) {
            case 0:
                openBook();
                papers[0].classList.add("flipped");
                papers[0].style.zIndex = 1;
                break;
            case 1:
            case 2:
            case 3: // Logic for flipping inner pages
                papers[currentLocation - 1].style.zIndex = currentLocation;
                papers[currentLocation].classList.add("flipped");
                break;
            case numOfPapers: // Logic for flipping the last paper (now paper #4)
                papers[numOfPapers - 1].classList.add("flipped");
                papers[numOfPapers - 1].style.zIndex = numOfPapers;
                closeBook(false);
                break;
            default:
                break;
        }
        currentLocation++;
    }
}

function goPrevPage() {
    if (currentLocation > 0) {
        currentLocation--;
        switch (currentLocation) {
            case 0:
                closeBook(true);
                papers[0].classList.remove("flipped");
                papers[0].style.zIndex = numOfPapers; // Reset cover's z-index
                break;
            case 1:
            case 2:
            case 3: // Logic for un-flipping inner pages
                papers[currentLocation - 1].classList.remove("flipped");
                papers[currentLocation - 1].style.zIndex = numOfPapers - currentLocation + 1;
                break;
            case numOfPapers:
                openBook();
                papers[numOfPapers - 1].classList.remove("flipped");
                papers[numOfPapers - 1].style.zIndex = 1;
                break;
            default:
                break;
        }
    }
}