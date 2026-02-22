# Technical Design Document (TDD): ASTHRA (अस्त्र)

## 1. Arsitektur Teknologi
**Single Page Application (SPA)** menggunakan teknologi web vanilla.

### Stack:
*   **HTML5**: Struktur UI (Board 4-row + Mantra, Menu, Modal)
*   **CSS3**: Styling dengan palet warna Nusantara (batik gold, temple stone, jungle green, ocean teal)
*   **JavaScript (ES6+)**: Game engine, AI controller, DOM rendering
*   **Web Audio API**: SFX synthesizer (tanpa file audio eksternal)

## 2. Game State Model
```javascript
const G = {
    phase: 'menu' | 'playing' | 'gameover',
    turn: 'player' | 'ai',
    round: 1-3,
    difficulty: 'easy' | 'medium' | 'hard',
    weather: { melee: bool, ranged: bool, siege: bool },
    duelUsed: { player: bool, ai: bool },  // Tantangan Duel (1× per game)
    karmaBonus: { player: 0, ai: 0 },       // Karma extra draw
    player/ai: {
        faction, deck[], hand[], discard[],
        board: { melee[], ranged[], siege[], mantra[] },
        horn: { melee, ranged, siege },
        passed: bool, lives: 2, score: 0
    }
}
```

## 3. Data Structure: Card
```json
{
    "id": "mjp_gajah_mada",
    "name": "Gajah Mada",
    "power": 10,
    "faction": "majapahit",
    "type": "unit",
    "row": "melee",
    "ability": "hero",
    "hero": true,
    "icon": "fa-chess-king",
    "pusaka": false
}
```
Tipe ability: `hero`, `spy`, `medic`, `muster`, `tight_bond`, `morale`, `weather_*`, `horn`, `decoy`, `pusaka`.

## 4. Unique Mechanics Implementation

### 4.1 Pusaka System
*   Kartu dengan `pusaka: true` **tidak dihapus** dari board saat `clearBoard()` di `resolveRound()`.
*   Pusaka kebal weather (diperlakukan seperti Hero untuk kalkulasi skor).
*   Setiap faksi punya 1 Pusaka di deck.

### 4.2 Mantra Row
*   Baris ke-4: `board.mantra[]`. Hanya menerima kartu dengan `row: 'mantra'`.
*   **Buff**: Setiap kartu di Mantra Row memberi **+1 Power** ke semua unit di 3 baris lain (melee, ranged, siege).
*   Kalkulasi: `totalScore = rowScores + (mantraCount × unitCount)`.

### 4.3 Karma Mechanic
*   Di `resolveRound()`, jika selisih skor > 15: `loser.karmaBonus += 2`.
*   Di awal ronde berikutnya, pemain yang mendapat karma mengambil kartu ekstra dari deck.

### 4.4 Tantangan Duel
*   **Trigger**: Pemain memilih kartu dari hand + menargetkan 1 kartu musuh non-Hero di board.
*   **Resolution**: Bandingkan power — yang lebih rendah destroyed (masuk discard).
*   Seri = keduanya destroyed.
*   `G.duelUsed[side] = true` setelah dipakai. Hanya 1× per game per pemain.

## 5. AI Design (Rule-Based Faction Behavior)

### 5.1 Pass Logic
```js
function aiShouldPass() {
    const diff = ai.score - player.score;
    if (diff > 20 && ai.hand.length <= 3) return true;
    if (diff > 30) return true;
    if (player.passed && diff > 0) return true;
    if (G.round === 1 && diff > 15 && ai.hand.length > 2) return true;
    return false;
}
```

### 5.2 Faction AI
```js
function aiMajapahit(hand) {
    // 1. Bond (jika ada match di board) → 2. Spy (ronde 1-2) → 3. Siege terkuat → 4. Fallback
    const bond = hand.find(c => c.ability==='tight_bond' && G.ai.board[c.row]?.some(b => b.bondTag===c.bondTag));
    if (bond) return bond;
    if (G.round<=2) { const spy=hand.find(c=>c.ability==='spy'); if(spy) return spy; }
    const siege = hand.filter(c=>c.row==='siege'&&c.ability!=='spy');
    return siege.length ? siege.reduce((a,b)=>a.power>b.power?a:b) : aiHighestPower(hand);
}

function aiSriwijaya(hand) {
    // 1. Spy agresif (ronde 1-2) → 2. Medic → 3. Fallback
    if (G.round<=2) { const spy=hand.find(c=>c.ability==='spy'); if(spy) return spy; }
    const medic=hand.find(c=>c.ability==='medic');
    if (medic && G.ai.discard.some(c=>!c.hero)) return medic;
    return aiHighestPower(hand);
}

function aiMataram(hand) {
    // 1. Weather (target baris lawan >10) → 2. Medic → 3. Mantra (max 2) → 4. Fallback
    const w=aiBestWeather(hand); if(w) return w;
    const medic=hand.find(c=>c.ability==='medic');
    if (medic && G.ai.discard.some(c=>!c.hero)) return medic;
    const mantra=hand.find(c=>c.row==='mantra');
    if (mantra && G.ai.board.mantra.length<2) return mantra;
    return aiHighestPower(hand);
}

function aiPajajaran(hand) {
    // 1. Muster (flood papan) → 2. Spy (ronde 1-2) → 3. Agile → 4. Fallback
    const muster=hand.find(c=>c.ability==='muster'); if(muster) return muster;
    if (G.round<=2) { const spy=hand.find(c=>c.ability==='spy'); if(spy) return spy; }
    const agile=hand.find(c=>c.row==='agile'); if(agile) return agile;
    return aiHighestPower(hand);
}
```

### 5.3 Helper Functions
```js
function aiBestWeather(hand) {
    // Target baris lawan yang belum kena weather & bernilai >10
    const rows = { melee: calcRowScore(...), ranged: ..., siege: ... };
    const map = { weather_frost:'melee', weather_fog:'ranged', weather_rain:'siege' };
    // Return kartu weather yang menarget baris paling bernilai, atau null
}

function aiPickAgileRow() {
    // Hindari weather aktif, sebarkan unit merata antara melee/ranged
}

function aiBestHornRow() {
    // Return baris dengan skor tertinggi yang belum di-horn
}

function aiHighestPower(hand) {
    // Return unit dengan power terbesar, fallback ke weather card
}
```

### 5.4 Hard Mode
Deck AI mendapat duplikat Hero + 1 Spy ekstra. Algoritma tidak berubah — sesuai filosofi Gwent (Silver et al., 2016).

## 6. File Structure
```
/gwent-clone
├── index.html        (UI: Menu + Board 4-row + Modal)
├── style.css         (Styling Nusantara-themed)
├── GDD.md            (Game Design Document)
├── TDD.md            (Technical Design Document)
└── js/
    ├── data.js       (Database kartu 4 kerajaan + Deck Builder)
    ├── script.js     (Game Engine + AI + DOM Renderer)
    └── sfx.js        (Web Audio API SFX Synthesizer)
```

## 7. Referensi Teknis AI

1.  Cowling, P.I., Powley, E.J., Whitehouse, D. (2012). *Information Set MCTS*. IEEE TCIAIG, 4(2), 120–143.
2.  Long, J.R., et al. (2010). *Perfect Information MC Sampling in Game Trees*. AAAI.
3.  Ward, C.D., Cowling, P.I. (2009). *MC Search in Magic: The Gathering*. IEEE CIG.
4.  Robilliard, D., et al. (2014). *MCTS for Scopone*. IEEE CIG.
5.  Świechowski, M., et al. (2023). *MCTS Review*. AI Review, 56, 2497–2562.
6.  Yannakakis, G.N., Togelius, J. (2018). *AI and Games*. Springer.
7.  Silver, D., et al. (2016). *Mastering Go with Deep NN and Tree Search*. Nature, 529.

> **Justifikasi**: Rule-based AI dipilih karena efektif untuk game kasual (Robilliard et al., 2014), ringan secara komputasi, dan menghasilkan behavior AI yang "berkarakter" per faksi (Yannakakis & Togelius, 2018). ISMCTS (Cowling et al., 2012) dapat diintegrasikan di masa depan untuk mode "Master".
