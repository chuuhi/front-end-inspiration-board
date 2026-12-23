import Board from './Board';

// Gets a list of all boards through props and displays them.
const BoardList = ({ boardsData, onBoardSelect }) => {
    return (
        <div>
            {boardsData.map((board) => (
                <Board
                    key={board.board_id}
                    board={board}
                    onBoardSelect={onBoardSelect}
                />
            ))}
        </div>
    );
};

export default BoardList;