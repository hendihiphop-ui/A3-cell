# Warung Pulsa A3 Cell

Situs statis sederhana untuk Warung Pulsa A3 Cell — menyediakan informasi layanan seperti pulsa, paket data, token listrik, transfer bank, dan pembayaran.

Tujuan perubahan ini:
- Memperbaiki aksesibilitas (atribut ARIA, fokus keyboard, pengurangan animasi jika diminta)
- Memperbaiki keamanan skrip kecil (pengecekan elemen, sanitasi nomor WhatsApp)
- Sentralisasi nomor WhatsApp dan pengaturan pesan default
- Menambahkan metadata SEO (Open Graph, Twitter Card) dan JSON-LD (LocalBusiness)

File penting dan lokasi:
- index.html (root) — perbaikan meta, atribut ARIA, data-wa pada elemen <body>
- script.js (root) — aman dan resilient; membangun tautan WhatsApp dari data-wa
- style.css (root) — fokus terlihat dan prefers-reduced-motion
- manifest.json (root) — manifest minimal untuk PWA
- favicon.svg (root) — ikon SVG sederhana

Cara menjalankan lokal:
1. Clone repo
   git clone https://github.com/hendihiphop-ui/A3-cell.git
2. Buka index.html di browser (cukup buka file secara lokal atau gunakan static server):
   npx http-server -c-1 .

Pengaturan WhatsApp (PENTING):
- Nomor WhatsApp disimpan di <body data-wa="6281234567890"> pada index.html. Ganti nilai tersebut ke nomor Anda sebelum memublikasikan (contoh: data-wa="628112345678").
- Link WhatsApp dibentuk otomatis oleh script.js dari atribut data-wa + atribut data-text pada elemen ber-class .wa-link.

Aksesibilitas & SEO:
- Emoji dekoratif diberi aria-hidden="true".
- Tombol menu memperbarui aria-expanded saat dibuka/ditutup.
- Ditambahkan JSON-LD LocalBusiness (ganti URL/telephone/logo sebelum produksi).

Saran lanjutan:
- Validasi color-contrast dengan Lighthouse/axe dan sesuaikan variabel warna bila perlu.
- Tambahkan gambar/grafis nyata dengan atribut alt yang informatif.
- Jalankan Lighthouse (Audits) dan perbaiki temuan mayor.

Jika Anda ingin, saya bisa membuat PR terpisah atau satu commit tunggal yang mencakup semua perubahan ini. Saat ini perubahan sudah diterapkan ke branch default.
