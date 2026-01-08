# Debug Steps untuk Halaman Putih

## Langkah 1: Test dengan Versi Sederhana

Jika halaman masih putih, coba ganti sementara `src/main.tsx`:

```tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import SimpleApp from './App.simple.tsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <SimpleApp />
  </React.StrictMode>,
)
```

Jika versi sederhana muncul, berarti masalahnya di komponen yang kompleks.

## Langkah 2: Periksa Browser Console

1. Buka browser (Chrome/Edge)
2. Tekan F12 untuk buka DevTools
3. Lihat tab **Console**
4. Screenshot atau copy error yang muncul

## Langkah 3: Periksa Network Tab

1. Di DevTools, buka tab **Network**
2. Refresh halaman (F5)
3. Lihat apakah ada file yang gagal load (status merah)
4. Periksa file CSS dan JS

## Langkah 4: Clear Cache

1. Tekan `Ctrl + Shift + R` (hard refresh)
2. Atau buka Incognito/Private mode
3. Akses `http://localhost:3001`

## Langkah 5: Periksa Port

Server mungkin berjalan di port berbeda:
- Cek terminal untuk melihat port yang digunakan
- Biasanya `http://localhost:3000` atau `http://localhost:3001`

## Kemungkinan Masalah

1. **Path Alias (@/) tidak bekerja**
   - Solusi: Ganti semua `@/` dengan `./` atau `../`

2. **CSS tidak ter-load**
   - Periksa apakah Tailwind CSS ter-compile
   - Lihat di Network tab

3. **Error JavaScript**
   - Lihat di Console tab
   - Error biasanya berwarna merah

4. **Store tidak terinisialisasi**
   - Zustand store mungkin butuh waktu untuk init

## Quick Fix

Jika masih putih, coba:

1. Hapus `node_modules` dan `package-lock.json`
2. Jalankan `npm install` lagi
3. Restart dev server
4. Clear browser cache






