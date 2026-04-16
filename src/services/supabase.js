import { createClient } from "@supabase/supabase-js";

const baseurl = import.meta.env.VITE_SUPABASE_PROJECT_URL;
const supabaseKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.VITE_SUPABASE_ROLE_KEY;

if (!baseurl || !supabaseKey) {
  throw new Error("Supabase URL or key is missing from the frontend environment.");
}

if (
  import.meta.env.DEV &&
  import.meta.env.VITE_SUPABASE_ROLE_KEY &&
  supabaseKey === import.meta.env.VITE_SUPABASE_ROLE_KEY
) {
  console.warn(
    "Frontend is using VITE_SUPABASE_ROLE_KEY. Move the service role key to the Edge Function env and use an anon/publishable key in the browser.",
  );
}

export const supabase = createClient(baseurl, supabaseKey);
