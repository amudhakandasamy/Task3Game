// Image file paths (from the images folder)
const imagePaths = [
  'assests/a.png',
  'assests/b.png',
  'assests/c.png',
  'assests/d.png',
  'assests/e.png',
  'assests/f.png',
  'assests/g.png',
  'assests/h.png'
];

let firstCard = null;
let secondCard = null;
let lockBoard = false;

const gameBoard = document.getElementById('gameBoard');
const restartBtn = document.getElementById('restartBtn');

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function createBoard() {
  const doubledImages = [...imagePaths, ...imagePaths];
  const shuffled = shuffle(doubledImages);
  gameBoard.innerHTML = '';

  shuffled.forEach(imgSrc => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.innerHTML = `
      <div class="front"><img src="${imgSrc}" alt="card image"></div>
      <div class="back"></div>
    `;
    card.addEventListener('click', () => flipCard(card, imgSrc));
    gameBoard.appendChild(card);
  });
}

function flipCard(card, imgSrc) {
  if (lockBoard || card.classList.contains('flipped')) return;

  card.classList.add('flipped');

  if (!firstCard) {
    firstCard = { card, imgSrc };
  } else {
    secondCard = { card, imgSrc };
    checkMatch();
  }
  
}

function checkMatch() {
  if (firstCard.imgSrc === secondCard.imgSrc) {
    firstCard = null;
    secondCard = null;
  } else {
    lockBoard = true;
    setTimeout(() => {
      firstCard.card.classList.remove('flipped');
      secondCard.card.classList.remove('flipped');
      firstCard = null;
      secondCard = null;
      lockBoard = false;
    }, 1000);
  }

}

function restartGame() {
  firstCard = null;
  secondCard = null;
  lockBoard = false;
  createBoard();
}

restartBtn.addEventListener('click', restartGame);

// Initialize the game
createBoard();
