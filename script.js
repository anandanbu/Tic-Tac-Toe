// Select the elements we need to manipulate
const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');
const resetButton = document.getElementById('reset-btn');

let currentPlayer = 'X'; // X always starts first
let gameBoard = ['', '', '', '', '', '', '', '', '']; // Empty game board
let isGameActive = true; // Keep track if the game is still active

// Function to handle cell clicks
function handleCellClick(event) {
  const cellIndex = event.target.id.split('-')[1]; // Get the index of the clicked cell

  // If the cell is already taken or the game is not active, do nothing
  if (gameBoard[cellIndex] !== '' || !isGameActive) return;

  // Update the game board with the current player's symbol
  gameBoard[cellIndex] = currentPlayer;
  event.target.textContent = currentPlayer;

  // Assign the class to the cell for styling
  event.target.classList.add(currentPlayer.toLowerCase());

  // Check if there's a winner
  if (checkWinner()) {
    statusText.textContent = `Player ${currentPlayer} wins!`;
    isGameActive = false;
    return;
  }

  // Check for a draw (no more empty cells)
  if (!gameBoard.includes('')) {
    statusText.textContent = "It's a draw!";
    isGameActive = false;
    return;
  }

  // Switch the turn to the other player
  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  statusText.textContent = `Player ${currentPlayer}'s turn`;
}

// Function to check for a winner
function checkWinner() {
  const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (const combination of winningCombinations) {
    const [a, b, c] = combination;
    if (gameBoard[a] && gameBoard[a] === gameBoard[b] && gameBoard[a] === gameBoard[c]) {
      return true;
    }
  }

  return false;
}

// Function to reset the game
function resetGame() {
  gameBoard = ['', '', '', '', '', '', '', '', ''];
  isGameActive = true;
  currentPlayer = 'X';
  statusText.textContent = "Player X's turn";

  // Clear the board
  cells.forEach(cell => {
    cell.textContent = '';
    cell.classList.remove('x', 'o');
  });
}

// Add event listeners for the cells
cells.forEach(cell => {
  cell.addEventListener('click', handleCellClick);
});

// Reset button event listener
resetButton.addEventListener('click', resetGame);
