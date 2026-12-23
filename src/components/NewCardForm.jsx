import { useState } from 'react';

const NewCardForm = ({ onCreateCard }) => {
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    onCreateCard({ message });
    setMessage('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Your message goes here :)"
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        maxLength={40}
        required
      />

      <button type="submit">
        Create a New Card
      </button>

      {error && <p className="error-message">{error}</p>}
    </form>
  );
};

export default NewCardForm;