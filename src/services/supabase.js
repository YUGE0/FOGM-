import { createClient } from "@supabase/supabase-js";

const baseurl = import.meta.env.VITE_SUPABASE_PROJECT_URL;
const role = import.meta.env.VITE_SUPABASE_ROLE_KEY;
export const supabase = createClient(baseurl, role);
