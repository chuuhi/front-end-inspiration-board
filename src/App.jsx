import { useState, useEffect } from 'react';
import './App.css';
import api from './api';
import BoardList from './components/BoardList';
import NewBoardForm from './components/NewBoardForm';
import CardList from './components/CardList';
import NewCardForm from './components/NewCardForm';
import ImageUploader from './components/ImageUploader';

function App() {
  const [boards, setBoards] = useState([]);
  const [selectedBoard, setSelectedBoard] = useState(null);
  const [isBoardFormVisible, setIsBoardFormVisible] = useState(false);
  const [cards, setCards] = useState([]);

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

  const onBoardSelect = (board) => {
    setSelectedBoard(board);
  };

  const toggleBoardForm = () => {
    setIsBoardFormVisible(!isBoardFormVisible);
  };

  const createNewBoard = (newBoard) => {
    api.post('/boards', newBoard)
      .then(() => api.get('/boards'))
      .then(response => {
        setBoards(response.data);
      })
      .catch(error => {
        console.log(error);
      });
  };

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

  const createNewCard = (newCard) => {
    api.post(`/boards/${selectedBoard.board_id}/cards`, newCard)
      .then(response => {
        setCards(currentCards => [...currentCards, response.data]);
      })
      .catch(error => {
        console.log(error);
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

      <ImageUploader />
    </>
  );
}

export default App;
