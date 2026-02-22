// ============================================================
// ASTHRA - Card Database: Kerajaan Nusantara
// ============================================================
'use strict';

const FACTIONS = {
    majapahit: {
        name: 'Majapahit', icon: 'fa-gopuram', color: '#e63946',
        passive: 'Sumpah Palapa: Draw 1 extra card after winning a round.',
        desc: 'Tight Bond + Siege Dominance'
    },
    sriwijaya: {
        name: 'Sriwijaya', icon: 'fa-dharmachakra', color: '#457b9d',
        passive: 'Intelijen Maritim: Wins tied rounds.',
        desc: 'Spy + Card Advantage'
    },
    mataram: {
        name: 'Mataram Kuno', icon: 'fa-om', color: '#8d6e63',
        passive: 'Kekuatan Borobudur: Revive 1 random unit from discard after losing a round.',
        desc: 'Weather + Medic Control'
    },
    pajajaran: {
        name: 'Pajajaran', icon: 'fa-mountain-sun', color: '#2d6a4f',
        passive: 'Gerilya Hutan: Always plays first each round.',
        desc: 'Agile + Muster Swarm'
    }
};

const ALL_CARDS = [
    // ==========================
    // MAJAPAHIT
    // ==========================
    {
        id: 'mjp_gajah_mada', name: 'Gajah Mada', power: 10, faction: 'majapahit', type: 'unit', row: 'melee',
        ability: 'hero', hero: true, icon: 'fa-chess-king'
    },
    {
        id: 'mjp_tribhuwana', name: 'Tribhuwana Tunggadewi', power: 10, faction: 'majapahit', type: 'unit', row: 'siege',
        ability: 'hero', hero: true, icon: 'fa-crown'
    },
    {
        id: 'mjp_raden_wijaya', name: 'Raden Wijaya', power: 8, faction: 'majapahit', type: 'unit', row: 'melee',
        ability: 'medic', icon: 'fa-hand-holding-medical'
    },
    {
        id: 'mjp_adityawarman', name: 'Adityawarman', power: 6, faction: 'majapahit', type: 'unit', row: 'ranged',
        ability: 'morale', icon: 'fa-flag'
    },
    {
        id: 'mjp_keris', name: 'Keris Mpu Gandring', power: 7, faction: 'majapahit', type: 'unit', row: 'melee',
        ability: 'pusaka', pusaka: true, icon: 'fa-khanda'
    },
    {
        id: 'mjp_bhayangkara_1', name: 'Prajurit Bhayangkara', power: 4, faction: 'majapahit', type: 'unit', row: 'melee',
        ability: 'tight_bond', bondTag: 'bhayangkara', icon: 'fa-shield-halved'
    },
    {
        id: 'mjp_bhayangkara_2', name: 'Prajurit Bhayangkara', power: 4, faction: 'majapahit', type: 'unit', row: 'melee',
        ability: 'tight_bond', bondTag: 'bhayangkara', icon: 'fa-shield-halved'
    },
    {
        id: 'mjp_bhayangkara_3', name: 'Prajurit Bhayangkara', power: 4, faction: 'majapahit', type: 'unit', row: 'melee',
        ability: 'tight_bond', bondTag: 'bhayangkara', icon: 'fa-shield-halved'
    },
    {
        id: 'mjp_tumenggung_1', name: 'Pasukan Tumenggung', power: 5, faction: 'majapahit', type: 'unit', row: 'siege',
        ability: 'muster', musterTag: 'tumenggung', icon: 'fa-chess-rook'
    },
    {
        id: 'mjp_tumenggung_2', name: 'Pasukan Tumenggung', power: 5, faction: 'majapahit', type: 'unit', row: 'siege',
        ability: 'muster', musterTag: 'tumenggung', icon: 'fa-chess-rook'
    },
    {
        id: 'mjp_gandring', name: 'Empu Gandring', power: 3, faction: 'majapahit', type: 'unit', row: 'ranged',
        ability: 'spy', icon: 'fa-user-secret'
    },
    {
        id: 'mjp_brahmana', name: 'Brahmana Majapahit', power: 2, faction: 'majapahit', type: 'unit', row: 'mantra',
        ability: 'mantra', icon: 'fa-hands-praying'
    },
    {
        id: 'mjp_catapult_1', name: 'Trebuchet Majapahit', power: 6, faction: 'majapahit', type: 'unit', row: 'siege',
        ability: null, icon: 'fa-explosion'
    },
    {
        id: 'mjp_catapult_2', name: 'Trebuchet Majapahit', power: 6, faction: 'majapahit', type: 'unit', row: 'siege',
        ability: null, icon: 'fa-explosion'
    },
    {
        id: 'mjp_archer', name: 'Pemanah Majapahit', power: 4, faction: 'majapahit', type: 'unit', row: 'ranged',
        ability: null, icon: 'fa-bullseye'
    },

    // ==========================
    // SRIWIJAYA
    // ==========================
    {
        id: 'srw_dapunta', name: 'Dapunta Hyang Sri Jayanasa', power: 10, faction: 'sriwijaya', type: 'unit', row: 'ranged',
        ability: 'hero', hero: true, icon: 'fa-chess-king'
    },
    {
        id: 'srw_balaputra', name: 'Balaputradewa', power: 9, faction: 'sriwijaya', type: 'unit', row: 'melee',
        ability: 'hero', hero: true, icon: 'fa-crown'
    },
    {
        id: 'srw_mandala', name: 'Mandala Sriwijaya', power: 5, faction: 'sriwijaya', type: 'unit', row: 'siege',
        ability: 'pusaka', pusaka: true, icon: 'fa-dharmachakra'
    },
    {
        id: 'srw_laksamana', name: 'Laksamana Sriwijaya', power: 7, faction: 'sriwijaya', type: 'unit', row: 'ranged',
        ability: 'spy', icon: 'fa-anchor'
    },
    {
        id: 'srw_spy_1', name: 'Mata-Mata Sriwijaya', power: 1, faction: 'sriwijaya', type: 'unit', row: 'melee',
        ability: 'spy', icon: 'fa-user-secret'
    },
    {
        id: 'srw_spy_2', name: 'Mata-Mata Sriwijaya', power: 1, faction: 'sriwijaya', type: 'unit', row: 'melee',
        ability: 'spy', icon: 'fa-user-secret'
    },
    {
        id: 'srw_crew_1', name: 'Awak Kapal', power: 3, faction: 'sriwijaya', type: 'unit', row: 'ranged',
        ability: 'tight_bond', bondTag: 'awak_kapal', icon: 'fa-ship'
    },
    {
        id: 'srw_crew_2', name: 'Awak Kapal', power: 3, faction: 'sriwijaya', type: 'unit', row: 'ranged',
        ability: 'tight_bond', bondTag: 'awak_kapal', icon: 'fa-ship'
    },
    {
        id: 'srw_crew_3', name: 'Awak Kapal', power: 3, faction: 'sriwijaya', type: 'unit', row: 'ranged',
        ability: 'tight_bond', bondTag: 'awak_kapal', icon: 'fa-ship'
    },
    {
        id: 'srw_pirate_1', name: 'Bajak Laut Selat', power: 5, faction: 'sriwijaya', type: 'unit', row: 'melee',
        ability: 'muster', musterTag: 'bajak_laut', icon: 'fa-skull-crossbones'
    },
    {
        id: 'srw_pirate_2', name: 'Bajak Laut Selat', power: 5, faction: 'sriwijaya', type: 'unit', row: 'melee',
        ability: 'muster', musterTag: 'bajak_laut', icon: 'fa-skull-crossbones'
    },
    {
        id: 'srw_pendeta', name: 'Pendeta Dharma', power: 4, faction: 'sriwijaya', type: 'unit', row: 'siege',
        ability: 'medic', icon: 'fa-hand-holding-medical'
    },
    {
        id: 'srw_brahmana', name: 'Biksu Sriwijaya', power: 3, faction: 'sriwijaya', type: 'unit', row: 'mantra',
        ability: 'mantra', icon: 'fa-hands-praying'
    },
    {
        id: 'srw_navy', name: 'Armada Sriwijaya', power: 5, faction: 'sriwijaya', type: 'unit', row: 'siege',
        ability: null, icon: 'fa-sailboat'
    },

    // ==========================
    // MATARAM KUNO
    // ==========================
    {
        id: 'mtm_pikatan', name: 'Rakai Pikatan', power: 10, faction: 'mataram', type: 'unit', row: 'melee',
        ability: 'hero', hero: true, icon: 'fa-chess-king'
    },
    {
        id: 'mtm_pramodha', name: 'Pramodhawardhani', power: 8, faction: 'mataram', type: 'unit', row: 'ranged',
        ability: 'hero', hero: true, icon: 'fa-crown'
    },
    {
        id: 'mtm_arca', name: 'Arca Borobudur', power: 6, faction: 'mataram', type: 'unit', row: 'siege',
        ability: 'pusaka', pusaka: true, icon: 'fa-om'
    },
    {
        id: 'mtm_bharada', name: 'Empu Bharada', power: 5, faction: 'mataram', type: 'unit', row: 'siege',
        ability: 'weather_frost', icon: 'fa-snowflake'
    },
    {
        id: 'mtm_sendok', name: 'Empu Sendok', power: 6, faction: 'mataram', type: 'unit', row: 'melee',
        ability: 'morale', icon: 'fa-flag'
    },
    {
        id: 'mtm_penari', name: 'Penari Sakral', power: 2, faction: 'mataram', type: 'unit', row: 'ranged',
        ability: 'weather_fog', icon: 'fa-smog'
    },
    {
        id: 'mtm_temple_1', name: 'Penjaga Prambanan', power: 4, faction: 'mataram', type: 'unit', row: 'melee',
        ability: 'tight_bond', bondTag: 'prambanan', icon: 'fa-shield-halved'
    },
    {
        id: 'mtm_temple_2', name: 'Penjaga Prambanan', power: 4, faction: 'mataram', type: 'unit', row: 'melee',
        ability: 'tight_bond', bondTag: 'prambanan', icon: 'fa-shield-halved'
    },
    {
        id: 'mtm_temple_3', name: 'Penjaga Prambanan', power: 4, faction: 'mataram', type: 'unit', row: 'melee',
        ability: 'tight_bond', bondTag: 'prambanan', icon: 'fa-shield-halved'
    },
    {
        id: 'mtm_healer_1', name: 'Brahmana Borobudur', power: 3, faction: 'mataram', type: 'unit', row: 'siege',
        ability: 'medic', icon: 'fa-hand-holding-medical'
    },
    {
        id: 'mtm_healer_2', name: 'Brahmana Borobudur', power: 3, faction: 'mataram', type: 'unit', row: 'siege',
        ability: 'medic', icon: 'fa-hand-holding-medical'
    },
    {
        id: 'mtm_mantra', name: 'Pendeta Shiwa', power: 3, faction: 'mataram', type: 'unit', row: 'mantra',
        ability: 'mantra', icon: 'fa-hands-praying'
    },
    {
        id: 'mtm_rain', name: 'Dukun Hujan', power: 2, faction: 'mataram', type: 'unit', row: 'ranged',
        ability: 'weather_rain', icon: 'fa-cloud-rain'
    },
    {
        id: 'mtm_warrior', name: 'Prajurit Sanjaya', power: 5, faction: 'mataram', type: 'unit', row: 'ranged',
        ability: null, icon: 'fa-person-military-rifle'
    },

    // ==========================
    // PAJAJARAN
    // ==========================
    {
        id: 'pjj_siliwangi', name: 'Prabu Siliwangi', power: 10, faction: 'pajajaran', type: 'unit', row: 'melee',
        ability: 'hero', hero: true, icon: 'fa-chess-king'
    },
    {
        id: 'pjj_kian', name: 'Kian Santang', power: 9, faction: 'pajajaran', type: 'unit', row: 'melee',
        ability: 'hero', hero: true, icon: 'fa-crown'
    },
    {
        id: 'pjj_kujang', name: 'Kujang Pajajaran', power: 6, faction: 'pajajaran', type: 'unit', row: 'melee',
        ability: 'pusaka', pusaka: true, icon: 'fa-khanda'
    },
    {
        id: 'pjj_nyi_roro', name: 'Nyi Roro Kidul', power: 7, faction: 'pajajaran', type: 'unit', row: 'ranged',
        ability: 'weather_frost', icon: 'fa-water'
    },
    {
        id: 'pjj_badak_1', name: 'Badak Pajajaran', power: 5, faction: 'pajajaran', type: 'unit', row: 'melee',
        ability: 'muster', musterTag: 'badak', icon: 'fa-hippo'
    },
    {
        id: 'pjj_badak_2', name: 'Badak Pajajaran', power: 5, faction: 'pajajaran', type: 'unit', row: 'melee',
        ability: 'muster', musterTag: 'badak', icon: 'fa-hippo'
    },
    {
        id: 'pjj_scout_1', name: 'Pasukan Sunda', power: 3, faction: 'pajajaran', type: 'unit', row: 'agile',
        ability: null, icon: 'fa-person-running'
    },
    {
        id: 'pjj_scout_2', name: 'Pasukan Sunda', power: 3, faction: 'pajajaran', type: 'unit', row: 'agile',
        ability: null, icon: 'fa-person-running'
    },
    {
        id: 'pjj_scout_3', name: 'Pasukan Sunda', power: 3, faction: 'pajajaran', type: 'unit', row: 'agile',
        ability: null, icon: 'fa-person-running'
    },
    {
        id: 'pjj_healer', name: 'Tabib Sunda', power: 4, faction: 'pajajaran', type: 'unit', row: 'siege',
        ability: 'medic', icon: 'fa-hand-holding-medical'
    },
    {
        id: 'pjj_dedemit', name: 'Dedemit Hutan', power: 2, faction: 'pajajaran', type: 'unit', row: 'ranged',
        ability: 'spy', icon: 'fa-ghost'
    },
    {
        id: 'pjj_mantra', name: 'Pandita Sunda', power: 2, faction: 'pajajaran', type: 'unit', row: 'mantra',
        ability: 'mantra', icon: 'fa-hands-praying'
    },
    {
        id: 'pjj_ranger', name: 'Pemanah Hutan', power: 5, faction: 'pajajaran', type: 'unit', row: 'ranged',
        ability: null, icon: 'fa-bullseye'
    },
    {
        id: 'pjj_siege', name: 'Benteng Pakuan', power: 6, faction: 'pajajaran', type: 'unit', row: 'siege',
        ability: null, icon: 'fa-fort-awesome'
    },

    // ==========================
    // NEUTRAL / SPECIAL
    // ==========================
    {
        id: 'neu_frost', name: 'Kutukan Es', power: 0, faction: 'neutral', type: 'special', row: 'special',
        ability: 'weather_frost', icon: 'fa-snowflake'
    },
    {
        id: 'neu_fog', name: 'Kabut Mistis', power: 0, faction: 'neutral', type: 'special', row: 'special',
        ability: 'weather_fog', icon: 'fa-smog'
    },
    {
        id: 'neu_rain', name: 'Hujan Deras', power: 0, faction: 'neutral', type: 'special', row: 'special',
        ability: 'weather_rain', icon: 'fa-cloud-rain'
    },
    {
        id: 'neu_clear', name: 'Langit Cerah', power: 0, faction: 'neutral', type: 'special', row: 'special',
        ability: 'weather_clear', icon: 'fa-sun'
    },
    {
        id: 'neu_horn', name: 'Terompet Perang', power: 0, faction: 'neutral', type: 'special', row: 'special',
        ability: 'horn', icon: 'fa-bullhorn'
    },
    {
        id: 'neu_decoy', name: 'Boneka Umpan', power: 0, faction: 'neutral', type: 'special', row: 'special',
        ability: 'decoy', icon: 'fa-person'
    }
];

// Enemy AI faction picks a random different faction
function pickAIFaction(playerFaction) {
    const factions = Object.keys(FACTIONS).filter(f => f !== playerFaction);
    return factions[Math.floor(Math.random() * factions.length)];
}

let _uid = 0;
function cloneCard(c) { return { ...c, uid: _uid++ }; }

function buildDeck(faction, difficulty) {
    const factionCards = ALL_CARDS.filter(c => c.faction === faction);
    const neutrals = ALL_CARDS.filter(c => c.faction === 'neutral');

    let deck = factionCards.map(cloneCard);
    // Add 3-4 neutral specials
    const shuffled = [...neutrals].sort(() => Math.random() - 0.5);
    deck.push(...shuffled.slice(0, 4).map(cloneCard));

    // Hard mode: add extra heroes and higher power cards
    if (difficulty === 'hard') {
        const heroes = factionCards.filter(c => c.hero);
        heroes.forEach(h => deck.push(cloneCard(h)));
        // Add bonus spy
        const spies = factionCards.filter(c => c.ability === 'spy');
        if (spies.length) deck.push(cloneCard(spies[0]));
    }

    // Shuffle
    for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    return deck;
}
