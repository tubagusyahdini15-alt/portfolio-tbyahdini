# Portofolio TB Yahdini

Website portofolio satu halaman untuk **TB Yahdini** — Art Department & Production Support
bersama **Kremov Pictures**, periode 2021—2026.

Isinya: enam proyek film (dari *Elena* sampai *Daan Mogot*), lima edisi Festival Film Banten,
peran yang pernah dijalani, bidang keahlian, perjalanan 2021—2026, proses kerja,
dan kontak (email, Instagram, WhatsApp, LinkedIn) di bagian Penutup dan footer.
Desain sinematik navy–kuning dengan animasi scroll, filter filmografi, dan modal detail film.

## Struktur file

```
index.html                  Struktur halaman
assets/
  css/styles.css            Seluruh gaya dan animasi
  js/data.js                Seluruh isi: profil, peran, keahlian, film, festival, proses
  js/main.js                Render isi, filter, modal, animasi scroll
  img/favicon.svg           Ikon tab browser "TB" kuning di navy
  img/og-image.svg          Gambar pratinjau saat tautan dibagikan (1200×630)
  img/                      Foto dokumentasi asli (menyusul)
```

## Mengubah isi

Semua teks dan data ada di `assets/js/data.js` — tidak perlu menyentuh HTML/CSS.

- **Menambah film:** tambahkan objek baru di array `films`. Field `categories`
  menentukan filter yang berlaku (`art`, `location`, `logistics`, `commissioned`).
- **Menambah foto BTS:** simpan foto di `assets/img/`, lalu isi field `image`
  pada film terkait, contoh `"assets/img/daan-mogot-01.jpg"`. Selama field itu
  kosong, kartu film memakai panel grafis film-strip/viewfinder.
- **Kredit:** `productionHouse` adalah rumah produksi; `commissionedBy` adalah
  lembaga pemesan. Keduanya ditampilkan terpisah.
- **Kontak:** tercatat di `profile.contacts` pada `data.js`; tampilannya statis
  di `index.html` (kartu Penutup, tautan footer, dan JSON-LD) agar tetap muncul
  tanpa JavaScript. Bila kontak berganti, ubah ketiganya.

## Menjalankan secara lokal

Tidak ada proses build. Cukup buka `index.html` di browser, atau jalankan server statis:

```bash
python3 -m http.server 8000
# lalu buka http://localhost:8000
```

## Publikasi

Situs ini statis murni (HTML/CSS/JS), jadi bisa diterbitkan apa adanya lewat
GitHub Pages dari branch utama folder root.

## Catatan isi

- Foto yang ditampilkan nantinya adalah dokumentasi produksi asli; panel grafis
  saat ini bukan dokumentasi.
- Sinopsis *Elena* ditulis sensitif tanpa rincian yang tidak perlu.
- Properti senjata pada *Daan Mogot* adalah replika film, bukan senjata operasional,
  dan tidak diklaim akurat historis sepenuhnya.
