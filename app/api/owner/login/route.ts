import { database } from "../../../../lib/database";
import { ownerEmail, startSession } from "../../../../lib/owner";

// This address starts with /api/, so the firewall limits how often somebody can guess.

function goTo(path: string) {
  return new Response(null, { status: 303, headers: { Location: path } });
}

export async function POST(request: Request) {
  // Only our own login page may send this form
  const origin = request.headers.get("origin");
  const host =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== host) {
    return goTo("/owner/login?problem=login");
  }

  const form = await request.formData().catch(() => null);
  const email = String(form?.get("email") ?? "").trim().toLowerCase();
  const password = String(form?.get("password") ?? "");

  if (!ownerEmail()) {
    console.error("Owner login: BOOKING_EMAIL_TO is missing");
    return goTo("/owner/login?problem=settings");
  }
  // The same answer for a wrong email and a wrong password, so guessing teaches nothing
  if (email !== ownerEmail() || password === "") {
    return goTo("/owner/login?problem=login");
  }

  try {
    // Supabase keeps the password (scrambled) and checks it for us
    const { error } = await database().auth.signInWithPassword({
      email,
      password,
    });
    if (error) {
      console.error("Owner login refused:", error.code ?? error.name);
      const wrong = error.code === "invalid_credentials";
      return goTo(`/owner/login?problem=${wrong ? "login" : "settings"}`);
    }
  } catch {
    console.error("Owner login: could not reach Supabase");
    return goTo("/owner/login?problem=settings");
  }

  await startSession();
  return goTo("/owner");
}
