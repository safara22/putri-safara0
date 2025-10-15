# Instruksi Foto Profil

## Cara Menggunakan Foto dari ImgBB

### Opsi 1: Menggunakan URL Langsung (Sudah Dikonfigurasi)
Foto sudah dikonfigurasi untuk menggunakan URL dari ImgBB: https://ibb.co.com/jv3yLrWz

### Opsi 2: Menyimpan Foto Lokal (Direkomendasikan)

1. **Download foto dari ImgBB:**
   - Kunjungi: https://ibb.co.com/jv3yLrWz
   - Klik kanan pada foto → "Save image as..."
   - Simpan dengan nama `safara.jpg`

2. **Pindahkan foto ke folder public:**
   - Masukkan file `safara.jpg` ke dalam folder `public/` di proyek ini

3. **Update kode jika diperlukan:**
   Jika ingin menggunakan foto lokal, ubah URL di `src/components/HeroSection.tsx`:
   ```jsx
   src="/safara.jpg"  // Menggunakan foto lokal
   ```

## Format URL ImgBB yang Benar
- URL halaman: `https://ibb.co.com/jv3yLrWz`
- URL gambar langsung: `https://i.ibb.co/jv3yLrWz/safara.jpg`

## Sistem Fallback Otomatis

Website sudah dilengkapi dengan sistem fallback yang akan:
1. Mencoba beberapa format URL berbeda
2. Jika semua gagal, menampilkan emoji 🌸 sebagai pengganti
3. Memastikan website tetap berfungsi dengan baik

## Testing

Untuk memastikan foto muncul:
1. Jalankan `npm run dev`
2. Buka browser dan lihat bagian Hero Section
3. Jika foto tidak muncul, periksa console browser untuk error