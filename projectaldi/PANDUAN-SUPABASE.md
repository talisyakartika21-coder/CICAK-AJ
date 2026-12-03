# Menyiapkan Supabase untuk NEOSANTARA

1. Di Supabase, buka **SQL Editor**, tempel isi `supabase-schema.sql`, lalu klik **Run**. Skrip ini membuat tabel pesanan dan mengizinkan enam email kelompok membaca pesanan setelah login.
2. Pastikan enam akun pada `SUPABASE_ADMIN_EMAILS` di `supabase-config.js` memang terdaftar di **Authentication → Users**. Ubah email di config dan SQL jika daftar anggota berbeda.
3. Setiap anggota masuk dengan kata sandi akun Supabase miliknya. Halaman admin hanya meminta kata sandi; email akun dicoba otomatis di belakang layar.
4. Jalankan `admin.html` lewat Live Server. Koneksi internet dan proyek Supabase harus aktif. Admin mengambil pesanan langsung dari tabel `neosantara_orders`.

Jangan masukkan secret key Supabase ke file website. Publishable key di `supabase-config.js` memang untuk browser; kebijakan RLS di SQL membatasi pembacaan data ke anggota kelompok.
