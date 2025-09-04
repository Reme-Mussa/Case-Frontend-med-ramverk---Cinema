import React from 'react';

function ShowCard({ show }) {
	if (!show) return null;

	const { time, screen, language, format, availableSeats, price } = show;

	return (
		<div className="show-card">
			<div className="show-card__row">
				<strong className="show-card__time">{time}</strong>
				<span className="show-card__screen">Screen: {screen}</span>
			</div>
			<div className="show-card__row">
				{language ? <span className="show-card__language">{language}</span> : null}
				{format ? <span className="show-card__format">{format}</span> : null}
			</div>
			<div className="show-card__row">
				<span className="show-card__seats">Seats: {availableSeats}</span>
				{price ? <span className="show-card__price">{price} SEK</span> : null}
			</div>
		</div>
	);
}

export default ShowCard;


