import { createClient } from "@supabase/supabase-js";
 
export async function GET() {
  return Response.json({ message: "The Spice Route kitchen is awake" });
}
 
// Send back an error message with status 400, which means "bad request"
function badRequest(error: string) {
  return Response.json({ error }, { status: 400 });
}
 
// Status 500 means something went wrong on our side
function serverError() {
  return Response.json(
    { error: "Sorry, we could not save your booking. Please try again." },
    { status: 500 }
  );
}
 
// Real guests and trapped bots both get this same answer
function bookingSaved() {
  return Response.json({ message: "Thank you. Your booking request is saved." });
}
 
// Tell the restaurant about a new booking. If the email fails, the booking is still safe.
async function sendBookingEmail(text: string, subject: string) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.BOOKING_EMAIL_TO;
  if (!key || !to) {
    console.error("The email settings are missing");
    return;
  }
 
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Spice Route Kitchen <onboarding@resend.dev>",
        to,
        subject,
        text,
      }),
      // Give up after 5 seconds, so the guest is not left waiting
      signal: AbortSignal.timeout(5000),
    });
 
    if (response.ok) {
      console.log("Booking email sent");
    } else {
      console.error("Could not send the booking email: error", response.status);
    }
  } catch {
    console.error("Could not reach the email service");
  }
}
 
// A cell that starts with = + - or @ can run as a formula in a spreadsheet.
// An apostrophe in front tells Google Sheets to treat it as plain text.
function safeForSheet(value: string) {
  return /^[=+\-@]/.test(value) ? `'${value}` : value;
}

// Ring the Make webhook, which adds the booking to a Google Sheet.
// If this fails, the booking is still safe in the database.
async function sendToMake(booking: Record<string, string>) {
  const webhook = process.env.MAKE_WEBHOOK_URL;
  if (!webhook) {
    console.error("The Make webhook address is missing");
    return;
  }

  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(booking),
      signal: AbortSignal.timeout(5000),
    });

    if (response.ok) {
      console.log("Booking sent to Make");
    } else {
      console.error("Make did not accept the booking: error", response.status);
    }
  } catch {
    console.error("Could not reach Make");
  }
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
 
  // Spam trap: guests cannot see the "website" box, so only a bot fills it in.
  // Save nothing, but answer as normal so the bot does not notice.
  if (String(body?.website ?? "") !== "") {
    return bookingSaved();
  }
 
  // Turn every value into clean text, so nothing unexpected gets through
  const name = String(body?.name ?? "").trim();
  const phoneDigits = String(body?.phone ?? "").replace(/\D/g, "");
  const date = String(body?.date ?? "");
  const time = String(body?.time ?? "");
  const guests = String(body?.guests ?? "");
  const notes = String(body?.notes ?? "").trim();
 
  // Today's date at the restaurant, for example 2026-12-27
  const today = new Date().toLocaleDateString("en-CA", {
    timeZone: "Africa/Lagos",
  });
 
  if (name.length < 2 || name.length > 80) {
    return badRequest("Please enter your name.");
  }
  if (phoneDigits.length < 10 || phoneDigits.length > 14) {
    return badRequest("Please enter a valid phone number.");
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < today) {
    return badRequest("Please choose today or a later date.");
  }
  if (!/^\d{2}:\d{2}$/.test(time)) {
    return badRequest("Please choose a time.");
  }
  if (!["1", "2", "3", "4", "5", "6", "7 or more"].includes(guests)) {
    return badRequest("Please choose the number of guests.");
  }
  if (notes.length > 200) {
    return badRequest("Please keep your note under 200 characters.");
  }
 
  // These come from .env.local, never from the code itself
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) {
    console.error("The Supabase settings are missing");
    return serverError();
  }
 
  // Save the booking as one new row in the bookings table
  const supabase = createClient(url, key);
  const { error } = await supabase.from("bookings").insert({
    name,
    phone: phoneDigits,
    booking_date: date,
    booking_time: time,
    guests,
    notes: notes || null,
  });
 
  if (error) {
    console.error("Could not save the booking:", error.message);
    return serverError();
  }
 
  // Never print names or phone numbers in the terminal
  console.log("Booking saved:", date, time, "guests:", guests);
 
  // Do both jobs at the same time, so the guest waits less
  await Promise.all([
    sendBookingEmail(
      [
        "New booking request",
        "",
        `Name: ${name}`,
        `Phone: ${phoneDigits}`,
        `Date: ${date}`,
        `Time: ${time}`,
        `Guests: ${guests}`,
        `Notes: ${notes || "None"}`,
      ].join("\n"),
      `New booking: ${date} at ${time}, guests: ${guests}`
    ),
    sendToMake({
      date,
      time,
      name: safeForSheet(name),
      guests,
      phone: phoneDigits,
      notes: safeForSheet(notes),
    }),
  ]);
 
  return bookingSaved();
}
 
