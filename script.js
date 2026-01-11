const question = document.querySelector(".question");
const gif = document.querySelector(".gif");
const yesBtn = document.querySelector(".yes-btn");
const noBtn = document.querySelector(".no-btn");

yesBtn.addEventListener("click", () => {
  question.innerHTML = "I knew it! 😂";
  gif.src = "https://media.tenor.com/OtR5vp1C3QcAAAAe/fb-f-band-i-gdown.png";
});

function moveButton() {
  // Switch to absolute only when they try to touch/hover
  noBtn.style.position = "absolute";

  const btnRect = noBtn.getBoundingClientRect();

  // padding so button doesn't hide behind screen edges
  const padding = 30;
  const maxX = window.innerWidth - btnRect.width - padding;
  const maxY = window.innerHeight - btnRect.height - padding;

  const randomX = Math.max(padding, Math.floor(Math.random() * maxX));
  const randomY = Math.max(padding, Math.floor(Math.random() * maxY));

  noBtn.style.left = randomX + "px";
  noBtn.style.top = randomY + "px";
}

// Works for mouse users
noBtn.addEventListener("mouseover", moveButton);

// Works for mobile users
noBtn.addEventListener("touchstart", (e) => {
  e.preventDefault(); // Stop the click from happening
  moveButton();
});
