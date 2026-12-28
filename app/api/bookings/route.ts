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

  return bookingSaved();
}