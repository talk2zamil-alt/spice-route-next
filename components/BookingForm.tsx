"use client";
import { useState } from "react";

// Placeholder, not a real number. Never commit a real one here.
const restaurantWhatsApp = "2340000000000";
const guestOptions = ["1", "2", "3", "4", "5", "6", "7 or more"];

export default function BookingForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState("");
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    // Stop the browser from reloading the page
    e.preventDefault();

    // Keep only the digits, then check the length
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 14) {
      setStatus("Please enter a valid phone number.");
      return;
    }

    // Compare with the start of today in the guest's local time.
    // Without "T00:00", JavaScript would read the date as UTC.
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);
    if (new Date(`${date}T00:00`) < startOfToday) {
      setStatus("Please choose today or a later date.");
      return;
    }

    // A note with only spaces counts as empty
    const trimmedNotes = notes.trim();

    const message =
      "Hello Spice Route Kitchen, I would like to book a table.\n" +
      `Name: ${name}\n` +
      `Phone: ${phone}\n` +
      `Date: ${date}\n` +
      `Time: ${time}\n` +
      `Guests: ${guests}` +
      (trimmedNotes ? `\nNotes: ${trimmedNotes}` : "");

    setStatus("Opening WhatsApp with your details...");
    window.open(
      `https://wa.me/${restaurantWhatsApp}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener"
    );
  }

  return (
    <section id="reserve" className="section" aria-labelledby="reserve-heading">
      <h2 id="reserve-heading" className="section-title">
        Reserve a Table
      </h2>
      <p className="section-note">
        Training project: this form does not make real bookings yet.
      </p>
      <form className="booking-form" onSubmit={handleSubmit}>
        <label htmlFor="guest-name">Your name</label>
        <input
          id="guest-name"
          name="name"
          autoComplete="name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label htmlFor="guest-phone">Phone number</label>
        <input
          id="guest-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <label htmlFor="booking-date">Date</label>
        <input
          id="booking-date"
          name="date"
          type="date"
          required
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <label htmlFor="booking-time">Time</label>
        <input
          id="booking-time"
          name="time"
          type="time"
          required
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />

        <label htmlFor="party-size">Number of guests</label>
        <select
          id="party-size"
          name="guests"
          required
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
        >
          <option value="">Choose</option>
          {guestOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>

        <label htmlFor="booking-notes">Notes (optional)</label>
        <textarea
          id="booking-notes"
          name="notes"
          rows={3}
          maxLength={200}
          aria-describedby="notes-left"
          placeholder="Allergies or a special occasion"
          className="rounded-xl border border-line bg-surface px-4 py-3 scheme-dark"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
        <p id="notes-left" className="section-note">
          {200 - notes.length} characters left
        </p>

        <button type="submit" className="hero-btn hero-btn-primary">
          Send Booking on WhatsApp
        </button>
        <p role="status">{status}</p>
        <p className="section-note">
          Your details go into a WhatsApp message for you to review and send.
          This website does not store them.
        </p>
      </form>
    </section>
  );
}
