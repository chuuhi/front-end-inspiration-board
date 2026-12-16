import { useState, useEffect } from 'react';
import './App.css';
import api from './api';
import BoardList from './components/BoardList';
import NewBoardForm from './components/NewBoardForm';

// Connects the board components and manages shared state.
const App = () => {
  const [boards, setBoards] = useState([]);
  const [selectedBoard, setSelectedBoard] = useState(null);
  const [isBoardFormVisible, setIsBoardFormVisible] = useState(false);

  // Gets all boards from the backend when the page loads
  // and saves the response data in state.
  useEffect(() => {
    api.get('/board')
      .then(response => {
        setBoards(response.data);
      })
      .catch(error => {
        console.log(error);
      });
  }, []);

  // Updates the selected board when the user clicks on it.
  const onBoardSelect = (board) => {
    setSelectedBoard(board);
  };

  // Shows the form if it is hidden.
  // Hides the form if it is already open.
  const toggleBoardForm = () => {
    setIsBoardFormVisible(!isBoardFormVisible);
  };

// Sends the new board to the backend.
// Gets the updated list of boards after a successful POST request.
const createNewBoard = (newBoard) => {
  api.post('/board', newBoard)
    .then(() => {
      return api.get('/board');
    })
    .then(response => {
      setBoards(response.data);
    })
    .catch(error => {
      console.log(error);
    });
};
  return (
    <div>
      <h1>Inspiration Board</h1>

      <BoardList
        boardsData={boards}
        onBoardSelect={onBoardSelect}
      />
      {/* Shows or hides the new board form when the user clicks the button.
          Displays the form only when it is visible. */}
      <button onClick={toggleBoardForm}>
        {isBoardFormVisible ? 'Hide Form' : 'New Board'}
      </button>

      {isBoardFormVisible && (
        <NewBoardForm createNewBoard={createNewBoard} />
      )}
      {selectedBoard && (
        <h2>{selectedBoard.title}</h2>
      )}
    </div>
  );
};

export default App;