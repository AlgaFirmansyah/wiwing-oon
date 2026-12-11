# wiwing-oon

buat aja

# Birthday Wish (React + Vite)

## Menjalankan
```bash
npm install
npm run dev      # buka http://localhost:5173
npm run build    # hasil di folder dist/, siap di-deploy (Netlify, Vercel, dll)
```

## Yang perlu kamu ubah
1. **Teks ucapan** → `src/config.js` (nama, pengirim, pesan, caption foto)
2. **Foto** → daftar foto ada di `src/config.js`; file disimpan di `public/photos/`
3. **Video** → daftar video ada di `src/config.js`; file disimpan di `public/videos/`
4. **Musik** → ganti `public/audio/nina.mp3` untuk mengganti musik latar

## Struktur
- `src/App.jsx` – alur halaman (Hero → Galeri → Surat → Make a Wish)
- `src/components/` – tiap halaman jadi komponen sendiri
- `src/hooks.js` – musik latar & efek mengetik
- `src/styles.css` – seluruh tampilan & animasi
