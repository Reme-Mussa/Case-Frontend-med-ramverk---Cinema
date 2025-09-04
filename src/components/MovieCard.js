import React from 'react';

function MovieCard({ movie }) {
	if (!movie) return null;

	const { title, description, posterUrl, rating, duration, genre, year } = movie;

	return (
		<div className="movie-card">
			{posterUrl && (
				<img
					src={posterUrl}
					alt={title || 'Movie poster'}
					className="movie-card__poster"
				/>
			)}
			<div className="movie-card__content">
				<h3 className="movie-card__title">{title}</h3>
				{(genre || year) && (
					<p className="movie-card__meta">
						{genre ? <span className="movie-card__genre">{genre}</span> : null}
						{genre && year ? ' • ' : ''}
						{year ? <span className="movie-card__year">{year}</span> : null}
					</p>
				)}
				{(rating || duration) && (
					<p className="movie-card__meta">
						{rating ? <span className="movie-card__rating">★ {rating}</span> : null}
						{rating && duration ? ' • ' : ''}
						{duration ? <span className="movie-card__duration">{duration} min</span> : null}
					</p>
				)}
				{description ? (
					<p className="movie-card__description">{description}</p>
				) : null}
			</div>
		</div>
	);
}

export default MovieCard;


