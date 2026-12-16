import Card from './Card.jsx';

const CardList = ({ cards, onLike, onDelete }) => {
  return (
    <div className="card-list">
      {cards.map((card) => (
        <Card
          key={card.card_id}
          card={card}
          onLike={onLike}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default CardList;
