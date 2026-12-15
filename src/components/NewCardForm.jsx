const NewCardForm = ({ onCreateCard }) => {
  return (
    <form>
      <input
        type="text"
        placeholder="Your message goes here :)"
      />

      <button type="submit">
        Create a New Card
      </button>
    </form>
  );
};

export default NewCardForm;
