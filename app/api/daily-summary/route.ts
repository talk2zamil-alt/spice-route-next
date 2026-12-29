import { createClient } from "@supabase/supabase-js";

// Vercel will visit this address once a day. It emails tomorrow's bookings to the restaurant.
export async function GET(request: Request) {
  // Only a visitor who knows our secret may run this
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ error: "Not allowed" }, { status: 401 });
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  const emailKey = process.env.RESEND_API_KEY;
  const to = process.env.BOOKING_EMAIL_TO;
  if (!url || !key || !emailKey || !to) {
    console.error("Daily summary: some settings are missing");
    return Response.json({ error: "Settings are missing" }, { status: 500 });
  }

  // Tomorrow's date at the restaurant, for example 2026-12-29
  const oneDay = 24 * 60 * 60 * 1000;
  const tomorrow = new Date(Date.now() + oneDay).toLocaleDateString("en-CA", {
    timeZone: "Africa/Lagos",
  });

  // Read tomorrow's bookings, earliest first
  const supabase = createClient(url, key);
  const { data, error } = await supabase
    .from("bookings")
    .select("name, phone, booking_time, guests, notes, status")
    .eq("booking_date", tomorrow)
    // The owner has said no to these, or the guest has cancelled
    .neq("status", "Cancelled")
    .order("booking_time");

  if (error) {
    console.error("Daily summary: could not read bookings:", error.message);
    return Response.json({ error: "Could not read bookings" }, { status: 500 });
  }

  // One line for each booking, for example "18:00 - Ada, guests: 2, phone: 080..."
  const lines = data.map(
    (booking) =>
      `${booking.booking_time.slice(0, 5)} - ${booking.name}, ` +
      `guests: ${booking.guests}, phone: ${booking.phone}` +
      (booking.status === "New" ? ", NOT ANSWERED YET" : "") +
      (booking.notes ? `, notes: ${booking.notes}` : "")
  );

  const subject =
    lines.length === 0
      ? `No bookings tomorrow (${tomorrow})`
      : `Bookings for tomorrow (${tomorrow}): ${lines.length}`;
  const text =
    lines.length === 0
      ? `There are no bookings for tomorrow, ${tomorrow}.`
      : `Bookings for tomorrow, ${tomorrow}:\n\n${lines.join("\n")}`;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${emailKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Spice Route Kitchen <onboarding@resend.dev>",
        to,
        subject,
        text,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) {
      console.error("Daily summary: email error", response.status);
      return Response.json({ error: "Email not sent" }, { status: 500 });
    }
  } catch {
    console.error("Daily summary: could not reach the email service");
    return Response.json({ error: "Email not sent" }, { status: 500 });
  }

  // Never print names or phone numbers in the logs
  console.log("Daily summary sent. Bookings:", lines.length);
  return Response.json({ message: "Summary sent", bookings: lines.length });
}
