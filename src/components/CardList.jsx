import { useState } from 'react';
import Card from './Card.jsx';

const CardList = ({ cards, onLike, onDelete }) => {
  const [sortBy, setSortBy] = useState('newest');

  const sortedCards = [...cards].sort((a, b) => {
    if (sortBy === 'likes') {
      return b.likes_count - a.likes_count;
    }

    return b.card_id - a.card_id;
  });

  return (
    <div className="card-list">
      <div className="sort-buttons">
        <button onClick={() => setSortBy('newest')}>
          Newest
        </button>

        <button onClick={() => setSortBy('likes')}>
          Most Likes
        </button>
      </div>

      {sortedCards.map((card) => (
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