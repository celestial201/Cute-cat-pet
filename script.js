let pet = document.getElementById("pet");
let statusText = document.getElementById("status");
let gameArea = document.getElementById("gameArea");
let startBtn = document.getElementById("startBtn");

function animatePet() {
  pet.style.transform = "scale(1.2)";
  setTimeout(() => {
    pet.style.transform = "scale(1)";
  }, 300);
}

function startGame() {
  startBtn.style.display = "none";
  gameArea.style.display = "block";
  statusText.textContent = "Yay! Your pet is here 🐱";
}

function resetGif(newSrc) {
  pet.style.opacity = "0"; // fade out
  setTimeout(() => {
    pet.src = newSrc;
    pet.style.opacity = "1"; // fade in
  }, 200);
}

function feedPet() {
  resetGif("images/cat_eating.gif");
  statusText.textContent = "Yummy! Thanks for the food 🍓";
  animatePet();
}

function playPet() {
  resetGif("images/cat_playing.gif");
  statusText.textContent = "Yay! That was fun 🎉";
  animatePet();
}

function sleepPet() {
  resetGif("images/cat_sleeping.gif");
  statusText.textContent = "Shhh... your pet is sleeping 💤";
  animatePet();
}
