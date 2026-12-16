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
import { useState, useEffect } from 'react'
import './App.css'
import axios from 'axios'
import api from './api';

const GET_PRESIGNED_URL = 'REPLACE WITH LAMBDA FUNCTION URL'

function App() {
  const [boards, setBoards] = useState([])
  const [selectedBoard, setSelectedBoard] = useState(null);
  const [cards, setCards] = useState([]);

  const [fileToUpload, setFileToUpload] = useState(null);
  const [status, setStatus] = useState('idle'); // 'idle' | 'uploading' | 'success' | 'error'

  useEffect(() => {
    api.get('/boards')
    .then(response => {
      setBoards(response.data);
    })
    .catch(error => {
      console.log(error);
    });
  }, []);

  const handleChange = (event) => {
    setFileToUpload(event.target.files[0]);
  };

  const makeControlledInput = (inputName) => {
    return <input
      onChange={handleChange}
      type='file'
      accept='image/jpeg'
      id={`input-${inputName}`}
      name={inputName}
    />;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!fileToUpload) return;

    setStatus('uploading');
    axios.get(`${GET_PRESIGNED_URL}?key=${fileToUpload.name}`)
      .then(response => {
        const UPLOAD_URL = response.data.presigned_url;
        axios.put(UPLOAD_URL, fileToUpload, {
          headers: { 'Content-Type': 'image/jpeg' }
        })
          .then(() => setStatus('success'))
          .catch(error => {
            console.log(error);
            setStatus('error');
          });
      })
      .catch(error => {
        console.log(error);
        setStatus('error');
      });
  };

  return (
    <>
      <h1>Inspiration Board</h1>

      <div className='board-list'>
        {boards.map((board) => (
          <button
          key={board.board_id}
          onClick={() => setSelectedBoard(board)}
          >
            {board.title}
          </button>
        ))}
      </div>
      <h1>Image Uploader</h1>
      <form
        id='upload-form'
        onSubmit={handleSubmit}
      >
        <div id='buttons-container'>
          <div>
            <label htmlFor='input-fileInput'>Upload File: </label>
            { makeControlledInput('fileInput') }
          </div>
          <div>
            <button className='form-button'>Upload File</button>
          </div>
        </div>
        { status === 'uploading' && <p className='status-message uploading'>Uploading...</p> }
        { status === 'success' && <p className='status-message success'>Upload successful!</p> }
        { status === 'error' && <p className='status-message error'>Upload failed. Please try again.</p> }
      </form>
    </>
  )
}

export default App
