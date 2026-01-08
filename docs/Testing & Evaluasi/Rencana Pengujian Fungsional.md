---
sidebar_position: 6
---

1 **TC-01**: registrasi user baru
- **Input**: Email valid, password kuat
-**Expected**: Akun terbuat, email verifikasi terkirim

2 **TC-02**: Mahasiswa memesan makanan

- **Input**: Pilih 2 menu, checkout, bayar

- **Expected**: Pesanan masuk ke vendor, status "pending"

3 **TC-03**: Vendor menerima pesanan

- **Input**: Klik "Terima" pada pesanan baru

- **Expected**: Status berubah ke "processing", notifikasi ke mahasiswa

4 **TC-04**: Pembayaran dengan QRIS

- **Input**: Scan QR, konfirmasi di e-wallet

- **Expected**: Status pembayaran "success", order status "paid"

5 **TC-05**: Update stok otomatis

- **Input**: Pesan menu dengan stok 5, quantity 2

- **Expected**: Stok berkurang jadi 3