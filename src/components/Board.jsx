// Shows a single board and lets the user select it. When user clicks, we pass the board to the parent.
const Board = ({ board, onBoardSelect }) => {
    return (
        <button onClick={() => onBoardSelect(board)}>
            {board.title}
        </button>
    );
};

export default Board;