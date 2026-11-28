const SUPABASE_URL = "https://esajgbgqrnwccrqqloiv.supabase.co";
const SUPABASE_KEY = "sb_publishable_3HthFSRDE6xis7UWYs2shQ_m1yhrIhy";

const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// Helper: ubah ID/username menjadi email internal agar user cukup input ID & Password
function idToEmail(userId) {
  const cleanId = userId.trim().toLowerCase().replace(/[^a-z0-9._-]/g, "");
  return `${cleanId}@pengajian.local`;
}