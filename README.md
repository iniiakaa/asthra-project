# ASTHRA — Panduan Lengkap Permainan

## 1. Tentang ASTHRA (अस्त्र)

**ASTHRA** adalah permainan kartu strategi berbasis web yang terinspirasi dari game Gwent (The Witcher 3), namun dengan tema kerajaan-kerajaan besar Nusantara pada era Hindu-Buddha. Nama "ASTHRA" berasal dari bahasa Sanskerta yang berarti **"Senjata Ilahi"**, melambangkan kekuatan dan kejayaan kerajaan-kerajaan Nusantara.

klik link https://iniiakaa.github.io/asthra-project/ untuk bermain

---

## 2. Cara Bermain

### 2.1 Tujuan
Menangkan **2 dari 3 ronde** dengan mengumpulkan total kekuatan (Power) lebih tinggi dari lawan di papan permainan.

### 2.2 Alur Permainan
1. **Pilih Kerajaan** — Pilih salah satu dari 4 kerajaan.
2. **Pilih Kesulitan** — Mudah, Sedang, atau Sulit.
3. **Mulai Perang** — Setiap pemain mendapat 10 kartu dari deck (18-20 kartu per deck).
4. **Bergantian Main Kartu** — Setiap giliran, mainkan 1 kartu ATAU pass.
5. **Ronde Berakhir** — Saat kedua pemain pass, skor dihitung. Pihak kalah kehilangan 1 gem.
6. **Ulangi** — Hingga salah satu pemain kehilangan 2 gem (kalah).

### 2.3 Baris Permainan (Rows)
| Baris | Ikon | Deskripsi |
|-------|------|-----------|
| **Melee** | ⚔️ Khanda | Prajurit jarak dekat |
| **Ranged** | 🎯 Bullseye | Pemanah & unit jarak jauh |
| **Siege** | 🏰 Rook | Mesin perang & artileri |
| **Mantra** | 🕉️ Om | Baris spiritual, buff seluruh papan |

---

## 3. Mekanik Unik ASTHRA

### 3.1 🗡️ Pusaka (Heirloom Weapon)
- Setiap kerajaan memiliki **1 kartu Pusaka**.
- Pusaka **tetap di papan** setelah ronde berakhir (tidak masuk discard).
- Pusaka **kebal cuaca** (weather tidak menurunkan Power-nya).
- Contoh: Keris Mpu Gandring (Majapahit), Kujang Pajajaran.

### 3.2 🔮 Mantra Row
- Baris ke-4 yang **hanya menerima kartu Mantra**.
- Setiap kartu di Mantra Row memberi **+1 Power** ke **semua unit** di 3 baris lain.
- Formula: `Total = Σ(Row Scores) + (Jumlah Kartu Mantra × Jumlah Unit di Melee/Ranged/Siege)`.

### 3.3 ⚖️ Karma
- Jika Anda kalah dengan **selisih lebih dari 15 poin**, Anda mendapat **2 kartu ekstra** di ronde berikutnya.
- Mekanisme "rubber-banding" agar permainan tetap kompetitif.

### 3.4 🏰 Passive Kerajaan
| Kerajaan | Passive | Efek |
|----------|---------|------|
| Majapahit | Sumpah Palapa | Draw 1 kartu ekstra setelah **memenangkan** ronde |
| Sriwijaya | Intelijen Maritim | **Memenangkan** ronde seri (tied) |
| Mataram Kuno | Kekuatan Borobudur | Revive 1 unit random setelah **kalah** ronde |
| Pajajaran | Gerilya Hutan | Selalu **bermain duluan** setiap ronde |

---

## 4. Kemampuan Kartu (Abilities)

| Ability | Deskripsi |
|---------|-----------|
| **Hero** | Kebal terhadap cuaca (weather) dan efek negatif. Power tidak bisa diturunkan. |
| **Pusaka** | Bertahan antar ronde, kebal cuaca. Hanya 1 per kerajaan. |
| **Spy (Mata-Mata)** | Ditempatkan di sisi **lawan**, tapi Anda **mengambil 2 kartu** dari deck. |
| **Medic (Tabib)** | Menghidupkan 1 unit non-hero dari discard pile ke papan. |
| **Muster (Seruan)** | Memanggil **semua kartu senama** dari hand dan deck sekaligus. |
| **Tight Bond (Ikatan Kuat)** | Power berlipat ganda jika ada kartu senama di baris yang sama. 2 kartu = ×2, 3 kartu = ×3. |
| **Morale (Semangat)** | +1 Power untuk **semua unit lain** (non-Hero, non-Pusaka) di baris yang sama. |
| **Mantra** | Hanya bisa dimainkan di Mantra Row. Memberi buff +1 ke seluruh unit di baris lain. |
| **Agile (Lincah)** | Bisa ditempatkan di **Melee ATAU Ranged**, tergantung pilihan pemain. |
| **Weather (Cuaca)** | Menurunkan **semua non-Hero/non-Pusaka** di baris tertentu menjadi 1 Power. |
| **Horn (Terompet)** | Menggandakan (×2) total Power seluruh unit di 1 baris yang dipilih. |
| **Decoy (Umpan)** | Menukar dengan 1 unit non-Hero di papan, mengembalikan unit tersebut ke tangan. |
| **Weather Clear** | Menghapus semua efek cuaca aktif sekaligus. |

---

## 5. Katalog Kartu Lengkap

### 5.1 ⛩️ Kerajaan Majapahit
*Strategi: Tight Bond + Siege Dominance*
*Passive: Sumpah Palapa — Draw 1 kartu ekstra setelah menang ronde*

| Kartu | Power | Baris | Ability | Deskripsi |
|-------|-------|-------|---------|-----------|
| **Gajah Mada** | 10 | Melee | Hero | Mahapatih legendaris yang menyatukan Nusantara. Kebal cuaca dan efek. |
| **Tribhuwana Tunggadewi** | 10 | Siege | Hero | Ratu Majapahit yang menunjuk Gajah Mada. Kebal cuaca dan efek. |
| **Raden Wijaya** | 8 | Melee | Medic | Pendiri Majapahit. Menghidupkan 1 unit dari discard. |
| **Adityawarman** | 6 | Ranged | Morale | Raja vassal Melayu. +1 Power ke semua unit lain di barisnya. |
| **Keris Mpu Gandring** | 7 | Melee | Pusaka | Keris legendaris kutukan. Bertahan antar ronde, kebal cuaca. |
| **Prajurit Bhayangkara** ×3 | 4 | Melee | Tight Bond | Pasukan elit kerajaan. Power ×2 jika 2 kartu, ×3 jika 3 kartu di baris. (3 = 36 total!) |
| **Pasukan Tumenggung** ×2 | 5 | Siege | Muster | Panglima perang. Memainkan 1 otomatis memanggil yang lain. |
| **Empu Gandring** | 3 | Ranged | Spy | Pandai besi legendaris. Masuk ke sisi lawan, Anda ambil 2 kartu. |
| **Brahmana Majapahit** | 2 | Mantra | Mantra | Pendeta Hindu. Buff +1 ke seluruh unit di baris lain. |
| **Trebuchet Majapahit** ×2 | 6 | Siege | — | Mesin perang utama kerajaan. Unit standar tanpa ability. |
| **Pemanah Majapahit** | 4 | Ranged | — | Pasukan pemanah. Unit standar tanpa ability. |

---

### 5.2 ☸️ Kerajaan Sriwijaya
*Strategi: Spy + Card Advantage*
*Passive: Intelijen Maritim — Menang ronde seri*

| Kartu | Power | Baris | Ability | Deskripsi |
|-------|-------|-------|---------|-----------|
| **Dapunta Hyang Sri Jayanasa** | 10 | Ranged | Hero | Pendiri Sriwijaya. Kebal cuaca dan efek. |
| **Balaputradewa** | 9 | Melee | Hero | Raja besar Sriwijaya. Kebal cuaca dan efek. |
| **Mandala Sriwijaya** | 5 | Siege | Pusaka | Simbol kekuatan spiritual maritim. Bertahan antar ronde, kebal cuaca. |
| **Laksamana Sriwijaya** | 7 | Ranged | Spy | Panglima armada. Masuk ke sisi lawan, Anda ambil 2 kartu. |
| **Mata-Mata Sriwijaya** ×2 | 1 | Melee | Spy | Agen rahasia. Power rendah (1) tapi Anda ambil 2 kartu. Sangat efisien! |
| **Awak Kapal** ×3 | 3 | Ranged | Tight Bond | Pelaut terlatih. 3 kartu = 3×3×3 = 27 total Power! |
| **Bajak Laut Selat** ×2 | 5 | Melee | Muster | Perompak Selat Malaka. Mainkan 1, panggil yang lain. |
| **Pendeta Dharma** | 4 | Siege | Medic | Bhikkhu yang bisa menghidupkan unit dari discard. |
| **Biksu Sriwijaya** | 3 | Mantra | Mantra | Pendeta Buddha. Buff +1 ke seluruh unit di baris lain. |
| **Armada Sriwijaya** | 5 | Siege | — | Kapal perang utama. Unit standar tanpa ability. |

---

### 5.3 🕉️ Kerajaan Mataram Kuno
*Strategi: Weather + Medic Control*
*Passive: Kekuatan Borobudur — Revive 1 unit setelah kalah ronde*

| Kartu | Power | Baris | Ability | Deskripsi |
|-------|-------|-------|---------|-----------|
| **Rakai Pikatan** | 10 | Melee | Hero | Pendiri Wangsa Sanjaya. Kebal cuaca dan efek. |
| **Pramodhawardhani** | 8 | Ranged | Hero | Putri Sailendra yang menikah lintas dinasti. Kebal cuaca dan efek. |
| **Arca Borobudur** | 6 | Siege | Pusaka | Patung sakral dari Borobudur. Bertahan antar ronde, kebal cuaca. |
| **Empu Bharada** | 5 | Siege | Weather Frost | Dukun sakti. Saat dimainkan, aktifkan Kutukan Es (Melee → 1 Power). |
| **Empu Sendok** | 6 | Melee | Morale | Pendiri Medang. +1 Power semua unit lain di barisnya. |
| **Penari Sakral** | 2 | Ranged | Weather Fog | Penari ritual. Aktifkan Kabut (Ranged → 1 Power). |
| **Penjaga Prambanan** ×3 | 4 | Melee | Tight Bond | Perjumal candi. 3 kartu = 36 total Power! |
| **Brahmana Borobudur** ×2 | 3 | Siege | Medic | Pendeta penyembuh. Hidupkan 1 unit dari discard. Punya 2 copy! |
| **Pendeta Shiwa** | 3 | Mantra | Mantra | Pendeta Shiwa. Buff +1 ke seluruh unit di baris lain. |
| **Dukun Hujan** | 2 | Ranged | Weather Rain | Aktifkan Hujan Deras (Siege → 1 Power). |
| **Prajurit Sanjaya** | 5 | Ranged | — | Prajurit dinasti Sanjaya. Unit standar. |

---

### 5.4 🏔️ Kerajaan Pajajaran
*Strategi: Agile + Muster Swarm*
*Passive: Gerilya Hutan — Selalu bermain duluan setiap ronde*

| Kartu | Power | Baris | Ability | Deskripsi |
|-------|-------|-------|---------|-----------|
| **Prabu Siliwangi** | 10 | Melee | Hero | Raja Pajajaran yang legendaris. Kebal cuaca dan efek. |
| **Kian Santang** | 9 | Melee | Hero | Putra Siliwangi, ksatria perkasa. Kebal cuaca dan efek. |
| **Kujang Pajajaran** | 6 | Melee | Pusaka | Senjata pusaka khas Sunda. Bertahan antar ronde, kebal cuaca. |
| **Nyi Roro Kidul** | 7 | Ranged | Weather Frost | Ratu Laut Selatan. Aktifkan Kutukan Es (Melee → 1 Power). |
| **Badak Pajajaran** ×2 | 5 | Melee | Muster | Badak Jawa. Mainkan 1, panggil yang lain (total 10 Power instan). |
| **Pasukan Sunda** ×3 | 3 | Agile | — | Prajurit gerilya. Bisa ditempatkan di Melee ATAU Ranged sesuai kondisi. |
| **Tabib Sunda** | 4 | Siege | Medic | Penyembuh. Hidupkan 1 unit dari discard. |
| **Dedemit Hutan** | 2 | Ranged | Spy | Makhluk mistis. Power rendah (2) tapi Anda ambil 2 kartu. |
| **Pandita Sunda** | 2 | Mantra | Mantra | Pertapa Sunda. Buff +1 ke seluruh unit di baris lain. |
| **Pemanah Hutan** | 5 | Ranged | — | Pemanah dari pedalaman. Unit standar. |
| **Benteng Pakuan** | 6 | Siege | — | Benteng ibu kota Pajajaran. Unit standar. |

---

### 5.5 🌐 Kartu Netral (Bisa diperoleh semua kerajaan)

| Kartu | Power | Ability | Deskripsi |
|-------|-------|---------|-----------|
| **Kutukan Es** | 0 | Weather Frost | Semua unit non-Hero/Pusaka di baris **Melee** menjadi 1 Power. |
| **Kabut Mistis** | 0 | Weather Fog | Semua unit non-Hero/Pusaka di baris **Ranged** menjadi 1 Power. |
| **Hujan Deras** | 0 | Weather Rain | Semua unit non-Hero/Pusaka di baris **Siege** menjadi 1 Power. |
| **Langit Cerah** | 0 | Weather Clear | Menghapus **semua** efek cuaca aktif sekaligus. |
| **Terompet Perang** | 0 | Horn | Menggandakan (×2) total Power seluruh unit di 1 baris pilihan Anda. |
| **Boneka Umpan** | 0 | Decoy | Tukar dengan 1 unit non-Hero di papan, kembalikan ke tangan Anda. |

---

## 6. Tips Strategi

### 6.1 Umum
- **Jangan habiskan semua kartu di Ronde 1.** Simpan kartu kuat untuk ronde final.
- **Spy di ronde awal** sangat efektif — korbankan sedikit Power untuk mendapat 2 kartu.
- **Pusaka dimainkan di Ronde 1** karena bertahan hingga akhir permainan.
- **Mantra dimainkan lebih awal** agar buff-nya terasa sepanjang ronde.

### 6.2 Per Kerajaan
| Kerajaan | Tips |
|----------|------|
| **Majapahit** | Simpan 3 Bhayangkara, mainkan bersamaan untuk ledakan 36 Power di Melee. |
| **Sriwijaya** | Gunakan 3 Spy di ronde 1-2 untuk card advantage masif (ambil 6 kartu!). Korbankan ronde awal, dominasi ronde 3. |
| **Mataram** | Gunakan Weather untuk menghancurkan baris terkuat lawan. 2 Medic memungkinkan sustain jangka panjang. |
| **Pajajaran** | Banjiri papan dengan Muster + Agile. Hindari cuaca dengan memindahkan Pasukan Sunda ke baris aman. |

---

## 7. Tingkat Kesulitan

| Mode | Efek |
|------|------|
| **Mudah** | AI menggunakan deck standar. |
| **Sedang** | AI menggunakan deck standar. |
| **Sulit** | AI mendapat **duplikat Hero** dan **Spy tambahan** — deck lebih kuat secara statistik. |

> **Catatan:** Kecerdasan AI tidak berubah di setiap mode. Yang berubah hanya **komposisi deck** — sesuai filosofi desain Gwent asli (Silver et al., 2016).
