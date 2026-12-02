# Menyiapkan database pesanan Supabase

1. Buat proyek di [Supabase](https://supabase.com/dashboard) dengan akun kelompok. Simpan kata sandi database di tempat aman; website ini tidak memerlukan kata sandi database.
2. Buka **SQL Editor**, tempel isi `supabase-schema.sql`, lalu klik **Run**.
3. Buka **Project Settings → API Keys**. Salin Project URL dan **publishable key** ke `supabase-config.js`. Jangan pernah masukkan secret key atau service role key ke file website.
4. Di **Authentication → Users**, buat akun untuk enam anggota kelompok (email dan kata sandi masing-masing). Pendaftaran publik tidak diperlukan.
5. Unggah seluruh website ke hosting statis atau web host HTTPS. Buka `admin.html`, lalu tiap anggota masuk dengan akun Supabase masing-masing. Pesanan akan muncul setelah dashboard memuat ulang; daftar diperbarui setiap 10 detik.

Tabel memakai Row Level Security: pengunjung dapat mengirim pesanan, sedangkan membaca daftar pesanan perlu login. Publishable key memang dipakai di browser; RLS yang membatasi akses tabel.
