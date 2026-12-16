import { useState, useEffect } from 'react';
import './App.css';
import axios from 'axios';
import api from './api';
import BoardList from './components/BoardList';
import NewBoardForm from './components/NewBoardForm';
import CardList from './components/CardList';
import NewCardForm from './components/NewCardForm';

const GET_PRESIGNED_URL = 'REPLACE WITH LAMBDA FUNCTION URL';

// Connects the board components and manages shared state.
const App = () => {
  const [boards, setBoards] = useState([]);
  const [selectedBoard, setSelectedBoard] = useState(null);
  const [isBoardFormVisible, setIsBoardFormVisible] = useState(false);

  const [cards, setCards] = useState([]);

  // Image uploader state
  const [fileToUpload, setFileToUpload] = useState(null);
  const [status, setStatus] = useState('idle');

  // Gets all boards when the page loads.
  useEffect(() => {
    api.get('/boards')
      .then(response => {
        setBoards(response.data);
      })
      .catch(error => {
        console.log(error);
      });
  }, []);

  // Gets cards whenever the selected board changes.
  useEffect(() => {
    if (!selectedBoard) {
      setCards([]);
      return;
    }

    api.get(`/boards/${selectedBoard.board_id}/cards`)
      .then(response => {
        setCards(response.data);
      })
      .catch(error => {
        console.log(error);
      });
  }, [selectedBoard]);

  // Updates the selected board when the user clicks on it.
  const onBoardSelect = (board) => {
    setSelectedBoard(board);
  };

  // Shows or hides the new board form.
  const toggleBoardForm = () => {
    setIsBoardFormVisible(!isBoardFormVisible);
  };

  // Creates a new board and refreshes the board list.
  const createNewBoard = (newBoard) => {
    api.post('/boards', newBoard)
      .then(() => {
        return api.get('/boards');
      })
      .then(response => {
        setBoards(response.data);
      })
      .catch(error => {
        console.log(error);
      });
  };

  // Adds one like to a card.
  const handleLike = (cardId) => {
    api.put(`/cards/${cardId}/like`)
      .then(response => {
        setCards(currentCards =>
          currentCards.map(card =>
            card.card_id === cardId ? response.data : card
          )
        );
      })
      .catch(error => {
        console.log(error);
      });
  };

  // Deletes a card.
  const handleDelete = (cardId) => {
    api.delete(`/cards/${cardId}`)
      .then(() => {
        setCards(currentCards =>
          currentCards.filter(card => card.card_id !== cardId)
        );
      })
      .catch(error => {
        console.log(error);
      });
  };

  // Creates a new card for the selected board.
  const createNewCard = (newCard) => {
    api.post(`/boards/${selectedBoard.board_id}/cards`, newCard)
      .then(response => {
        setCards(currentCards => [...currentCards, response.data]);
      })
      .catch(error => {
        console.log(error);
      });
  };

  // Handles selecting an image file.
  const handleChange = (event) => {
    setFileToUpload(event.target.files[0]);
  };

  // Creates the file input.
  const makeControlledInput = (inputName) => {
    return (
      <input
        onChange={handleChange}
        type="file"
        accept="image/jpeg"
        id={`input-${inputName}`}
        name={inputName}
      />
    );
  };

  // Uploads an image using a presigned URL.
  const handleSubmit = (event) => {
    event.preventDefault();

    if (!fileToUpload) return;

    setStatus('uploading');

    axios.get(`${GET_PRESIGNED_URL}?key=${fileToUpload.name}`)
      .then(response => {
        const UPLOAD_URL = response.data.presigned_url;

        return axios.put(UPLOAD_URL, fileToUpload, {
          headers: { 'Content-Type': 'image/jpeg' }
        });
      })
      .then(() => setStatus('success'))
      .catch(error => {
        console.log(error);
        setStatus('error');
      });
  };

  return (
    <>
      <h1>Inspiration Board</h1>

      <BoardList
        boardsData={boards}
        onBoardSelect={onBoardSelect}
      />

      <button onClick={toggleBoardForm}>
        {isBoardFormVisible ? 'Hide Form' : 'New Board'}
      </button>

      {isBoardFormVisible && (
        <NewBoardForm createNewBoard={createNewBoard} />
      )}

      {selectedBoard && (
        <>
          <h2>{selectedBoard.title}</h2>

          <NewCardForm onCreateCard={createNewCard} />

          <CardList
            cards={cards}
            onLike={handleLike}
            onDelete={handleDelete}
          />
        </>
      )}

      <h2>Image Uploader</h2>

      <form id="upload-form" onSubmit={handleSubmit}>
        <div id="buttons-container">
          <div>
            <label htmlFor="input-fileInput">Upload File: </label>
            {makeControlledInput('fileInput')}
          </div>

          <div>
            <button className="form-button" type="submit">
              Upload File
            </button>
          </div>
        </div>

        {status === 'uploading' && (
          <p className="status-message uploading">
            Uploading...
          </p>
        )}

        {status === 'success' && (
          <p className="status-message success">
            Upload successful!
          </p>
        )}

        {status === 'error' && (
          <p className="status-message error">
            Upload failed. Please try again.
          </p>
        )}
      </form>
    </>
  );
};

export default App;