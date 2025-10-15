# Instruksi Foto Profil

## Cara Menggunakan Foto dari ImgBB

### Opsi 1: Menggunakan URL Langsung (Sudah Dikonfigurasi)
Foto sudah dikonfigurasi untuk menggunakan URL dari ImgBB. Jika foto tidak muncul, silakan gunakan opsi 2.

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

### Format URL ImgBB yang Benar
- URL halaman: `https://ibb.co.com/jv3yLrWz`
- URL gambar langsung: `https://i.ibb.co/jv3yLrWz/safara.jpg`

### Troubleshooting
- Jika foto tidak muncul, akan otomatis menampilkan emoji 🌸 sebagai fallback
- Pastikan foto memiliki format yang didukung (JPG, PNG, WebP)
- Ukuran foto yang direkomendasikan: minimal 400x400px untuk kualitas terbaik
