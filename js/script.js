// ============================================================
// ASTHRA — Game Engine (Senjata Ilahi Nusantara)
// ============================================================
'use strict';

// ===== GAME STATE =====
const G = {
    phase: 'menu', turn: 'player', round: 1,
    difficulty: 'medium',
    weather: { melee: false, ranged: false, siege: false },
    duelUsed: { player: false, ai: false },
    karmaBonus: { player: 0, ai: 0 },
    selectedCard: null, selectionMode: null,
    player: null, ai: null
};

function createSide(faction, difficulty) {
    const deck = buildDeck(faction, difficulty);
    const hand = deck.splice(0, 10);
    return {
        faction, deck, hand, discard: [],
        board: { melee: [], ranged: [], siege: [], mantra: [] },
        horn: { melee: false, ranged: false, siege: false },
        passed: false, lives: 2, score: 0
    };
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    // Faction selection
    document.querySelectorAll('.faction-card').forEach(el => {
        el.addEventListener('click', () => {
            document.querySelectorAll('.faction-card').forEach(e => e.classList.remove('selected'));
            el.classList.add('selected');
            SFX.click();
        });
    });
    // Difficulty
    document.querySelectorAll('.diff-btn').forEach(el => {
        el.addEventListener('click', () => {
            document.querySelectorAll('.diff-btn').forEach(e => e.classList.remove('active'));
            el.classList.add('active');
            G.difficulty = el.dataset.diff;
            SFX.click();
        });
    });
    // Start
    document.getElementById('btn-start').addEventListener('click', startGame);
    document.getElementById('btn-pass').addEventListener('click', onPass);
    // Click away to deselect
    document.addEventListener('click', () => { if (G.selectedCard) clearSelection(); });
});

function startGame() {
    const sel = document.querySelector('.faction-card.selected');
    if (!sel) { toast('Pilih kerajaan terlebih dahulu!'); return; }
    const pFaction = sel.dataset.faction;
    const aiFaction = pickAIFaction(pFaction);
    G.player = createSide(pFaction, G.difficulty);
    G.ai = createSide(aiFaction, G.difficulty);
    G.phase = 'playing'; G.round = 1; G.turn = 'player';
    G.weather = { melee: false, ranged: false, siege: false };
    G.duelUsed = { player: false, ai: false };
    G.karmaBonus = { player: 0, ai: 0 };
    G.selectedCard = null; G.selectionMode = null;
    // Karma bonus from previous rounds (first round = 0)
    // Apply Pajajaran passive: always go first
    if (G.ai.faction === 'pajajaran') G.turn = 'ai';
    if (G.player.faction === 'pajajaran') G.turn = 'player';
    // Set UI labels
    const pF = FACTIONS[pFaction], aF = FACTIONS[aiFaction];
    document.getElementById('player-faction-label').textContent = pF.name;
    document.getElementById('ai-faction-label').textContent = aF.name;
    document.getElementById('player-faction-icon').innerHTML = `<i class="fa-solid ${pF.icon}"></i>`;
    document.getElementById('ai-faction-icon').innerHTML = `<i class="fa-solid ${aF.icon}"></i>`;
    document.getElementById('menu-screen').classList.add('hidden');
    document.getElementById('game-screen').classList.remove('hidden');
    renderAll();
    SFX.gameStart();
    toast(`Ronde ${G.round} — ${G.turn === 'player' ? 'Giliran Anda!' : 'Lawan memulai!'}`);
    if (G.turn === 'ai') setTimeout(aiTurn, 800);
}

// ===== PLAY CARD =====
function playCard(card, targetRow, side) {
    const s = side === 'player' ? G.player : G.ai;
    const opp = side === 'player' ? G.ai : G.player;
    // Remove from hand
    s.hand = s.hand.filter(c => c.uid !== card.uid);
    // Handle special cards
    if (card.ability && card.ability.startsWith('weather_') && card.row === 'special') {
        if (card.ability === 'weather_frost') { G.weather.melee = true; SFX.weather(); }
        else if (card.ability === 'weather_fog') { G.weather.ranged = true; SFX.weather(); }
        else if (card.ability === 'weather_rain') { G.weather.siege = true; SFX.weather(); }
        else if (card.ability === 'weather_clear') { G.weather = { melee: false, ranged: false, siege: false }; SFX.weather(); }
        s.discard.push(card);
        renderAll(); endTurn(side); return;
    }
    // Weather cards that are also units (faction weather like Empu Bharada)
    if (card.ability && card.ability.startsWith('weather_') && card.row !== 'special') {
        const wMap = { weather_frost: 'melee', weather_fog: 'ranged', weather_rain: 'siege' };
        if (wMap[card.ability]) G.weather[wMap[card.ability]] = true;
        SFX.weather();
        const r = card.row;
        s.board[r].push(card);
        renderAll(); endTurn(side); return;
    }
    if (card.ability === 'horn') {
        s.horn[targetRow] = true;
        s.discard.push(card);
        SFX.horn(); renderAll(); endTurn(side); return;
    }
    if (card.ability === 'decoy') {
        const targetUid = targetRow; // targetRow is card uid for decoy
        let found = null, foundRow = null;
        ['melee', 'ranged', 'siege', 'mantra'].forEach(r => {
            const idx = s.board[r].findIndex(c => c.uid === targetUid);
            if (idx >= 0) { found = s.board[r].splice(idx, 1)[0]; foundRow = r; }
        });
        if (found) { s.hand.push(found); s.board[foundRow].push(card); }
        SFX.cardPlay(); renderAll(); endTurn(side); return;
    }
    // Spy: place on opponent's board
    if (card.ability === 'spy') {
        const r = (card.row === 'agile') ? (targetRow || 'melee') : card.row;
        opp.board[r].push(card);
        for (let i = 0; i < 2; i++) { if (s.deck.length) s.hand.push(s.deck.pop()); }
        SFX.spy();
        toast(side === 'player' ? 'Mata-mata dikirim! Ambil 2 kartu.' : 'Lawan mengirim mata-mata!');
        renderAll(); endTurn(side); return;
    }
    // Mantra card
    if (card.row === 'mantra' || card.ability === 'mantra') {
        s.board.mantra.push(card);
        SFX.cardPlay();
        toast(side === 'player' ? 'Mantra aktif! +1 buff ke seluruh barisan.' : 'Lawan mengaktifkan Mantra!');
        renderAll();
        handleMedic(card, s, side, () => endTurn(side));
        return;
    }
    // Unit card
    const r = (card.row === 'agile') ? (targetRow || 'melee') : card.row;
    s.board[r].push(card);
    SFX.cardPlay();
    // Muster
    if (card.ability === 'muster' && card.musterTag) {
        const tag = card.musterTag;
        const fromHand = s.hand.filter(c => c.musterTag === tag);
        const fromDeck = s.deck.filter(c => c.musterTag === tag);
        fromHand.forEach(c => { s.hand = s.hand.filter(x => x.uid !== c.uid); s.board[r].push(c); });
        fromDeck.forEach(c => { s.deck = s.deck.filter(x => x.uid !== c.uid); s.board[r].push(c); });
        if (fromHand.length + fromDeck.length > 0) { SFX.muster(); toast(`Muster! ${fromHand.length + fromDeck.length} sekutu dipanggil!`); }
    }
    renderAll();
    // Medic
    handleMedic(card, s, side, () => endTurn(side));
}

function handleMedic(card, s, side, cb) {
    if (card.ability !== 'medic') { cb(); return; }
    const revivable = s.discard.filter(c => !c.hero && !c.pusaka && c.row !== 'special');
    if (revivable.length === 0) { cb(); return; }
    if (side === 'ai') {
        const pick = revivable.reduce((a, b) => a.power > b.power ? a : b);
        s.discard = s.discard.filter(c => c.uid !== pick.uid);
        const r = pick.row === 'agile' ? 'melee' : (pick.row === 'mantra' ? 'mantra' : pick.row);
        s.board[r].push(pick);
        SFX.medic();
        toast(`Lawan menghidupkan ${pick.name}!`);
        cb(); return;
    }
    if (revivable.length > 0) {
        const pick = revivable[Math.floor(Math.random() * revivable.length)];
        s.discard = s.discard.filter(c => c.uid !== pick.uid);
        const r = pick.row === 'agile' ? 'melee' : (pick.row === 'mantra' ? 'mantra' : pick.row);
        s.board[r].push(pick);
        SFX.medic();
        toast(`Menghidupkan ${pick.name}!`);
    }
    cb();
}

// ===== SCORE CALCULATION =====
function calcRowScore(cards, isWeather, hasHorn) {
    let total = 0;
    const bondGroups = {};
    cards.forEach(card => {
        let p = card.power;
        if (isWeather && !card.hero && !card.pusaka) p = 1;
        if (card.ability === 'tight_bond' && card.bondTag) {
            bondGroups[card.bondTag] = (bondGroups[card.bondTag] || 0) + 1;
        }
        total += p;
    });
    // Bond multiplier
    cards.forEach(card => {
        if (card.ability === 'tight_bond' && card.bondTag && bondGroups[card.bondTag] > 1) {
            let p = card.power;
            if (isWeather && !card.hero && !card.pusaka) p = 1;
            total += p * (bondGroups[card.bondTag] - 1);
        }
    });
    // Morale
    const moraleCount = cards.filter(c => c.ability === 'morale').length;
    const nonMorale = cards.filter(c => c.ability !== 'morale' && !c.hero && !c.pusaka).length;
    total += moraleCount * nonMorale;
    // Horn
    if (hasHorn) total *= 2;
    return total;
}

function calcTotalScore(side) {
    const s = side === 'player' ? G.player : G.ai;
    let total = 0;
    const mantraCount = s.board.mantra.length;
    let unitCount = 0;
    ['melee', 'ranged', 'siege'].forEach(r => {
        const rowScore = calcRowScore(s.board[r], G.weather[r], s.horn[r]);
        total += rowScore;
        unitCount += s.board[r].length;
    });
    // Mantra buff: +1 per mantra card per unit in other rows
    total += mantraCount * unitCount;
    // Add mantra row card powers
    s.board.mantra.forEach(c => { total += c.power; });
    return total;
}

function updateScores() {
    G.player.score = calcTotalScore('player');
    G.ai.score = calcTotalScore('ai');
}

// ===== TURN MANAGEMENT =====
function endTurn(side) {
    updateScores();
    const opp = side === 'player' ? 'ai' : 'player';
    const oppS = opp === 'player' ? G.player : G.ai;
    if (G.player.passed && G.ai.passed) { renderAll(); resolveRound(); return; }
    if (oppS.passed) {
        G.turn = side;
    } else {
        G.turn = opp;
    }
    // Auto-pass if current turn player has no cards
    const cur = G.turn === 'player' ? G.player : G.ai;
    if (cur.hand.length === 0 && !cur.passed) {
        cur.passed = true;
        SFX.pass();
        toast(G.turn === 'player' ? 'Kartu habis — otomatis pass.' : 'Kartu lawan habis — otomatis pass.');
        if (G.player.passed && G.ai.passed) { renderAll(); resolveRound(); return; }
        G.turn = G.turn === 'player' ? 'ai' : 'player';
        const other = G.turn === 'player' ? G.player : G.ai;
        if (other.hand.length === 0 && !other.passed) {
            other.passed = true;
            renderAll(); resolveRound(); return;
        }
    }
    renderAll();
    if (G.turn === 'ai') setTimeout(aiTurn, 800);
}

function onPass() {
    if (G.phase !== 'playing' || G.turn !== 'player' || G.player.passed) return;
    G.player.passed = true;
    SFX.pass();
    toast('Anda melewati giliran.');
    renderAll();
    if (G.ai.passed) { resolveRound(); return; }
    G.turn = 'ai';
    setTimeout(aiTurn, 800);
}

// ===== ROUND RESOLUTION =====
function resolveRound() {
    updateScores();
    const pScore = G.player.score, aScore = G.ai.score;
    let winner;
    // Sriwijaya passive: wins ties
    if (pScore === aScore) {
        if (G.player.faction === 'sriwijaya') winner = 'player';
        else if (G.ai.faction === 'sriwijaya') winner = 'ai';
        else winner = 'draw';
    } else {
        winner = pScore > aScore ? 'player' : 'ai';
    }
    if (winner === 'draw') { G.player.lives--; G.ai.lives--; }
    else if (winner === 'player') { G.ai.lives--; }
    else { G.player.lives--; }

    // Karma mechanic: if score diff > 15, loser draws 2 extra
    const diff = Math.abs(pScore - aScore);
    if (diff > 15) {
        const loser = (winner === 'player') ? 'ai' : 'player';
        if (winner !== 'draw') {
            G.karmaBonus[loser] += 2;
            toast(`Karma! ${loser === 'player' ? 'Anda' : 'Lawan'} mendapat 2 kartu ekstra ronde depan.`);
        }
    }

    // Majapahit passive: draw 1 extra after winning
    if (winner === 'player' && G.player.faction === 'majapahit' && G.player.deck.length > 0) {
        G.player.hand.push(G.player.deck.pop());
        toast('Sumpah Palapa! Ambil 1 kartu ekstra.');
    }
    if (winner === 'ai' && G.ai.faction === 'majapahit' && G.ai.deck.length > 0) {
        G.ai.hand.push(G.ai.deck.pop());
    }

    // Mataram passive: revive 1 random unit after losing
    if (winner !== 'draw') {
        const loserSide = winner === 'player' ? G.ai : G.player;
        if (loserSide.faction === 'mataram') {
            const revivable = loserSide.discard.filter(c => !c.hero && !c.pusaka && c.row !== 'special');
            if (revivable.length > 0) {
                const pick = revivable[Math.floor(Math.random() * revivable.length)];
                loserSide.discard = loserSide.discard.filter(c => c.uid !== pick.uid);
                loserSide.hand.push(pick);
                const name = winner === 'player' ? 'Lawan' : 'Anda';
                toast(`Borobudur! ${name} menghidupkan ${pick.name}.`);
            }
        }
    }

    // Clear board (except Pusaka)
    clearBoard(G.player);
    clearBoard(G.ai);
    G.weather = { melee: false, ranged: false, siege: false };
    G.player.horn = { melee: false, ranged: false, siege: false };
    G.ai.horn = { melee: false, ranged: false, siege: false };
    G.player.passed = false; G.ai.passed = false;
    updateScores();
    renderAll();

    if (winner === 'player') SFX.roundWin(); else SFX.roundLose();
    const msg = winner === 'draw' ? 'Seri! Keduanya kehilangan gem.' :
        winner === 'player' ? `Anda memenangkan Ronde ${G.round}!` : `Lawan memenangkan Ronde ${G.round}!`;
    if (G.player.lives <= 0 || G.ai.lives <= 0 || G.round >= 3) {
        showModal('Ronde Selesai', msg, () => showGameOver(), 'Lihat Hasil');
    } else {
        G.round++;
        // Apply karma bonus draws
        for (let i = 0; i < G.karmaBonus.player; i++) { if (G.player.deck.length) G.player.hand.push(G.player.deck.pop()); }
        for (let i = 0; i < G.karmaBonus.ai; i++) { if (G.ai.deck.length) G.ai.hand.push(G.ai.deck.pop()); }
        G.karmaBonus = { player: 0, ai: 0 };
        // Pajajaran goes first
        if (G.player.faction === 'pajajaran') G.turn = 'player';
        else if (G.ai.faction === 'pajajaran') G.turn = 'ai';
        else G.turn = winner === 'player' ? 'player' : (winner === 'ai' ? 'ai' : 'player');
        showModal('Ronde Selesai', msg, () => {
            renderAll();
            toast(`Ronde ${G.round} — ${G.turn === 'player' ? 'Giliran Anda!' : 'Lawan memulai!'}`);
            if (G.turn === 'ai') setTimeout(aiTurn, 800);
        }, 'Ronde Berikutnya');
    }
}

function clearBoard(side) {
    ['melee', 'ranged', 'siege', 'mantra'].forEach(r => {
        const kept = [];
        side.board[r].forEach(c => {
            if (c.pusaka) { kept.push(c); }
            else { side.discard.push(c); }
        });
        side.board[r] = kept;
    });
}

function showGameOver() {
    let msg;
    if (G.player.lives <= 0 && G.ai.lives <= 0) { msg = "Seri!"; SFX.roundLose(); }
    else if (G.ai.lives <= 0) { msg = 'Anda Menang!'; SFX.gameWin(); }
    else { msg = 'Anda Kalah!'; SFX.gameLose(); }
    G.phase = 'gameover';
    showModal('Pertandingan Selesai', msg, () => {
        document.getElementById('game-screen').classList.add('hidden');
        document.getElementById('menu-screen').classList.remove('hidden');
    }, 'Main Lagi');
}

// ===== AI =====
function aiTurn() {
    if (G.phase !== 'playing' || G.turn !== 'ai' || G.ai.passed) return;
    if (aiShouldPass()) {
        G.ai.passed = true;
        SFX.pass();
        toast('Lawan melewati giliran.');
        renderAll();
        if (G.player.passed) { resolveRound(); return; }
        G.turn = 'player'; renderAll();
        return;
    }
    const hand = G.ai.hand;
    if (hand.length === 0) { G.ai.passed = true; toast('Kartu lawan habis.'); renderAll(); if (G.player.passed) resolveRound(); else { G.turn = 'player'; renderAll(); } return; }
    let card = null;
    const faction = G.ai.faction;
    if (faction === 'majapahit') card = aiMajapahit(hand);
    else if (faction === 'sriwijaya') card = aiSriwijaya(hand);
    else if (faction === 'mataram') card = aiMataram(hand);
    else if (faction === 'pajajaran') card = aiPajajaran(hand);
    else card = aiHighestPower(hand);
    if (!card) card = hand[0];

    // Determine target row for AI
    let targetRow = card.row;
    if (card.row === 'agile') targetRow = aiPickAgileRow();
    if (card.ability === 'horn') targetRow = aiBestHornRow();

    playCard(card, targetRow, 'ai');
}

function aiShouldPass() {
    const s = G.ai, p = G.player;
    if (s.hand.length === 0) return true;
    updateScores();
    const diff = s.score - p.score;
    // If winning by large margin with few cards, pass to save resources
    if (diff > 20 && s.hand.length <= 3) return true;
    if (diff > 30) return true;
    if (p.passed && diff > 0) return true;
    // Early rounds: pass if very ahead to save cards
    if (G.round === 1 && diff > 15 && s.hand.length > 2) return true;
    return false;
}

function aiMajapahit(hand) {
    const bond = hand.find(c => c.ability === 'tight_bond' && c.bondTag &&
        G.ai.board[c.row]?.some(b => b.bondTag === c.bondTag));
    if (bond) return bond;
    if (G.round <= 2) { const spy = hand.find(c => c.ability === 'spy'); if (spy) return spy; }
    const siege = hand.filter(c => c.row === 'siege' && c.ability !== 'spy');
    if (siege.length) return siege.reduce((a, b) => a.power > b.power ? a : b);
    return aiHighestPower(hand);
}

function aiSriwijaya(hand) {
    const spy = hand.find(c => c.ability === 'spy');
    if (spy && G.round <= 2) return spy;
    const medic = hand.find(c => c.ability === 'medic');
    if (medic && G.ai.discard.filter(c => !c.hero && c.row !== 'special').length > 0) return medic;
    return aiHighestPower(hand);
}

function aiMataram(hand) {
    const w = aiBestWeather(hand);
    if (w) return w;
    const medic = hand.find(c => c.ability === 'medic');
    if (medic && G.ai.discard.filter(c => !c.hero && c.row !== 'special').length > 0) return medic;
    const mantra = hand.find(c => c.row === 'mantra');
    if (mantra && G.ai.board.mantra.length < 2) return mantra;
    return aiHighestPower(hand);
}

function aiPajajaran(hand) {
    const muster = hand.find(c => c.ability === 'muster');
    if (muster) return muster;
    const spy = hand.find(c => c.ability === 'spy');
    if (spy && G.round <= 2) return spy;
    const agile = hand.find(c => c.row === 'agile');
    if (agile) return agile;
    return aiHighestPower(hand);
}

function aiHighestPower(hand) {
    const units = hand.filter(c => c.row !== 'special');
    if (units.length === 0) {
        return hand.find(c => c.ability && c.ability.startsWith('weather_') && c.ability !== 'weather_clear') || hand[0];
    }
    return units.reduce((a, b) => a.power > b.power ? a : b);
}

function aiBestWeather(hand) {
    const playerRows = {
        melee: calcRowScore(G.player.board.melee, false, false),
        ranged: calcRowScore(G.player.board.ranged, false, false),
        siege: calcRowScore(G.player.board.siege, false, false)
    };
    let best = null, bestVal = 0;
    const map = { weather_frost: 'melee', weather_fog: 'ranged', weather_rain: 'siege' };
    hand.forEach(c => {
        const wRow = map[c.ability];
        if (wRow && !G.weather[wRow]) {
            const v = playerRows[wRow];
            if (v > 10 && v > bestVal) { bestVal = v; best = c; }
        }
    });
    return best;
}

function aiPickAgileRow() {
    if (G.weather.melee && !G.weather.ranged) return 'ranged';
    if (G.weather.ranged && !G.weather.melee) return 'melee';
    return G.ai.board.melee.length <= G.ai.board.ranged.length ? 'melee' : 'ranged';
}

function aiBestHornRow() {
    let best = 'melee', bestScore = 0;
    ['melee', 'ranged', 'siege'].forEach(r => {
        if (!G.ai.horn[r]) {
            const sc = calcRowScore(G.ai.board[r], G.weather[r], false);
            if (sc > bestScore) { bestScore = sc; best = r; }
        }
    });
    return best;
}

// ===== PLAYER INPUT =====
function onCardClick(card) {
    if (G.phase !== 'playing' || G.turn !== 'player' || G.player.passed) return;
    // Toggle unselect
    if (G.selectedCard && G.selectedCard.uid === card.uid) { clearSelection(); return; }
    clearSelection();
    // Weather special - played instantly
    if (card.ability && card.ability.startsWith('weather_') && card.row === 'special') { playCard(card, null, 'player'); return; }
    // Horn
    if (card.ability === 'horn') {
        G.selectedCard = card; G.selectionMode = 'horn';
        highlightRows('player', ['melee', 'ranged', 'siege']); return;
    }
    // Decoy
    if (card.ability === 'decoy') {
        const boardCards = [...G.player.board.melee, ...G.player.board.ranged, ...G.player.board.siege, ...G.player.board.mantra].filter(c => !c.hero && !c.pusaka);
        if (boardCards.length === 0) { toast('Tidak ada kartu untuk ditukar!'); return; }
        G.selectedCard = card; G.selectionMode = 'decoy';
        renderAll(); return;
    }
    // Mantra card
    if (card.row === 'mantra' || card.ability === 'mantra') {
        G.selectedCard = card; G.selectionMode = 'unit';
        highlightRows('player', ['mantra']); return;
    }
    // Agile unit
    if (card.row === 'agile') {
        G.selectedCard = card; G.selectionMode = 'agile';
        highlightRows('player', ['melee', 'ranged']); return;
    }
    // Weather unit (faction units with weather ability)
    if (card.ability && card.ability.startsWith('weather_') && card.row !== 'special') {
        G.selectedCard = card; G.selectionMode = 'unit';
        const owner = (card.ability === 'spy') ? 'ai' : 'player';
        highlightRows(owner, [card.row]); return;
    }
    // Regular unit / spy
    G.selectedCard = card; G.selectionMode = 'unit';
    const owner = (card.ability === 'spy') ? 'ai' : 'player';
    highlightRows(owner, [card.row]);
}

function onRowClick(owner, row) {
    if (!G.selectedCard) return;
    if (G.selectionMode === 'horn' && owner === 'player') {
        playCard(G.selectedCard, row, 'player');
    } else if (G.selectionMode === 'agile' && owner === 'player') {
        if (row === 'melee' || row === 'ranged') playCard(G.selectedCard, row, 'player');
    } else if (G.selectionMode === 'unit') {
        const targetOwner = (G.selectedCard.ability === 'spy') ? 'ai' : 'player';
        const targetRow = G.selectedCard.row === 'mantra' ? 'mantra' : G.selectedCard.row;
        if (owner === targetOwner && row === targetRow) {
            playCard(G.selectedCard, row, 'player');
        }
    }
    clearSelection();
}

function onBoardCardClick(cardUid) {
    if (G.selectionMode === 'decoy' && G.selectedCard) {
        playCard(G.selectedCard, cardUid, 'player');
        clearSelection();
    }
}

function clearSelection() {
    G.selectedCard = null; G.selectionMode = null;
    document.querySelectorAll('.row.highlight').forEach(r => r.classList.remove('highlight'));
    renderAll();
}

function highlightRows(owner, rows) {
    rows.forEach(r => {
        const el = document.getElementById(`row-${owner}-${r}`);
        if (el) el.classList.add('highlight');
    });
}

// ===== UI RENDERING =====
function renderAll() {
    updateScores();
    renderHand(); renderBoard(); renderInfo(); renderWeather();
}

function renderHand() {
    const container = document.getElementById('player-hand');
    container.innerHTML = '';
    G.player.hand.forEach(card => { container.appendChild(createCardEl(card, true)); });
}

function getCardTooltip(card) {
    let lines = [];
    if (card.hero) lines.push("<b>Hero:</b> Kebal terhadap cuaca dan efek.");
    if (card.pusaka) lines.push("<b>Pusaka:</b> Bertahan antar ronde, kebal cuaca.");
    if (card.ability === 'muster') lines.push("<b>Muster:</b> Memanggil semua kartu senama dari deck dan tangan.");
    else if (card.ability === 'spy') lines.push("<b>Mata-Mata:</b> Ditempatkan di sisi lawan. Anda ambil 2 kartu.");
    else if (card.ability === 'medic') lines.push("<b>Tabib:</b> Menghidupkan 1 unit dari discard pile.");
    else if (card.ability === 'tight_bond') lines.push("<b>Ikatan Kuat:</b> Power berlipat jika ada kartu senama di baris.");
    else if (card.ability === 'morale') lines.push("<b>Semangat:</b> +1 Power untuk semua unit lain di baris ini.");
    else if (card.ability === 'decoy') lines.push("<b>Umpan:</b> Tukar dengan unit non-hero di papan.");
    else if (card.ability === 'horn') lines.push("<b>Terompet:</b> Gandakan kekuatan seluruh unit di 1 baris.");
    else if (card.ability === 'weather_frost') lines.push("<b>Kutukan Es:</b> Semua unit Melee menjadi 1 Power.");
    else if (card.ability === 'weather_fog') lines.push("<b>Kabut Mistis:</b> Semua unit Ranged menjadi 1 Power.");
    else if (card.ability === 'weather_rain') lines.push("<b>Hujan Deras:</b> Semua unit Siege menjadi 1 Power.");
    else if (card.ability === 'weather_clear') lines.push("<b>Langit Cerah:</b> Hapus semua efek cuaca.");
    else if (card.ability === 'mantra') lines.push("<b>Mantra:</b> Buff +1 ke semua unit di baris lain.");
    if (card.row === 'agile') lines.push("<b>Lincah:</b> Bisa ditempatkan di Melee atau Ranged.");
    if (lines.length === 0 && card.type === 'unit') lines.push("Unit standar tanpa kemampuan khusus.");
    return lines.join('<br>');
}

function createCardEl(card, inHand) {
    const el = document.createElement('div');
    el.className = 'card card-enter';
    if (card.hero) el.classList.add('hero');
    if (card.pusaka) el.classList.add('pusaka-card');
    if (card.ability === 'spy') el.classList.add('spy-card');
    if (card.ability && card.ability.startsWith('weather_') && card.row === 'special') el.classList.add('weather-card');
    if (card.ability === 'horn' || card.ability === 'decoy') el.classList.add('special-card');
    if (card.row === 'mantra' || card.ability === 'mantra') el.classList.add('mantra-card');
    if (card.faction && card.faction !== 'neutral') el.classList.add('f-' + card.faction);
    if (G.selectedCard && G.selectedCard.uid === card.uid) el.classList.add('selected');
    el.innerHTML = `
        <div class="c-power" style="display:${card.type !== 'special' ? 'flex' : 'none'}">${card.power}</div>
        <i class="fa-solid ${card.icon} c-icon"></i>
        <div class="c-name">${card.name}</div>
        <div class="card-tooltip">
            <div class="tt-title">${card.name}</div>
            <div class="tt-desc">${getCardTooltip(card)}</div>
        </div>
    `;
    if (inHand) {
        el.addEventListener('click', (e) => { e.stopPropagation(); onCardClick(card); });
    }
    if (G.selectionMode === 'decoy' && !card.hero && !card.pusaka && inHand === false) {
        el.style.cursor = 'pointer';
        el.style.borderColor = '#9b59b6';
        el.addEventListener('click', (e) => { e.stopPropagation(); onBoardCardClick(card.uid); });
    }
    return el;
}

function renderBoard() {
    ['player', 'ai'].forEach(side => {
        const s = side === 'player' ? G.player : G.ai;
        const oSide = side === 'player' ? 'ai' : 'player';
        const oS = oSide === 'player' ? G.player : G.ai;
        ['melee', 'ranged', 'siege', 'mantra'].forEach(r => {
            const rowEl = document.getElementById(`row-${side}-${r}`);
            if (!rowEl) return;
            const area = rowEl.querySelector('.card-area');
            area.innerHTML = '';
            s.board[r].forEach(card => area.appendChild(createCardEl(card, false)));
            let score, oppScore;
            if (r === 'mantra') {
                score = s.board.mantra.reduce((sum, c) => sum + c.power, 0);
                oppScore = oS.board.mantra.reduce((sum, c) => sum + c.power, 0);
            } else {
                score = calcRowScore(s.board[r], G.weather[r], s.horn[r]);
                oppScore = calcRowScore(oS.board[r], G.weather[r], oS.horn[r]);
            }
            const scoreEl = rowEl.querySelector('.row-score');
            scoreEl.textContent = score;
            scoreEl.className = r === 'mantra' ? 'row-score mantra-score' : 'row-score';
            if (r !== 'mantra') {
                if (score > 0 && score > oppScore) scoreEl.classList.add('winning');
                else if (score > 0 && score < oppScore) scoreEl.classList.add('losing');
            }
            rowEl.onclick = () => onRowClick(side, r);
        });
    });
}

function renderInfo() {
    const pScore = document.getElementById('player-total-score');
    const aScore = document.getElementById('ai-total-score');
    pScore.textContent = G.player.score;
    aScore.textContent = G.ai.score;
    pScore.className = 'box-score';
    aScore.className = 'box-score';
    if (G.player.score > G.ai.score) { pScore.classList.add('winning'); aScore.classList.add('losing'); }
    else if (G.ai.score > G.player.score) { aScore.classList.add('winning'); pScore.classList.add('losing'); }
    document.getElementById('ai-hand-count').textContent = G.ai.hand.length;
    document.getElementById('ai-deck-count').textContent = G.ai.deck.length;
    document.getElementById('player-deck-count').textContent = G.player.deck.length;
    renderLives('player-lives', G.player.lives);
    renderLives('ai-lives', G.ai.lives);
    document.getElementById('round-num').textContent = G.round;
    const turnEl = document.getElementById('turn-indicator');
    if (turnEl) {
        if (G.player.passed && G.ai.passed) turnEl.textContent = 'RONDE SELESAI';
        else if (G.turn === 'player' && !G.player.passed) turnEl.textContent = 'GILIRAN ANDA';
        else if (G.player.passed) turnEl.textContent = 'ANDA PASS';
        else turnEl.textContent = 'LAWAN BERPIKIR...';
    }
    document.getElementById('btn-pass').disabled = G.turn !== 'player' || G.player.passed;
}

function renderLives(id, count) {
    const el = document.getElementById(id);
    el.innerHTML = '';
    for (let i = 0; i < 2; i++) {
        const gem = document.createElement('div');
        gem.className = 'gem' + (i < count ? ' active' : '');
        gem.innerHTML = '<i class="fa-solid fa-gem"></i>';
        el.appendChild(gem);
    }
}

function renderWeather() {
    ['melee', 'ranged', 'siege'].forEach(r => {
        const el = document.getElementById('w-' + r);
        if (G.weather[r]) el.classList.add('active');
        else el.classList.remove('active');
    });
}

// ===== UTILS =====
function showModal(title, text, onOk, btnText) {
    const overlay = document.getElementById('modal-overlay');
    const box = document.getElementById('modal-box');
    box.innerHTML = `<h2>${title}</h2><p>${text}</p><button id="modal-ok">${btnText || 'OK'}</button>`;
    overlay.classList.remove('hidden');
    document.getElementById('modal-ok').addEventListener('click', () => {
        overlay.classList.add('hidden');
        if (onOk) onOk();
    });
}

let toastTimer;
function toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2500);
}
