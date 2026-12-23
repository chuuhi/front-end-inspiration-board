const Card = ({ card, onLike, onDelete }) => {
    return (
        <div
            className="card"
            style={
                card.image_url
                    ? { backgroundImage: `url(${card.image_url})` }
                    : {}
            }
        >
            <p>{card.message}</p>

            <div className="card-actions">
                <button onClick={() => onLike(card.card_id)}>
                    +1 ({card.likes_count})
                </button>

                <button onClick={() => onDelete(card.card_id)}>
                    Delete
                </button>
            </div>
        </div>
    );
};

export default Card;