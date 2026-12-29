import "server-only";
import { createClient } from "@supabase/supabase-js";

// Our one door to Supabase. The secret key opens everything,
// so this file may never be used by code that runs in the browser.
export function database() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("The Supabase settings are missing");
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
