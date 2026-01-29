const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const difficultySelect = document.getElementById("difficulty");
const modeSelect = document.getElementById("mode");

const clickSound = document.getElementById("clickSound");
const winSound = document.getElementById("winSound");
const drawSound = document.getElementById("drawSound");

let board = Array(9).fill("");
let gameOver = false;
let currentPlayer = "X";

const winCombos = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

cells.forEach(cell => {
    cell.addEventListener("click", () => handleMove(cell));
});

function handleMove(cell) {
    const index = cell.dataset.index;
    if (board[index] || gameOver) return;

    clickSound.currentTime = 0;
    clickSound.play();

    board[index] = currentPlayer;
    cell.textContent = currentPlayer;
    cell.classList.add("pop");

    setTimeout(() => cell.classList.remove("pop"), 200);

    if (hasWinner(currentPlayer)) {
        highlightWin(currentPlayer);
        winSound.play();
        return endGame(`🎉 Player ${currentPlayer} wins!`);
    }

    if (isDraw()) {
        drawSound.play();
        return endGame("😐 It's a draw!");
    }

    if (modeSelect.value === "pvp") {
        currentPlayer = currentPlayer === "X" ? "O" : "X";
        statusText.textContent = `Player ${currentPlayer}'s turn`;
    } else {
        currentPlayer = "O";
        setTimeout(aiMove, 400);
    }
}

function aiMove() {
    if (gameOver) return;

    let move;
    const difficulty = difficultySelect.value;

    if (difficulty === "easy") move = randomMove();
    else if (difficulty === "medium") move = Math.random() < 0.5 ? randomMove() : bestMove();
    else move = bestMove();

    board[move] = "O";
    cells[move].textContent = "O";
    cells[move].classList.add("pop");

    if (hasWinner("O")) {
        highlightWin("O");
        winSound.play();
        return endGame("🤖 AI wins!");
    }

    if (isDraw()) {
        drawSound.play();
        return endGame("😐 It's a draw!");
    }

    currentPlayer = "X";
}

function randomMove() {
    const empty = board.map((v,i)=>v===""?i:null).filter(v=>v!==null);
    return empty[Math.floor(Math.random()*empty.length)];
}

function bestMove() {
    let bestScore = -Infinity;
    let move;
    for (let i=0;i<9;i++){
        if(!board[i]){
            board[i]="O";
            let score=minimax(false);
            board[i]="";
            if(score>bestScore){
                bestScore=score;
                move=i;
            }
        }
    }
    return move;
}

function minimax(isMax){
    if(hasWinner("O")) return 1;
    if(hasWinner("X")) return -1;
    if(isDraw()) return 0;

    let best=isMax?-Infinity:Infinity;
    for(let i=0;i<9;i++){
        if(!board[i]){
            board[i]=isMax?"O":"X";
            best=isMax
                ?Math.max(best,minimax(false))
                :Math.min(best,minimax(true));
            board[i]="";
        }
    }
    return best;
}

function hasWinner(player){
    return winCombos.some(combo=>combo.every(i=>board[i]===player));
}

function highlightWin(player){
    winCombos.forEach(combo=>{
        if(combo.every(i=>board[i]===player)){
            combo.forEach(i=>cells[i].classList.add("win"));
        }
    });
}

function isDraw(){
    return board.every(cell=>cell!=="");
}

function endGame(message){
    statusText.textContent = message;
    gameOver = true;
}

function resetGame(){
    board.fill("");
    gameOver=false;
    currentPlayer="X";
    statusText.textContent="";

    cells.forEach(cell=>{
        cell.textContent="";
        cell.classList.remove("win","pop");
        cell.style.background="";
    });
}

function quitGame(){
    alert("Thanks for playing!");
    resetGame();
}

function showHint(){
    if(gameOver||modeSelect.value==="pvp")return;
    const hint=bestMove();
    cells[hint].style.background="#facc15";
    setTimeout(()=>cells[hint].style.background="",600);
}

function difficultyChanged(){
    if(modeSelect.value==="ai") resetGame();
}

function modeChanged(){
    resetGame();
}



