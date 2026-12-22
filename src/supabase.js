import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://ugkmwusetkxasuutvzvq.supabase.co";

const supabaseKey = "sb_publishable__nA3-agKhVPleQh77E5Pyg_xcuLh2Oj";

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);
