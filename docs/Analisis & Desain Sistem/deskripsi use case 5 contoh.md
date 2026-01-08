---
sidebar_position: 7
---




## UC-01:Pesan Makanan

- **Aktor**: Mahasiswa
- **Alur**: Normal

1.	Mahasiswa login
2.	Cari makanan/kantin
3.	Tambah ke keranjang
4.	Pilih metode pembayaran
5.	Konfirmasi pesanan
6.	Bayar
7.	Terima notifikasi konfirmasi

- **Alur Alternatif**: Jika stok habis, sistem tampilkan pesan
___




## UC-02: Kelola Menu

- **Aktor**: Vendor
- **Alur Normal**:

1.	Vendor login
2.	Akses dashboard
3.	Tambah/Edit/Hapus menu
4.	Update harga/stok
5.	Simpan perubahan
___



## UC-03: Proses Pesanan

- **Aktor**: Vendor
- **Alur Normal**:

1.	Vendor lihat pesanan baru
2.	Konfirmasi pesanan
3.	Update status: "Diproses" → "Siap Diambil"
4.	Notifikasi ke mahasiswa
___



## UC-04: Bayar Pesanan

- **Aktor**: Mahasiswa
- **Alur Normal**:

1.	Pilih metode pembayaran (QRIS/KARTU KREDIT/E-WALLET/COD)
2.	Scan QR atau input detail
3.	Konfirmasi pembayaran
4.	Sistem verifikasi
5.	Status berubah menjadi “Terbayar”
___



## UC-05: Generate Laporan

- **Aktor**: Vendor/Admin

- **Alur Normal**:

1.	Pilih periode (harian/mingguan/bulanan)
2.	Filter berdasarkan kategori makanan
3.	Generate PDF/Excel
4.	Download laporan
___