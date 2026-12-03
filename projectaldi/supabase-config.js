// Isi dari Supabase Dashboard > Project Settings > API Keys.
// Publishable key aman untuk browser jika akses tabel dibatasi dengan RLS.
window.SUPABASE_URL = 'https://bbrxcokhaofiqujengbz.supabase.co';
window.SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_yLMhiH5qK5aksNTPzdO1-A_RW0A2r8P';
// Email anggota dicoba bergantian agar halaman admin cukup meminta kata sandi.
window.SUPABASE_ADMIN_EMAILS = [
    'neosantara_balam@gmail.com',
    'neosantara_jakut@gmail.com',
    'neosantara_makasar@gmail.com',
    'neosantara_jaksel@gmail.com',
    'neosantara_bekut@gmail.com',
    'neosantara_bandung@gmail.com'
];
window.supabaseConfigured = !window.SUPABASE_URL.includes('ISI-')
    && !window.SUPABASE_PUBLISHABLE_KEY.includes('ISI_')
    && Boolean(window.supabase?.createClient);
window.supabaseClient = window.supabaseConfigured
    ? window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_PUBLISHABLE_KEY)
    : null;
