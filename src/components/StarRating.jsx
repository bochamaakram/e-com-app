
import React, { useState } from 'react';

const StarRating = ({ initialRating = 0, onRatingChange, readOnly = false }) => {
    const [rating, setRating] = useState(initialRating);
    const [hover, setHover] = useState(0);

    React.useEffect(() => {
        setRating(initialRating);
    }, [initialRating]);

    const handleRatingClick = (newRating) => {
        if (!readOnly) {
            setRating(newRating);
            if (onRatingChange) {
                onRatingChange(newRating);
            }
        }
    };

    return (
        <div className="star-rating">
            {[...Array(5)].map((_, index) => {
                const starValue = index + 1;
                const isFilled = (hover || rating) >= starValue;
                const isHalf = !isFilled && (hover || rating) >= starValue - 0.5; // Simple logic for now, though hover is usually integer

                return (
                    <button
                        type="button"
                        key={index}
                        className={`star-button ${readOnly ? 'readonly' : ''}`}
                        onClick={() => handleRatingClick(starValue)}
                        onMouseEnter={() => !readOnly && setHover(starValue)}
                        onMouseLeave={() => !readOnly && setHover(0)}
                        style={{
                            backgroundColor: 'transparent',
                            border: 'none',
                            cursor: readOnly ? 'default' : 'pointer',
                            outline: 'none',
                            padding: '0 2px',
                            fontSize: '24px',
                            color: isFilled ? '#ffa41c' : '#ccc' // Amazon-ish yellow/orange
                        }}
                    >
                        <span className="star">★</span>
                    </button>
                );
            })}
        </div>
    );
};

export default StarRating;
