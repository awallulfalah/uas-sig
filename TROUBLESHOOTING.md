# Troubleshooting - Halaman Putih

## Perbaikan yang Sudah Dilakukan

1. ✅ Memperbaiki Dashboard - menggunakan hook dengan benar
2. ✅ Menambahkan ErrorBoundary untuk menangkap error
3. ✅ Memperbaiki CSS untuk memastikan root element ter-render
4. ✅ Memperbaiki konflik dependency (menghapus @react-leaflet/core)

## Cara Memeriksa Error

1. **Buka Browser Console (F12)**
   - Lihat apakah ada error JavaScript
   - Error biasanya berwarna merah

2. **Periksa Network Tab**
   - Pastikan semua file CSS dan JS ter-load
   - Pastikan tidak ada 404 errors

3. **Periksa Elements Tab**
   - Pastikan `<div id="root">` ada di DOM
   - Pastikan ada konten di dalam root

## Langkah Troubleshooting

### 1. Clear Cache dan Restart
```bash
# Hapus node_modules dan package-lock.json
rm -rf node_modules package-lock.json

# Install ulang
npm install

# Restart dev server
npm run dev
```

### 2. Periksa Console Browser
Buka browser console (F12) dan lihat apakah ada error. Error umum:
- `Cannot read property 'X' of undefined` - biasanya masalah dengan store atau props
- `Module not found` - masalah import
- `Unexpected token` - syntax error

### 3. Test dengan Komponen Sederhana
Jika masih putih, coba ganti App.tsx sementara dengan:
```tsx
function App() {
  return <div className="p-8"><h1>Test</h1></div>
}
```

Jika ini muncul, berarti masalahnya di komponen tertentu.

### 4. Periksa MapComponent
MapComponent menggunakan Leaflet yang mungkin butuh waktu untuk load. Coba:
- Nonaktifkan MapComponent sementara
- Lihat apakah halaman lain muncul

## File yang Diperbaiki

- `src/pages/Dashboard.tsx` - menggunakan hook dengan benar
- `src/main.tsx` - menambahkan ErrorBoundary
- `src/index.css` - memperbaiki CSS untuk root element
- `src/components/ErrorBoundary.tsx` - komponen baru untuk error handling

## Jika Masih Putih

1. Buka browser console (F12)
2. Screenshot error yang muncul
3. Periksa Network tab untuk file yang gagal load
4. Coba akses langsung ke `http://localhost:3000` (bukan path lain)






