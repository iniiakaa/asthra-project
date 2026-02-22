# Game Design Document (GDD): ASTHRA (अस्त्र)
## *Senjata Ilahi — A Tactical Card Game of Nusantara*

## 1. Ringkasan Game
**ASTHRA** (dari bahasa Sanskerta अस्त्र, "Senjata Ilahi/Proyektil Surgawi") adalah permainan kartu taktis berbasis kerajaan-kerajaan legendaris Nusantara. Dua pemain (Pemain vs AI) saling berhadapan memimpin faksi kerajaan masing-masing dalam pertarungan strategi. Nama "Asthra" dipilih karena dalam mitologi Hindu-Buddha, Asthra adalah senjata supranatural yang dijaga oleh dewa — sesuai dengan latar belakang kerajaan Hindu-Buddha Indonesia yang menjadi fondasi game ini.

Pemenang ditentukan oleh siapa yang memenangkan **2 ronde dari maksimal 3 ronde** pertandingan (Best of Three). Game ini dikembangkan menggunakan teknologi web (HTML, CSS, JavaScript) dengan aset berbasis ikon.

## 2. Core Mechanics
*   **Best of Three**: Game terdiri dari 3 ronde. Pemain yang menang 2 ronde memenangkan pertandingan.
*   **Sistem Poin**: Pemenang setiap ronde adalah yang memiliki total Power kartu tertinggi di arena saat kedua pemain "Pass."
*   **Resource Management**: Pemain memulai dengan 10 kartu dan tidak mengambil kartu baru tiap ronde kecuali melalui efek tertentu (Spy, Karma, **Pusaka**).
*   **Barisan (Rows)**: Melee (Jarak Dekat), Ranged (Jarak Jauh), Siege (Pengepungan), dan **Mantra** (Spiritual).
*   **Efek Cuaca**: Menurunkan Power semua kartu non-Hero di barisan tertentu menjadi 1.
*   **Auto-Pass**: Jika kartu di tangan habis, pemain/AI otomatis Pass.

## 3. Unique Selling Points (Pembeda dari Gwent)

### 3.1 Pusaka System 🗡️
Setiap faksi memiliki 1 kartu **Pusaka** (senjata pusaka legendaris) yang **bertahan antar ronde** — tidak ikut dibersihkan saat pergantian ronde. Pusaka kebal terhadap efek cuaca. Ini memberikan "jangkar strategis" yang harus diperhitungkan pemain di setiap ronde.

### 3.2 Mantra Row 🔮
Baris ke-4 khusus yang **tidak berkontribusi power secara langsung**, tetapi mem-**buff seluruh baris lain** sebesar +1 per kartu Mantra. Pemain harus memutuskan: apakah menginvestasikan kartu ke Mantra untuk buff massal, atau langsung memainkan unit ke barisan tempur?

### 3.3 Karma Mechanic ⚖️
Jika seorang pemain kalah di suatu ronde dengan **selisih lebih dari 15 poin**, pemain yang kalah **mengambil 2 kartu ekstra** dari deck di ronde berikutnya. Ini mencegah *blow-out* dan menambah kedalaman strategis ("menang secukupnya").

### 3.4 Tantangan Duel ⚔️
Sekali per game, pemain dapat menginisiasi **Tantangan Duel** yang menargetkan 1 kartu musuh spesifik. Kedua kartu dibandingkan power — yang lebih rendah dihancurkan. Menambahkan elemen *targeted removal* dan *mind-game* yang tidak ada di Gwent.

## 4. Faksi & Kerajaan Nusantara

### 4.1 Kerajaan Majapahit (1293–1527)
*   **Lore**: Imperium terbesar di Asia Tenggara, berpusat di Jawa Timur. Dipersatukan oleh Sumpah Palapa dari Gajah Mada.
*   **Strategi**: Tight Bond + penguasaan baris Siege.
*   **Passive**: Setelah menang ronde, mengambil 1 kartu ekstra dari deck.
*   **Tokoh**: Gajah Mada, Tribhuwana Tunggadewi, Raden Wijaya, Adityawarman, Empu Gandring.
*   **Pusaka**: *Keris Mpu Gandring* (Power 7, bertahan antar ronde).
*   **Strategi AI**: Menumpuk Prajurit Bhayangkara (Tight Bond) di satu ronde ledakan. Menahan kartu untuk serangan terkonsentrasi.

### 4.2 Kerajaan Sriwijaya (650–1377)
*   **Lore**: Kerajaan maritim raksasa yang menguasai Selat Malaka dan jalur perdagangan kuno.
*   **Strategi**: Spy + manipulasi card advantage.
*   **Passive**: Menang jika skor ronde seri (intelijen maritim).
*   **Tokoh**: Dapunta Hyang Sri Jayanasa, Balaputradewa, Laksamana, Mata-Mata Sriwijaya.
*   **Pusaka**: *Mandala Sriwijaya* (Power 5, bertahan antar ronde).
*   **Strategi AI**: Agresif menyebarkan Spy di ronde awal untuk menimbun card advantage, lalu dominasi di ronde akhir.

### 4.3 Kerajaan Mataram Kuno (752–1006)
*   **Lore**: Kerajaan pembangun candi megah Borobudur dan Prambanan. Pusat spiritualitas dan kekuatan mistik Jawa.
*   **Strategi**: Weather + Medic + kontrol spiritual.
*   **Passive**: Saat kalah ronde, secara acak menghidupkan 1 unit dari discard pile.
*   **Tokoh**: Rakai Pikatan, Pramodhawardhani, Empu Bharada, Empu Sendok, Penari Sakral.
*   **Pusaka**: *Arca Borobudur* (Power 6, bertahan antar ronde).
*   **Strategi AI**: Mengontrol papan dengan cuaca, memulihkan unit kunci via Medic, bermain sabar untuk ronde panjang.

### 4.4 Kerajaan Pajajaran / Sunda (669–1579)
*   **Lore**: Kerajaan Sunda di tatar Parahyangan. Terkenal dengan strategi gerilya hutan dan pasukan lincah.
*   **Strategi**: Agile + Muster swarm.
*   **Passive**: Bermain duluan di awal setiap ronde (keunggulan inisiatif).
*   **Tokoh**: Prabu Siliwangi, Kian Santang, Nyi Roro Kidul, Badak Pajajaran.
*   **Pusaka**: *Kujang Pajajaran* (Power 6, bertahan antar ronde).
*   **Strategi AI**: Membanjiri papan dengan Muster dan unit Agile, memanfaatkan fleksibilitas baris untuk menghindari cuaca.

## 5. Sistem Kesulitan AI
*   **Easy/Medium**: AI memiliki deck standar.
*   **Hard**: Algoritma AI **tidak berubah**. Deck AI di-override dengan lebih banyak kartu Hero, Spy, dan Pusaka dengan Power lebih tinggi. Filosofi ini mengikuti desain asli Gwent di The Witcher 3 — meningkatkan kesulitan melalui kualitas deck, bukan kompleksitas algoritma.

## 6. Flow Interface & UI
*   **Panel Info**: Menampilkan skor total (hijau jika menang, merah jika kalah), jumlah kartu **HAND** & **DECK** secara prominent, sisa nyawa/gem.
*   **Board**: 8 baris total (4 baris AI + 4 baris Pemain, termasuk Mantra Row).
*   **Indikator Giliran**: Lencana di tengah board ("YOUR TURN" / "AI THINKING...").
*   **Hand**: Kartu di tangan dengan hover tooltip yang menjelaskan skill/ability.
*   **SFX**: Audio sintetis via Web Audio API.

## 7. Referensi Jurnal AI Game

| # | Referensi | Relevansi |
|---|-----------|-----------|
| 1 | Cowling, P.I., Powley, E.J., Whitehouse, D. (2012). "Information Set Monte Carlo Tree Search." *IEEE Trans. on Computational Intelligence and AI in Games*, 4(2), 120–143. | Algoritma ISMCTS untuk card game dengan informasi tidak sempurna — fondasi teoritis AI yang robust |
| 2 | Long, J.R., Sturtevant, N.R., Buro, M., Furtak, T. (2010). "Understanding the Success of Perfect Information Monte Carlo Sampling in Game Tree Search." *Proc. AAAI Conference on AI*. | Menjelaskan determinization — teknik sampling hidden information untuk AI card game |
| 3 | Ward, C.D., Cowling, P.I. (2009). "Monte Carlo Search Applied to Card Selection in Magic: The Gathering." *IEEE CIG 2009*. | MCTS diterapkan pada commercial TCG — relevan untuk perbandingan dengan pendekatan rule-based |
| 4 | Robilliard, D., Fonlupt, C., Teytaud, F. (2014). "Monte-Carlo Tree Search for Scopone." *IEEE CIG 2014*. | Perbandingan MCTS vs rule-based di card game — validasi bahwa rule-based efektif untuk game casual |
| 5 | Świechowski, M., et al. (2023). "Monte Carlo Tree Search: A Review of Recent Modifications and Applications." *Artificial Intelligence Review*, 56, 2497–2562. | Survei komprehensif MCTS modern — referensi state-of-the-art |
| 6 | Yannakakis, G.N., Togelius, J. (2018). *Artificial Intelligence and Games*. Springer. | Buku teks AI game — mencakup rule-based, MCTS, dan Reinforcement Learning |
| 7 | Silver, D., et al. (2016). "Mastering the Game of Go with Deep Neural Networks and Tree Search." *Nature*, 529, 484–489. | Membuktikan MCTS + NN efektif di game kompleks — inspirasi arsitektur AI masa depan |

> **Catatan Desain AI**: Game ASTHRA menggunakan pendekatan **Rule-Based AI** dengan faction-specific behavior, bukan MCTS. Ini dipilih karena: (1) efektif untuk game kasual berbasis web (Robilliard et al., 2014), (2) tidak membutuhkan overhead komputasi tinggi, dan (3) memberikan pengalaman bermain yang "berkarakter" sesuai faksi (Yannakakis & Togelius, 2018). Pada pengembangan lanjutan, teknik ISMCTS (Cowling et al., 2012) dapat diintegrasikan untuk tingkat kesulitan "Master."
