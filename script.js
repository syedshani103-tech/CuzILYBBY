const book = document.getElementById("book");
const pages = document.querySelectorAll(".page");
const cover = document.querySelector(".cover");

let currentPage = 0;

/* OPEN BOOK */
cover.addEventListener("click", () => {
  book.classList.add("open");
});

/* FLIP PAGES */
function nextPage() {
  if (currentPage < pages.length) {
    pages[currentPage].classList.add("flipped");
    currentPage++;
  }
}

function nextPage() {
  if (currentPage < pages.length) {
    pages[currentPage].classList.add("flipped");
    currentPage++;
  }
}

const music = document.getElementById("bg-music");

function toggleMusic() {
  if (music.paused) {
    music.play();
  } else {
    music.pause();
  }
}
