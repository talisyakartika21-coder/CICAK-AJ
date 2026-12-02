let keranjang = {};

// Pindah kategori menu (Makanan Utama, Minuman, Dessert)
function bukaKategori(evt, namaKategori) {
    const semuaKategori = document.getElementsByClassName("menu-category");
    for (let i = 0; i < semuaKategori.length; i++) {
        semuaKategori[i].classList.remove("active");
    }

    const semuaTab = document.getElementsByClassName("tab-btn");
    for (let i = 0; i < semuaTab.length; i++) {
        semuaTab[i].classList.remove("active");
    }

    document.getElementById(namaKategori).classList.add("active");
    evt.currentTarget.classList.add("active");
}

// Tambah menu (+)
function pilihMenu(namaMenu, harga) {
    if (keranjang[namaMenu]) {
        keranjang[namaMenu].jumlah += 1;
    } else {
        keranjang[namaMenu] = {
            harga: harga,
            jumlah: 1
        };
    }
    perbaruiTampilanPesanan();
}

// Kurang menu (-)
function kurangMenu(namaMenu, harga) {
    if (keranjang[namaMenu]) {
        keranjang[namaMenu].jumlah -= 1;
        if (keranjang[namaMenu].jumlah <= 0) {
            delete keranjang[namaMenu];
        }
        perbaruiTampilanPesanan();
    }
}

// Update kolom input menu & total harga di formulir reservasi
function perbaruiTampilanPesanan() {
    const daftarItem = [];
    let totalHarga = 0;

    for (const [nama, detail] of Object.entries(keranjang)) {
        daftarItem.push(`${nama} (${detail.jumlah}x)`);
        totalHarga += detail.harga * detail.jumlah;
    }

    const menuInput = document.getElementById("menuInput");
    const totalPriceInput = document.getElementById("totalPriceInput");

    if (menuInput) {
        menuInput.value = daftarItem.join(", ");
    }
    if (totalPriceInput) {
        totalPriceInput.value = "Rp " + totalHarga.toLocaleString("id-ID");
    }
}

// Reset semua pesanan
function resetPesanan() {
    keranjang = {};
    perbaruiTampilanPesanan();
}

// Kirim pesanan ke WhatsApp cabang terpilih
async function handleReservation(event) {
    event.preventDefault();

    const branchData = document.getElementById("branchSelect").value.split("|");
    const waNumber = branchData[0];
    const branchName = branchData[1];

    const custName = document.getElementById("custName").value;
    const menuOrdered = document.getElementById("menuInput").value;
    const totalPrice = document.getElementById("totalPriceInput").value;
    const guestCount = document.getElementById("guestCount").value;
    const visitDate = document.getElementById("visitDate").value;
    const visitTime = document.getElementById("visitTime").value;
    const paymentMethod = document.getElementById("paymentMethod").value;
    const notes = document.getElementById("notes").value || "-";

    if (!menuOrdered) {
        alert("Silakan pilih minimal 1 menu dengan menekan tombol + pada gambar menu.");
        return;
    }
    if (!window.supabaseConfigured) {
        alert("Supabase belum dikonfigurasi. Isi Project URL dan publishable key di supabase-config.js.");
        return;
    }
    // Buka tab saat klik masih dianggap interaksi langsung oleh browser.
    const whatsappWindow = window.open("about:blank", "_blank");

    // Simpan ke Supabase agar pesanan terbaca dari semua perangkat.
    const order = {
        id: `#NS-${Date.now()}`,
        nama: custName,
        cabang: branchName,
        menu: menuOrdered,
        total: totalPrice,
        tamu: guestCount,
        tanggal: visitDate,
        jam: visitTime,
        metode: paymentMethod,
        catatan: notes,
        status: "Diproses",
        dibuatPada: new Date().toISOString()
    };

    try {
        const { error } = await window.supabaseClient
            .from('neosantara_orders')
            .insert({ order_data: order });
        if (error) throw error;
    } catch (error) {
        if (whatsappWindow) whatsappWindow.close();
        alert("Pesanan belum tersimpan. Cek konfigurasi Supabase dan koneksi internet, lalu coba lagi.");
        console.error("Gagal menyimpan pesanan:", error);
        return;
    }

    const pesan = `Halo *${branchName}*, saya ingin melakukan pemesanan/reservasi:%0A%0A` +
        `*Nama:* ${custName}%0A` +
        `*Menu Dipesan:* ${menuOrdered}%0A` +
        `*Total Harga:* ${totalPrice}%0A` +
        `*Jumlah Tamu:* ${guestCount} Orang%0A` +
        `*Tanggal:* ${visitDate}%0A` +
        `*Jam:* ${visitTime}%0A` +
        `*Pembayaran:* ${paymentMethod}%0A` +
        `*Catatan:* ${notes}%0A%0A` +
        `Terima kasih!`;

    const waUrl = `https://wa.me/${waNumber}?text=${pesan}`;
    if (whatsappWindow) whatsappWindow.location.href = waUrl;
    else alert("Pesanan sudah tersimpan. Izinkan pop-up untuk membuka WhatsApp.");
}
