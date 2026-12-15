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