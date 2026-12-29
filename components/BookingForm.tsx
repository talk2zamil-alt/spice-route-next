"use client";
import { useState } from "react";
import ButtonLink from "./ButtonLink";
 
const guestOptions = ["1", "2", "3", "4", "5", "6", "7 or more"];
 
// The details that the assistant can fill in for the guest
export type BookingDraft = { date: string; time: string; guests: string };

export default function BookingForm({
  draft,
  paused,
  whatsapp,
}: {
  draft: BookingDraft | null;
  paused: boolean;
  whatsapp: string;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState("");
  const [notes, setNotes] = useState("");
  // Spam trap: guests never see this box, so only bots fill it in
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState("");
  const [whatsappLink, setWhatsappLink] = useState("");
  const [sending, setSending] = useState(false);

  // When the assistant sends new details, put them in the form once.
  // The guest can still change them, and the name and phone stay as they are.
  const [usedDraft, setUsedDraft] = useState(draft);
  if (draft && draft !== usedDraft) {
    setUsedDraft(draft);
    setDate(draft.date);
    setTime(draft.time);
    setGuests(draft.guests);
    setStatus("");
    setWhatsappLink("");
  }
 
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    // Stop the browser from reloading the page
    e.preventDefault();
 
    setSending(true);
    setStatus("Sending your booking...");
    setWhatsappLink("");
 
    // Send the booking to our backend and wait for its answer
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          date,
          time,
          guests,
          notes,
          website,
        }),
      });

      // Too many tries. Check this first, as the firewall may not send JSON
      if (response.status === 429) {
        setStatus(
          "You have tried a few times quickly. Please wait one minute and try again."
        );
        return;
      }

      const result = await response.json();
 
      if (!response.ok) {
        setStatus(result.error);
        return;
      }
      setStatus(result.message);
    } catch {
      setStatus("We could not reach the server. Please try again.");
      return;
    } finally {
      setSending(false);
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
 
    // No number saved by the owner means no WhatsApp button
    if (whatsapp) {
      setWhatsappLink(
        `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`
      );
    }
 
    // Empty the form, so the same booking is not sent twice
    setName("");
    setPhone("");
    setDate("");
    setTime("");
    setGuests("");
    setNotes("");
    setWebsite("");
  }
 
  if (paused) {
    return (
      <section id="reserve" className="section" aria-labelledby="reserve-heading">
        <h2 id="reserve-heading" className="section-title">
          Reserve a Table
        </h2>
        <p>We are not taking online bookings right now. Please check again soon.</p>
      </section>
    );
  }

  return (
    <section id="reserve" className="section" aria-labelledby="reserve-heading">
      <h2 id="reserve-heading" className="section-title">
        Reserve a Table
      </h2>
      <p className="section-note">
        Training project, not a real restaurant. Please use made-up details.
      </p>
      <form
        className="booking-form"
        onSubmit={handleSubmit}
        onChange={() => {
          // The details changed, so the old check no longer counts
          setStatus("");
          setWhatsappLink("");
        }}
      >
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

        {/* Spam trap: off screen, and hidden from screen readers and Tab */}
        <div aria-hidden="true" className="absolute -left-[9999px]">
          <label htmlFor="booking-website">Website</label>
          <input
            id="booking-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>
 
        <button
          type="submit"
          disabled={sending}
          className="hero-btn hero-btn-primary"
        >
          {sending ? "Sending..." : "Request a Booking"}
        </button>
        <p role="status">{status}</p>
        {whatsappLink && (
          <div>
            <ButtonLink href={whatsappLink} variant="primary" newTab>
              Also send on WhatsApp
            </ButtonLink>
          </div>
        )}
        <p className="section-note">
          We save these details in a private database to test this form. The
          WhatsApp message is optional.
        </p>
      </form>
    </section>
  );
}
 