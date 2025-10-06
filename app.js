function createGame() {
    const board = [["","",""],["","",""],["","",""]]

    const placeMarker = (marker, row, col) => {
        board[row][col] = marker;
    }
    
    const checkWin = (marker) => {
        // check row
        if (board.some([marker, marker, marker])) return true;

        // check column        
    }
}