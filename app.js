const createGame = () => {
  let board = [
    ["", "", ""],
    ["", "", ""],
    ["", "", ""],
  ];

  const markerOne = "O";
  const markerTwo = "X";

  let lastTurn = "";
  let turnCounter = 0;
  let hasWinner = false;

  const getBoard = () => {
    return board;
  };

  const resetGame = () => {
    board = [
      ["", "", ""],
      ["", "", ""],
      ["", "", ""],
    ];
    lastTurn = "";
    turnCounter = 0;
    hasWinner = false;
  };

  const thisTurnMarker = () => {
    if (lastTurn === markerTwo || lastTurn === "") {
      return markerOne;
    }

    return markerTwo;
  };

  const placeMarker = (marker, row, col) => {
    if (board[row][col] === "") {
      board[row][col] = marker;
      lastTurn = marker;
      turnCounter++;
    }
  };

  const checkWin = (marker) => {
    // check diagonal
    // 0,0 1,1 2,2
    // 0,2 1,1 2,0
    if (
      (board[0][0] === marker &&
        board[1][1] === marker &&
        board[2][2] === marker) ||
      (board[0][2] === marker &&
        board[1][1] === marker &&
        board[2][0] === marker)
    )
      return true;

    for (let num = 0; num <= 2; num++) {
      // check column
      if (
        board[0][num] === marker &&
        board[1][num] === marker &&
        board[2][num] === marker
      )
        return true;

      // check row
      if (
        board[num][0] === marker &&
        board[num][1] === marker &&
        board[num][2] === marker
      )
        return true;
    }
    return false;
  };

  const getHasWinner = () => {
    return hasWinner;
  };

  const updateHasWinner = (value) => {
    hasWinner = value;
  };

  const checkDraw = () => {
    if (!hasWinner && turnCounter === 9) {
      return true;
    }
    return false;
  };

  const runConsole = () => {
    while (!hasWinner) {
      console.log(getBoard());
      const marker = thisTurnMarker();
      const position = prompt(
        `Choose position (row, column) ofr maker '${marker}'`
      )
        .trim()
        .split(",");
      const row = Number(position[0]);
      const col = Number(position[1]);
      placeMarker(marker, row, col);
      console.log("Before update: " + hasWinner);
      console.log(`Marker ${marker} win? ${checkWin(marker)}`);
      updateHasWinner(checkWin(marker));
      console.log("After update: " + hasWinner);
      if (checkDraw()) break;
    }
  };

  return {
    getBoard,
    resetGame,
    thisTurnMarker,
    placeMarker,
    checkWin,
    checkDraw,
    updateHasWinner,
    getHasWinner,
    runConsole,
  };
};

const render = (game) => {
  const inputPlayerOne = document.querySelector("#player-one-name");
  const inputPlayerTwo = document.querySelector("#player-two-name");
  const startBtn = document.querySelector("#start-game");
  const restartBtn = document.querySelector("#restart-game");
  const board = document.querySelector(".board");
  let playerOne = "";
  let playerTwo = "";
  let gameOn = false;
  let gameResult = "";

  const gameOnRender = (gameOn) => {
    const rows = document.querySelectorAll(".row");
    if (gameOn) {
      startBtn.disabled = true;
      restartBtn.disabled = false;
      inputPlayerOne.disabled = true;
      inputPlayerTwo.disabled = true;

      for (const row of rows) {
        for (const child of row.childNodes) {
          if (child.tagName === "DIV") {
            child.style.backgroundColor = "white";
          }
        }
      }
    } else {
      startBtn.disabled = false;
      restartBtn.disabled = true;
      inputPlayerOne.disabled = false;
      inputPlayerTwo.disabled = false;
      for (const row of rows) {
        for (const child of row.childNodes) {
          if (child.tagName === "DIV") {
            child.style.backgroundColor = "grey";
            child.textContent = "";
          }
        }
      }
    }
  };

  const boardRender = (row, col) => {
    const gridMarker = game.getBoard()[row][col];
    const gridDiv = `#row-${row} .col-${col}`;
    const grid = document.querySelector(gridDiv);
    grid.textContent = gridMarker;
    console.log(`placed marker at ${gridDiv}`);
  };

  const gameResultRender = (result) => {
    const resultNode = document.querySelector(".result");
    resultNode.textContent = result;
  };

  const getPlayerNameByMarker = (marker) => {
    if (marker === "O") return playerOne;
    return playerTwo;
  };

  const gameResultUpdate = (marker, hasWinner) => {
    if (hasWinner) {
      const winner = getPlayerNameByMarker(marker);
      return `Player ${winner} won!`;
    }
    let gameDraw = game.checkDraw();
    if (gameDraw) return `Game draw!`;

    return "";
  };

  startBtn.addEventListener("click", () => {
    playerOne = inputPlayerOne.value;
    playerTwo = inputPlayerTwo.value;
    gameOn = true;
    gameOnRender(gameOn);
  });

  restartBtn.addEventListener("click", () => {
    gameOn = false;
    gameOnRender(gameOn);
    gameResultRender("");
    game.resetGame();
  });

  board.addEventListener("click", (e) => {
    console.log("gameOn: " + gameOn);
    console.log("hasWinner: " + game.getHasWinner());
    if (gameOn && !game.getHasWinner()) {
      let col = parseInt(e.target.className.split("-")[1]);
      let row = parseInt(e.target.parentNode.id.split("-")[1]);
      let marker = game.thisTurnMarker();
      game.placeMarker(marker, row, col);
      boardRender(row, col);

      game.updateHasWinner(game.checkWin(marker));
      gameResult = gameResultUpdate(marker, game.checkWin(marker));
      console.log(gameResult);
      if (gameResult !== "") {
        gameResultRender(gameResult);
      }
    }
  });
};

render(createGame());
