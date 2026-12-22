import { useState } from 'react';

const NewCardForm = ({ onCreateCard }) => {
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedMessage = message.trim();

    if (!trimmedMessage) {
      setError('Please enter a message.');
      return;
    }

    if (trimmedMessage.length > 40) {
      setError('Message must be 40 characters or fewer.');
      return;
    }

    setError('');
    onCreateCard({ message: trimmedMessage });
    setMessage('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Your message goes here :)"
        value={message}
        onChange={(event) => {
          setMessage(event.target.value);
          setError('');
        }}
      />

      <button type="submit">
        Create a New Card
      </button>

      {error && <p className="error-message">{error}</p>}
    </form>
  );
};

export default NewCardForm;
