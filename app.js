function createGame() {
  const board = [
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
  }

  const thisTurnMarker = () => {
    if (lastTurn === markerTwo || lastTurn === "") {
      return markerOne;
    }

    return markerTwo;
  };

  const placeMarker = (marker, row, col) => {
    if (board[row][col] === "") {
      board[row][col] = marker;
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

  const checkDraw = () => {
    if (!hasWinner && turnCounter === 9) {
      return true;
    }
    return false;
  };
  
  return {getBoard, thisTurnMarker, placeMarker, checkWin, checkDraw}
}
