import React, { useState } from 'react';

function BookingForm({ onSubmit }) {
	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
	const [seats, setSeats] = useState(1);
	const [note, setNote] = useState('');

	function handleSubmit(e) {
		e.preventDefault();
		if (typeof onSubmit === 'function') {
			onSubmit({ name, email, seats: Number(seats), note });
		}
	}

	return (
		<form className="booking-form" onSubmit={handleSubmit}>
			<div className="booking-form__field">
				<label htmlFor="name">Name</label>
				<input
					id="name"
					type="text"
					value={name}
					onChange={(e) => setName(e.target.value)}
					placeholder="Your name"
					required
				/>
			</div>

			<div className="booking-form__field">
				<label htmlFor="email">Email</label>
				<input
					id="email"
					type="email"
					value={email}
					onChange={(e) => setEmail(e.target.value)}
					placeholder="you@example.com"
					required
				/>
			</div>

			<div className="booking-form__field">
				<label htmlFor="seats">Seats</label>
				<input
					id="seats"
					type="number"
					min={1}
					max={10}
					value={seats}
					onChange={(e) => setSeats(e.target.value)}
					required
				/>
			</div>

			<div className="booking-form__field">
				<label htmlFor="note">Note (optional)</label>
				<textarea
					id="note"
					rows={3}
					value={note}
					onChange={(e) => setNote(e.target.value)}
					placeholder="Any special requests"
				/>
			</div>

			<div className="booking-form__actions">
				<button type="submit">Book</button>
			</div>
		</form>
	);
}

export default BookingForm;


