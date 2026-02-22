// ============================================================
// SFX - Web Audio API Sound Effects for Gwent
// ============================================================
'use strict';

const SFX = (() => {
    let ctx = null;

    function getCtx() {
        if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
        if (ctx.state === 'suspended') ctx.resume();
        return ctx;
    }

    // Simple oscillator helper
    function playTone(freq, duration, type = 'sine', vol = 0.15, delay = 0) {
        const c = getCtx();
        const osc = c.createOscillator();
        const gain = c.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, c.currentTime + delay);
        gain.gain.setValueAtTime(vol, c.currentTime + delay);
        gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + delay + duration);
        osc.connect(gain);
        gain.connect(c.destination);
        osc.start(c.currentTime + delay);
        osc.stop(c.currentTime + delay + duration);
    }

    // Noise burst helper (for swoosh / thud)
    function playNoise(duration, vol = 0.08, delay = 0) {
        const c = getCtx();
        const bufferSize = c.sampleRate * duration;
        const buffer = c.createBuffer(1, bufferSize, c.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
        const src = c.createBufferSource();
        src.buffer = buffer;
        const gain = c.createGain();
        gain.gain.setValueAtTime(vol, c.currentTime + delay);
        gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + delay + duration);
        // Bandpass filter for a warmer sound
        const filter = c.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 800;
        filter.Q.value = 0.5;
        src.connect(filter);
        filter.connect(gain);
        gain.connect(c.destination);
        src.start(c.currentTime + delay);
        src.stop(c.currentTime + delay + duration);
    }

    return {
        // Card placed on board
        cardPlay() {
            playNoise(0.12, 0.1);
            playTone(220, 0.1, 'triangle', 0.1, 0.02);
        },
        // Card hover (very subtle)
        cardHover() {
            playTone(800, 0.05, 'sine', 0.03);
        },
        // Player passes
        pass() {
            playTone(300, 0.2, 'triangle', 0.1);
            playTone(200, 0.3, 'triangle', 0.08, 0.1);
        },
        // Spy deployed (dramatic sting)
        spy() {
            playTone(330, 0.15, 'sawtooth', 0.08);
            playTone(415, 0.15, 'sawtooth', 0.1, 0.1);
            playTone(277, 0.3, 'sawtooth', 0.07, 0.2);
        },
        // Muster (rapid multiple notes)
        muster() {
            for (let i = 0; i < 5; i++) {
                playTone(300 + i * 80, 0.08, 'square', 0.06, i * 0.06);
            }
            playNoise(0.15, 0.08, 0.3);
        },
        // Medic revive
        medic() {
            playTone(400, 0.15, 'sine', 0.1);
            playTone(500, 0.15, 'sine', 0.1, 0.12);
            playTone(600, 0.2, 'sine', 0.12, 0.24);
        },
        // Weather (wind-like)
        weather() {
            playNoise(0.5, 0.12);
            playTone(150, 0.4, 'sine', 0.06, 0.05);
        },
        // Horn
        horn() {
            playTone(220, 0.2, 'sawtooth', 0.08);
            playTone(330, 0.2, 'sawtooth', 0.1, 0.15);
            playTone(440, 0.3, 'sawtooth', 0.12, 0.3);
        },
        // Round won
        roundWin() {
            playTone(523, 0.2, 'triangle', 0.12);
            playTone(659, 0.2, 'triangle', 0.12, 0.15);
            playTone(784, 0.3, 'triangle', 0.14, 0.3);
            playTone(1047, 0.4, 'triangle', 0.1, 0.45);
        },
        // Round lost
        roundLose() {
            playTone(400, 0.2, 'triangle', 0.1);
            playTone(350, 0.2, 'triangle', 0.1, 0.15);
            playTone(280, 0.3, 'triangle', 0.08, 0.3);
            playTone(200, 0.4, 'triangle', 0.06, 0.45);
        },
        // Game win (fanfare)
        gameWin() {
            playTone(523, 0.15, 'triangle', 0.12);
            playTone(659, 0.15, 'triangle', 0.12, 0.12);
            playTone(784, 0.15, 'triangle', 0.14, 0.24);
            playTone(1047, 0.15, 'triangle', 0.14, 0.36);
            playTone(784, 0.1, 'triangle', 0.1, 0.5);
            playTone(1047, 0.5, 'triangle', 0.15, 0.58);
        },
        // Game lose
        gameLose() {
            playTone(400, 0.25, 'sawtooth', 0.08);
            playTone(300, 0.25, 'sawtooth', 0.08, 0.2);
            playTone(250, 0.25, 'sawtooth', 0.06, 0.4);
            playTone(180, 0.5, 'sawtooth', 0.05, 0.6);
        },
        // Button click
        click() {
            playTone(600, 0.06, 'square', 0.05);
        },
        // Start game
        gameStart() {
            playNoise(0.1, 0.06);
            playTone(330, 0.15, 'triangle', 0.1, 0.05);
            playTone(440, 0.15, 'triangle', 0.12, 0.15);
            playTone(550, 0.2, 'triangle', 0.1, 0.25);
        }
    };
})();
