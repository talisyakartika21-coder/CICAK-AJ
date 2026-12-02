// Isi dari Supabase Dashboard > Project Settings > API Keys.
// Publishable key aman untuk browser jika akses tabel dibatasi dengan RLS.
window.SUPABASE_URL = 'https://ISI-PROJECT-REF.supabase.co';
window.SUPABASE_PUBLISHABLE_KEY = 'ISI_PUBLISHABLE_KEY';
window.supabaseConfigured = !window.SUPABASE_URL.includes('ISI-')
    && !window.SUPABASE_PUBLISHABLE_KEY.includes('ISI_')
    && Boolean(window.supabase?.createClient);
window.supabaseClient = window.supabaseConfigured
    ? window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_PUBLISHABLE_KEY)
    : null;
