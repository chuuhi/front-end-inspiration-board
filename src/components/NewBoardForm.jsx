import { useState } from 'react';

// Allows the user to enter a title and owner.
const NewBoardForm = ({ createNewBoard }) => {
    const [title, setTitle] = useState('');
    const [owner, setOwner] = useState('');
    const [error, setError] = useState('');

    // Checks the title and owner before creating a new board.
    // If either field is empty or contains only spaces,
    // shows an error message and stops the function.
    // Otherwise, clears the error and sends the data to the parent.

    const handleSubmit = (event) => {
        event.preventDefault();

        if (!title.trim() || !owner.trim()) {
            setError('Please fill in both fields.');
            return;
        }

        setError('');
        createNewBoard({ title, owner });
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Create a New Board</h2>

            <label>Title</label>
            <input
                type="text"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
            />

            <label>Owner</label>
            <input
                type="text"
                value={owner}
                onChange={(event) => setOwner(event.target.value)}
            />

            {/*Display error message only when there is an error. */}
            {error && <p role="alert">{error}</p>}

            <button type="submit">Create Board</button>
        </form>
    );
};

export default NewBoardForm;