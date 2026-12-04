// =========================================================================
// DATABASE BASIS MOTOR & BATAS AMAN BORE / STROKE (REAL-LIFE HEREX & DRAG)
// =========================================================================
const bikeDatabase = {
    bebek130: { name: "Bebek 130cc", stockBore: 51.0, maxBore: 57.0, stockStroke: 63.1, maxStroke: 70.0, baseWeight: 92, cyl: 1, is2S: false },
    satria:   { name: "Satria FU 150", stockBore: 62.0, maxBore: 72.0, stockStroke: 48.8, maxStroke: 62.0, baseWeight: 105, cyl: 1, is2S: false },
    gsx:      { name: "Suzuki GSX-R150", stockBore: 62.0, maxBore: 70.0, stockStroke: 48.8, maxStroke: 58.0, baseWeight: 131, cyl: 1, is2S: false },
    r15:      { name: "Yamaha R15 V4", stockBore: 58.0, maxBore: 66.0, stockStroke: 58.7, maxStroke: 68.0, baseWeight: 142, cyl: 1, is2S: false },
    herex:    { name: "GL Herex Tiger", stockBore: 63.5, maxBore: 78.0, stockStroke: 62.2, maxStroke: 82.0, baseWeight: 112, cyl: 1, is2S: false },
    ninja2t:  { name: "Ninja 150 RR 2T", stockBore: 59.0, maxBore: 68.0, stockStroke: 54.4, maxStroke: 64.0, baseWeight: 134, cyl: 1, is2S: true },
    ffa:      { name: "Monster Open FFA", stockBore: 70.0, maxBore: 90.0, stockStroke: 55.0, maxStroke: 90.0, baseWeight: 96, cyl: 1, is2S: false }
};

let state = {
    money: 35000000,
    bestETs: { "201": 0, "402": 0, "500": 0, "800": 0, "1200": 0 },
    cfg: {
        bike: 'satria', body: 'trondol', bore: 62.0, stroke: 48.8, gasket: 0.5,
        valve: 1, cam: 270, fuel: 'turbo', carbSize: 34, mj: 125, pj: 38,
        ecu: 'aracer', timing: 30, exhaust: 'freeflow', tire: 'soft', psi: 16,
        frontGear: 14, rearGear: 42
    },
    installed: {
        bike: 'satria', body: 'trondol', bore: 62.0, stroke: 48.8, gasket: 0.5,
        valve: 1, cam: 270, fuel: 'turbo', carbSize: 34,
        ecu: 'aracer', exhaust: 'freeflow', tire: 'soft'
    }
};

function loadGame() {
    const saved = localStorage.getItem('herex_physics_save_v1');
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            if (parsed.money !== undefined) state.money = parsed.money;
            if (parsed.bestETs) state.bestETs = parsed.bestETs;
            if (parsed.installed) {
                state.installed = parsed.installed;
                Object.assign(state.cfg, parsed.installed);
            }
        } catch (e) { console.error(e); }
    }
    updateSliderLimits();
    syncUIFromState();
}

function saveGame() {
    localStorage.setItem('herex_physics_save_v1', JSON.stringify({
        money: state.money,
        bestETs: state.bestETs,
        installed: state.installed
    }));
    updateHUD();
}

function updateSliderLimits() {
    let bikeInfo = bikeDatabase[state.cfg.bike] || bikeDatabase.satria;
    let bSlider = document.getElementById('cfg-bore');
    let sSlider = document.getElementById('cfg-stroke');

    bSlider.min = bikeInfo.stockBore - 2;
    bSlider.max = bikeInfo.maxBore;
    sSlider.min = bikeInfo.stockStroke - 4;
    sSlider.max = bikeInfo.maxStroke;

    if (state.cfg.bore > bikeInfo.maxBore) state.cfg.bore = bikeInfo.maxBore;
    if (state.cfg.stroke > bikeInfo.maxStroke) state.cfg.stroke = bikeInfo.maxStroke;
    bSlider.value = state.cfg.bore;
    sSlider.value = state.cfg.stroke;
}

document.getElementById('cfg-bike').addEventListener('change', (e) => {
    state.cfg.bike = e.target.value;
    let bikeInfo = bikeDatabase[state.cfg.bike];
    state.cfg.bore = bikeInfo.stockBore;
    state.cfg.stroke = bikeInfo.stockStroke;
    updateSliderLimits();
    recalculateEngine();
});

function syncUIFromState() {
    document.getElementById('cfg-bike').value = state.cfg.bike;
    document.getElementById('cfg-body').value = state.cfg.body;
    document.getElementById('cfg-valve').value = state.cfg.valve;
    document.getElementById('cfg-cam').value = state.cfg.cam;
    document.getElementById('cfg-fuel').value = state.cfg.fuel;
    document.getElementById('cfg-carb-size').value = state.cfg.carbSize;
    document.getElementById('cfg-mj').value = state.cfg.mj;
    document.getElementById('cfg-pj').value = state.cfg.pj;
    document.getElementById('cfg-ecu').value = state.cfg.ecu;
    document.getElementById('cfg-timing').value = state.cfg.timing;
    document.getElementById('cfg-exhaust').value = state.cfg.exhaust;
    document.getElementById('cfg-tire').value = state.cfg.tire;
    document.getElementById('cfg-psi').value = state.cfg.psi;
    document.getElementById('cfg-front-gear').value = state.cfg.frontGear;
    document.getElementById('cfg-rear-gear').value = state.cfg.rearGear;
    updateSliderLimits();
    recalculateEngine();
}

// =========================================================================
// KALKULASI TERMODINAMIKA, KOMPRESI & RISIKO JEBOL REALISTIS
// =========================================================================
let engineData = {
    cc: 147.3, cr: 11.5, weight: 95, hp: 32.0, tq: 21.0,
    maxRpm: 12500, afr: 12.8, knockRisk: 0, blowRisk: 0, is2Stroke: false, finalRatio: 3.00
};

function recalculateEngine() {
    state.cfg.body = document.getElementById('cfg-body').value;
    state.cfg.bore = parseFloat(document.getElementById('cfg-bore').value);
    state.cfg.stroke = parseFloat(document.getElementById('cfg-stroke').value);
    state.cfg.gasket = parseFloat(document.getElementById('cfg-gasket').value);
    state.cfg.valve = parseInt(document.getElementById('cfg-valve').value);
    state.cfg.cam = parseInt(document.getElementById('cfg-cam').value);
    state.cfg.fuel = document.getElementById('cfg-fuel').value;
    state.cfg.carbSize = parseInt(document.getElementById('cfg-carb-size').value);
    state.cfg.mj = parseInt(document.getElementById('cfg-mj').value);
    state.cfg.pj = parseInt(document.getElementById('cfg-pj').value);
    state.cfg.ecu = document.getElementById('cfg-ecu').value;
    state.cfg.timing = parseInt(document.getElementById('cfg-timing').value);
    state.cfg.exhaust = document.getElementById('cfg-exhaust').value;
    state.cfg.tire = document.getElementById('cfg-tire').value;
    state.cfg.psi = parseInt(document.getElementById('cfg-psi').value);
    state.cfg.frontGear = parseInt(document.getElementById('cfg-front-gear').value);
    state.cfg.rearGear = parseInt(document.getElementById('cfg-rear-gear').value);

    document.getElementById('lbl-bore').innerText = state.cfg.bore.toFixed(1) + ' mm';
    document.getElementById('lbl-stroke').innerText = state.cfg.stroke.toFixed(1) + ' mm';
    document.getElementById('lbl-gasket').innerText = state.cfg.gasket.toFixed(1) + ' mm';
    document.getElementById('lbl-mj').innerText = state.cfg.mj;
    document.getElementById('lbl-pj').innerText = state.cfg.pj;
    document.getElementById('lbl-timing').innerText = state.cfg.timing + '° BTDC';
    document.getElementById('lbl-psi').innerText = state.cfg.psi + ' PSI';
    document.getElementById('lbl-front-gear').innerText = state.cfg.frontGear + ' T';
    document.getElementById('lbl-rear-gear').innerText = state.cfg.rearGear + ' T';

    let bikeInfo = bikeDatabase[state.cfg.bike];
    let cc = (Math.PI * Math.pow(state.cfg.bore / 2, 2) * state.cfg.stroke * bikeInfo.cyl) / 1000;

    const weights = { bebek130: 92, satria: 105, gsx: 131, r15: 142, herex: 112, ninja2t: 134, ffa: 96 };
    let weight = weights[state.cfg.bike] || 110;
    if (state.cfg.body === 'carbon') weight -= 8;
    if (state.cfg.body === 'trondol') weight -= 15;
    if (state.cfg.body === 'rebah') weight -= 23;

    // Rasio Kompresi Dinamis
    let baseCR = bikeInfo.is2S ? 7.0 : 10.2;
    let cr = baseCR + (state.cfg.bore - bikeInfo.stockBore) * 0.08 + (0.6 - state.cfg.gasket) * 2.5;
    cr = Math.max(6.5, Math.min(16.5, cr));

    // Perhitungan AFR (Air-Fuel Ratio) Berdasarkan Main Jet & Karbu
    let idealMJ = 90 + (cc * 0.18) + (state.cfg.carbSize * 0.45);
    let afr = 12.8 * (idealMJ / state.cfg.mj);
    if (state.cfg.fuel === 'methanol') afr *= 0.58;

    // Analisis Risiko Detonasi & Jebol (Engine Blow / Piston Bolong / Stang Seher Putus)
    let maxSafeCR = { pertalite: 10.5, turbo: 12.8, bensol: 14.5, methanol: 16.5 }[state.cfg.fuel];
    let knockRisk = 0;
    if (cr > maxSafeCR) knockRisk += (cr - maxSafeCR) * 30;
    if (state.cfg.timing > 34) knockRisk += (state.cfg.timing - 34) * 8;
    if (state.cfg.fuel !== 'methanol' && afr > 13.8) knockRisk += (afr - 13.8) * 25;
    knockRisk = Math.min(100, Math.max(0, Math.round(knockRisk)));

    // Risiko Over-Bore (Tipis liner silinder rawan pecah)
    let overBoreRisk = Math.max(0, (state.cfg.bore - (bikeInfo.stockBore + 3)) * 15);
    let blowRisk = Math.min(100, Math.round(knockRisk * 0.7 + overBoreRisk * 0.3));

    // Perhitungan Tenaga Kuda (HP)
    let hpMult = bikeInfo.is2S ? 0.22 : 0.14;
    let hp = cc * hpMult + (state.cfg.valve * 3.5) + ((state.cfg.cam - 240) * 0.16) + (state.cfg.carbSize * 0.22);
    hp *= (1 + (cr - 10) * 0.022);

    const fuelBoost = { pertalite: 0.95, turbo: 1.06, bensol: 1.15, methanol: 1.30 };
    hp *= fuelBoost[state.cfg.fuel];
    if (state.cfg.exhaust === 'freeflow') hp *= 1.05;
    if (state.cfg.exhaust === 'megaphone') hp *= 1.10;
    if (knockRisk > 30) hp *= 0.80; // Mesin ngelitik parah tenaga drop

    let maxRpm = { std: 11500, brt: 14000, aracer: 16000 }[state.cfg.ecu];
    let finalRatio = state.cfg.rearGear / state.cfg.frontGear;
    let tq = (hp * 7127) / (maxRpm * 0.85);

    engineData = { cc, cr, weight, hp, tq, maxRpm, afr, knockRisk, blowRisk, is2Stroke: bikeInfo.is2S, finalRatio };

    // Update Teks UI Bengkel
    document.getElementById('calc-cc').innerText = cc.toFixed(1) + ' cc';
    document.getElementById('calc-cr').innerText = cr.toFixed(1) + ' : 1';
    document.getElementById('calc-weight').innerText = weight + ' kg';
    
    let riskEl = document.getElementById('calc-risk');
    if (blowRisk > 50) { riskEl.innerText = "BAHAYA JEBOL!"; riskEl.style.color = "var(--red)"; }
    else if (blowRisk > 20) { riskEl.innerText = "Waspada Ngelitik"; riskEl.style.color = "var(--yellow)"; }
    else { riskEl.innerText = "Aman & Padat"; riskEl.style.color = "var(--green)"; }

    document.getElementById('calc-final-ratio').innerText = finalRatio.toFixed(2);
    let gearChar = finalRatio > 3.2 ? 'Akselerasi Kuat (201m)' : (finalRatio < 2.7 ? 'Nafas Panjang (1200m)' : 'Seimbang (500m)');
    document.getElementById('calc-gear-char').innerText = gearChar;

    let costEngine = 4000000;
    let costBore = (state.cfg.bore !== state.installed.bore || state.cfg.stroke !== state.installed.stroke) ? 2500000 : 0;
    let costHead = state.cfg.valve !== state.installed.valve ? 1800000 : 0;
    let costFuel = state.cfg.fuel !== state.installed.fuel ? 1000000 : 0;
    let costEcu = state.cfg.ecu !== state.installed.ecu ? 2200000 : 0;
    let totalBill = costEngine + costBore + costHead + costFuel + costEcu;

    document.getElementById('price-engine').innerText = 'Rp ' + costEngine.toLocaleString('id-ID');
    document.getElementById('price-bore').innerText = 'Rp ' + costBore.toLocaleString('id-ID');
    document.getElementById('price-head').innerText = 'Rp ' + costHead.toLocaleString('id-ID');
    document.getElementById('price-fuel').innerText = 'Rp ' + costFuel.toLocaleString('id-ID');
    document.getElementById('price-ecu').innerText = 'Rp ' + costEcu.toLocaleString('id-ID');
    document.getElementById('calc-total-bill').innerText = 'Rp ' + totalBill.toLocaleString('id-ID');

    updateMechanicAudit();
    updateHUD();
}

function updateMechanicAudit() {
    const list = document.getElementById('audit-list');
    list.innerHTML = '';
    let warnings = [];

    if (engineData.blowRisk > 45) {
        warnings.push({ cls: 'err', text: `⚠ RISIKO JEBOL TINGGI (${engineData.blowRisk}%)! Kompresi terlalu padat untuk oktan BBM ini atau blok oversize tipis.` });
    }
    if (state.cfg.fuel !== 'methanol' && engineData.afr > 13.8) {
        warnings.push({ cls: 'warn', text: `⚠ Spuyer kering (AFR ${engineData.afr.toFixed(1)}). Mesin cepat overheat dan berisiko piston bolong.` });
    }
    if (warnings.length === 0) {
        list.innerHTML = `<li class="ok">✓ Konfigurasi mesin stabil (${engineData.hp.toFixed(1)} HP). Siap ditarik di liaran malam!</li>`;
    } else {
        warnings.forEach(w => {
            const li = document.createElement('li');
            li.className = w.cls;
            li.innerText = w.text;
            list.appendChild(li);
        });
    }
}

function updateHUD() {
    document.getElementById('ui-money').innerText = 'Rp ' + state.money.toLocaleString('id-ID');
    let currentTrack = document.getElementById('sel-track-len').value;
    let best = state.bestETs[currentTrack] || 0;
    document.getElementById('ui-best-et').innerText = best > 0 ? best.toFixed(3) + ' dtk' : '--.--- dtk';
    document.getElementById('ui-cc').innerText = engineData.cc.toFixed(1) + ' cc';
}

document.querySelectorAll('.workshop-panel select, .workshop-panel input').forEach(el => {
    el.addEventListener('input', recalculateEngine);
    el.addEventListener('change', recalculateEngine);
});

document.getElementById('btn-apply-parts').addEventListener('click', () => {
    let totalBill = 11500000;
    if (state.money < totalBill) {
        alert('Kas bengkel kurang! Menangkan balapan liar untuk modal oprek.');
        return;
    }
    state.money -= totalBill;
    Object.assign(state.installed, state.cfg);
    recalculateEngine();
    saveGame();
    alert(`Sukses! Mesin dibore-up dan dirakit sempurna. Total biaya: Rp ${totalBill.toLocaleString('id-ID')}`);
});

// =========================================================================
// TAB & DYNO TEST
// =========================================================================
document.querySelectorAll('.ws-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.ws-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.ws-content').forEach(c => c.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById(tab.dataset.tab).classList.add('active');
    });
});

document.getElementById('btn-run-dyno').addEventListener('click', () => {
    recalculateEngine();
    const dCanvas = document.getElementById('dynoCanvas');
    const dCtx = dCanvas.getContext('2d');
    dCtx.fillStyle = '#020408';
    dCtx.fillRect(0, 0, dCanvas.width, dCanvas.height);

    dCtx.strokeStyle = '#38bdf8';
    dCtx.lineWidth = 3;
    dCtx.beginPath();
    for (let x = 0; x < dCanvas.width; x++) {
        let r = x / dCanvas.width;
        let hpVal = engineData.hp * Math.sin(r * Math.PI * 0.9) * (1 - Math.abs(r - 0.7));
        let y = dCanvas.height - (hpVal / (engineData.hp * 1.2)) * dCanvas.height;
        if (x === 0) dCtx.moveTo(x, y); else dCtx.lineTo(x, y);
    }
    dCtx.stroke();

    document.getElementById('dyno-hp').innerText = engineData.hp.toFixed(1) + ' HP';
    document.getElementById('dyno-tq').innerText = engineData.tq.toFixed(1) + ' Nm';
    document.getElementById('dyno-rpm').innerText = Math.round(engineData.maxRpm * 0.88).toLocaleString('id-ID') + ' RPM';
    document.getElementById('dyno-et').innerText = (500 / (engineData.hp * 0.92)).toFixed(3) + ' s';
});

// =========================================================================
// WEB AUDIO API SYNTHESIS
// =========================================================================
let audioCtx = null, osc1 = null, gainNode = null;
let audioEnabled = true;

function initAudio() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        osc1 = audioCtx.createOscillator();
        gainNode = audioCtx.createGain();
        osc1.type = 'sawtooth';
        gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
        osc1.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        osc1.start();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
}

function updateSound(rpm, throttle) {
    if (!audioEnabled || !audioCtx || !gainNode) return;
    let freq = 45 + (rpm / 16000) * 320;
    osc1.frequency.setTargetAtTime(freq, audioCtx.currentTime, 0.04);
    gainNode.gain.setTargetAtTime(raceState === 'IDLE' ? 0 : 0.03 + throttle * 0.12, audioCtx.currentTime, 0.04);
}

document.getElementById('btn-audio').addEventListener('click', () => {
    audioEnabled = !audioEnabled;
    document.getElementById('btn-audio').innerText = audioEnabled ? '🔊 AUDIO: ON' : '🔇 AUDIO: OFF';
});

// =========================================================================
// FISIKA BALAPAN REALISTIS & GEAR SHIFT RPM DROP (AKURASI RASIO)
// =========================================================================
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

let raceState = 'IDLE';
let trackLen = 500;
let isSoloTest = false;
let selectedOpp = 0;

const opponents = [
    { name: 'Satria FU Standar', topSpeed: 140, power: 24, color: '#38bdf8' },
    { name: 'Ninja 150 RR King', topSpeed: 180, power: 40, color: '#22c55e' },
    { name: 'GL Herex Tiger', topSpeed: 168, power: 36, color: '#eab308' },
    { name: 'Rangka Rebah TU', topSpeed: 192, power: 44, color: '#a855f7' },
    { name: 'Monster FFA Open', topSpeed: 230, power: 65, color: '#ef4444' }
];

let player = {
    dist: 0, speed: 0, rpm: 1500, gear: 0,
    throttle: 0, brake: false, wheelie: false, burnout: false,
    tireTemp: 30, engineTemp: 75, isBlown: false,
    et: 0, startTime: 0, backfireTimer: 0
};
let opp = { dist: 0, speed: 0, finished: false, et: 0 };
let particles = [];

// Rasio gigi transmisi nyata (Primary + Rasio 1 s.d 6)
const gearRatios = [0, 2.92, 2.05, 1.58, 1.30, 1.10, 0.96];

document.querySelectorAll('.opp-btn').forEach((btn, idx) => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.opp-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedOpp = idx;
    });
});

document.getElementById('sel-track-len').addEventListener('change', (e) => {
    trackLen = parseInt(e.target.value);
    updateHUD();
});

// Kontrol
window.addEventListener('keydown', (e) => {
    if (e.code === 'KeyW') { player.throttle = 1; document.getElementById('ctrl-gas').classList.add('active'); }
    if (e.code === 'KeyS') { player.brake = true; document.getElementById('ctrl-brake').classList.add('active'); }
    if (e.code === 'Space') { player.wheelie = true; document.getElementById('ctrl-wheelie').classList.add('active'); e.preventDefault(); }
    if (e.code === 'KeyB') { player.burnout = true; document.getElementById('ctrl-burnout').classList.add('active'); }
    if (e.code === 'KeyE') shiftGear(1);
    if (e.code === 'KeyQ') shiftGear(-1);
});

window.addEventListener('keyup', (e) => {
    if (e.code === 'KeyW') { player.throttle = 0; document.getElementById('ctrl-gas').classList.remove('active'); }
    if (e.code === 'KeyS') { player.brake = false; document.getElementById('ctrl-brake').classList.remove('active'); }
    if (e.code === 'Space') { player.wheelie = false; document.getElementById('ctrl-wheelie').classList.remove('active'); }
    if (e.code === 'KeyB') { player.burnout = false; document.getElementById('ctrl-burnout').classList.remove('active'); }
});

function bindHoldBtn(id, prop) {
    const el = document.getElementById(id);
    const start = () => { player[prop] = (prop === 'throttle' ? 1 : true); el.classList.add('active'); };
    const end = () => { player[prop] = (prop === 'throttle' ? 0 : false); el.classList.remove('active'); };
    el.addEventListener('mousedown', start); el.addEventListener('mouseup', end); el.addEventListener('mouseleave', end);
    el.addEventListener('touchstart', (e) => { e.preventDefault(); start(); }); el.addEventListener('touchend', end);
}
bindHoldBtn('ctrl-gas', 'throttle');
bindHoldBtn('ctrl-brake', 'brake');
bindHoldBtn('ctrl-wheelie', 'wheelie');
bindHoldBtn('ctrl-burnout', 'burnout');

document.getElementById('ctrl-shift-up').addEventListener('click', () => shiftGear(1));
document.getElementById('ctrl-shift-down').addEventListener('click', () => shiftGear(-1));

function shiftGear(dir) {
    if (player.isBlown) return;
    if (dir > 0 && player.gear < 6) {
        let oldRatio = gearRatios[player.gear] || 1;
        player.gear++;
        let newRatio = gearRatios[player.gear];
        // Fisika nyata perpindahan gigi: RPM jatuh proporsional sesuai rasio gigi baru
        player.rpm = Math.max(1400, player.rpm * (newRatio / oldRatio));
        player.backfireTimer = 6;
    } else if (dir < 0 && player.gear > 0) {
        let oldRatio = gearRatios[player.gear];
        player.gear--;
        if (player.gear > 0) {
            let newRatio = gearRatios[player.gear];
            player.rpm = Math.min(engineData.maxRpm, player.rpm * (newRatio / oldRatio));
        } else {
            player.rpm = 2000;
        }
    }
}

document.getElementById('btn-start-race').addEventListener('click', () => initRace(false));
document.getElementById('btn-solo-test').addEventListener('click', () => initRace(true));
document.getElementById('btn-reset-race').addEventListener('click', resetRace);

function initRace(solo) {
    initAudio();
    isSoloTest = solo;
    trackLen = parseInt(document.getElementById('sel-track-len').value);
    raceState = 'COUNTDOWN';

    document.getElementById('btn-start-race').style.display = 'none';
    document.getElementById('btn-solo-test').style.display = 'none';
    document.getElementById('btn-reset-race').style.display = 'inline-block';
    document.getElementById('start-tree').style.display = 'flex';
    document.querySelectorAll('.bulb').forEach(b => b.classList.remove('on'));

    player = {
        dist: 0, speed: 0, rpm: 1500, gear: 0,
        throttle: 0, brake: false, wheelie: false, burnout: false,
        tireTemp: 30, engineTemp: 75, isBlown: false,
        et: 0, startTime: 0, backfireTimer: 0
    };
    opp = { dist: 0, speed: 0, finished: false, et: 0 };
    particles = [];

    document.getElementById('race-banner').innerText = 'TAHAN REM + BURNOUT UNTUK PANASKAN BAN SEBELUM START!';

    setTimeout(() => document.getElementById('bulb-pre').classList.add('on'), 500);
    setTimeout(() => document.getElementById('bulb-1').classList.add('on'), 1500);
    setTimeout(() => document.getElementById('bulb-2').classList.add('on'), 2300);
    setTimeout(() => document.getElementById('bulb-3').classList.add('on'), 3100);
    setTimeout(() => {
        if (raceState !== 'COUNTDOWN') return;
        document.getElementById('bulb-go').classList.add('on');
        raceState = isSoloTest ? 'SOLO_TEST' : 'RACING';
        player.startTime = performance.now();
        document.getElementById('race-banner').innerText = '🔥 HIJAU! GAS POL DAN OPER GIGI TEPAT WAKTU!';
    }, 4000);
}

function resetRace() {
    raceState = 'IDLE';
    document.getElementById('start-tree').style.display = 'none';
    document.getElementById('btn-start-race').style.display = 'inline-block';
    document.getElementById('btn-solo-test').style.display = 'inline-block';
    document.getElementById('btn-reset-race').style.display = 'none';
    document.getElementById('race-banner').innerText = 'BENGKEL SIAP. SILAKAN UJI COBA KEMBALI.';
    updateSound(1500, 0);
}

function updatePhysics() {
    const dt = 0.016;

    if (raceState === 'COUNTDOWN' || raceState === 'RACING' || raceState === 'SOLO_TEST') {
        if (player.isBlown) {
            player.speed = Math.max(0, player.speed - 15 * dt);
            player.rpm = 1200;
            return;
        }

        // Kalkulasi Temperatur Mesin & Risiko Jebol Real-Time
        let heatGen = (player.throttle * (player.rpm / engineData.maxRpm) * 0.12) + (engineData.knockRisk * 0.25);
        player.engineTemp += heatGen * dt;
        if (player.engineTemp > 125 || (engineData.blowRisk > 45 && player.rpm >= engineData.maxRpm * 0.95 && Math.random() < 0.02)) {
            player.isBlown = true;
            document.getElementById('ui-status').innerText = "JEBOL / MELEDAK!";
            document.getElementById('ui-status').style.color = "var(--red)";
            document.getElementById('race-banner').innerText = `💥 MESIN JEBOL! (Overheat ${Math.round(player.engineTemp)}°C / Detonasi Ekstrem). Ganti blok dan perbaiki setelan spuyer!`;
            updateSound(1200, 0);
            return;
        }

        // Burnout ban
        if (player.burnout && player.throttle > 0 && player.speed < 12) {
            player.rpm = Math.min(engineData.maxRpm, player.rpm + 500 * dt * 60);
            player.tireTemp = Math.min(90, player.tireTemp + 0.4);
            for (let i = 0; i < 2; i++) {
                particles.push({
                    x: 210, y: 285, vx: -2 - Math.random() * 2, vy: -1 - Math.random() * 2,
                    size: 8 + Math.random() * 10, alpha: 0.6, color: '200, 210, 225'
                });
            }
        } else if (player.gear === 0) {
            player.rpm += (player.throttle * 8000 - 500) * dt;
        } else {
            let totalRatio = gearRatios[player.gear] * engineData.finalRatio;
            let targetRpm = (player.speed * 36) * totalRatio;
            player.rpm += (targetRpm - player.rpm) * 0.18 + (player.throttle * 5500 * dt);
        }

        if (player.rpm >= engineData.maxRpm) {
            player.rpm = engineData.maxRpm - (Math.random() * 300);
            player.backfireTimer = 5;
        }
        if (player.rpm < 1400) player.rpm = 1400;

        updateSound(player.rpm, player.throttle);

        if ((raceState === 'RACING' || raceState === 'SOLO_TEST') && !player.burnout) {
            if (player.gear > 0 && player.throttle > 0) {
                let totalRatio = gearRatios[player.gear] * engineData.finalRatio;
                let grip = (state.cfg.tire === 'soft' ? 1.12 : 0.88) * (0.8 + (player.tireTemp / 180));
                let thrust = (engineData.hp * 22 * player.throttle * grip) / (totalRatio * 0.52);
                let drag = 0.45 * Math.pow(player.speed / 3.6, 2);
                let accel = (thrust - drag) / engineData.weight;

                player.speed += accel * dt * 3.6;
            } else {
                player.speed = Math.max(0, player.speed - 9 * dt);
            }

            if (player.brake) player.speed = Math.max(0, player.speed - 40 * dt);

            player.dist += (player.speed / 3.6) * dt;
            player.et = (performance.now() - player.startTime) / 1000;

            if (!isSoloTest && !opp.finished) {
                let target = opponents[selectedOpp];
                if (opp.speed < target.topSpeed) opp.speed += (target.power * 0.38) * dt;
                opp.dist += (opp.speed / 3.6) * dt;
                if (opp.dist >= trackLen) { opp.finished = true; opp.et = player.et; }
            }

            if (player.dist >= trackLen) {
                raceState = 'FINISHED';
                updateSound(1500, 0);
                document.getElementById('btn-reset-race').innerText = '↺ KEMBALI';

                if (!state.bestETs[trackLen] || player.et < state.bestETs[trackLen]) {
                    state.bestETs[trackLen] = player.et;
                }

                if (isSoloTest) {
                    document.getElementById('race-banner').innerText = `🛠️ UJI COBA SELESAI. Waktu: ${player.et.toFixed(3)}s | Suhu Akhir: ${Math.round(player.engineTemp)}°C`;
                } else {
                    let bet = parseInt(document.getElementById('bet-amount').value);
                    let won = !opp.finished && !player.isBlown;
                    if (won) {
                        state.money += bet;
                        document.getElementById('race-banner').innerText = `🏆 MENANG! ET: ${player.et.toFixed(3)}s | Hadiah: +Rp ${bet.toLocaleString('id-ID')}`;
                    } else {
                        state.money = Math.max(0, state.money - bet);
                        document.getElementById('race-banner').innerText = `💥 KALAH / MESIN RUSAK! Waktu: ${player.et.toFixed(3)}s`;
                    }
                }
                saveGame();
            }
        }
    }

    for (let i = particles.length - 1; i >= 0; i--) {
        let p = particles[i];
        p.x += p.vx; p.y += p.vy; p.size += 0.3; p.alpha -= 0.02;
        if (p.alpha <= 0) particles.splice(i, 1);
    }
    if (player.backfireTimer > 0) player.backfireTimer--;

    document.getElementById('tel-rpm').innerText = Math.round(player.rpm).toLocaleString('id-ID');
    document.getElementById('tel-rpm-bar').style.width = Math.min(100, (player.rpm / engineData.maxRpm) * 100) + '%';
    document.getElementById('tel-speed').innerHTML = `${player.speed.toFixed(1)} <small>km/j</small>`;
    document.getElementById('tel-dist').innerText = `Jarak: ${player.dist.toFixed(1)} / ${trackLen}.0 m`;
    document.getElementById('tel-gear').innerText = player.gear === 0 ? 'N' : player.gear;
    document.getElementById('tel-temp').innerText = Math.round(player.engineTemp) + '°C';
    document.getElementById('tel-afr').innerText = `AFR: ${engineData.afr.toFixed(1)} | Knock: ${engineData.knockRisk}%`;
    document.getElementById('gas-state').innerText = Math.round(player.throttle * 100) + '%';
}

// =========================================================================
// RENDER KANVAS 2.5D
// =========================================================================
function renderCanvas() {
    ctx.fillStyle = '#020408';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Langit & Bintang
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 30; i++) {
        let sx = (i * 45 - player.dist * 0.15) % canvas.width;
        if (sx < 0) sx += canvas.width;
        ctx.fillRect(sx, (i * 17) % 120, 1.5, 1.5);
    }

    // Aspal Jalan
    ctx.fillStyle = '#111827';
    ctx.fillRect(0, 220, canvas.width, 170);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 216, canvas.width, 6);

    // Garis Tengah Jalan
    ctx.fillStyle = '#facc15';
    let dashOffset = (player.dist * 20) % 80;
    for (let dx = -dashOffset; dx < canvas.width; dx += 80) {
        ctx.fillRect(dx, 298, 40, 4);
    }

    // Garis Finis
    let finishX = 240 + (trackLen - player.dist) * 24;
    if (finishX > -50 && finishX < canvas.width + 50) {
        for (let row = 0; row < 14; row++) {
            ctx.fillStyle = row % 2 === 0 ? '#ffffff' : '#000000';
            ctx.fillRect(finishX, 222 + row * 12, 12, 12);
        }
    }

    // Lawan AI
    if (!isSoloTest) {
        let oppTarget = opponents[selectedOpp];
        let oppScreenX = 240 + (opp.dist - player.dist) * 24;
        if (oppScreenX > -100 && oppScreenX < canvas.width + 100) {
            ctx.fillStyle = oppTarget.color;
            ctx.fillRect(oppScreenX - 14, 268, 28, 38);
        }
    }

    // Player Bike
    let pScreenX = 240;
    let pScreenY = 332;
    ctx.fillStyle = '#2563eb';
    ctx.fillRect(pScreenX - 16, pScreenY - 24, 32, 44);
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath(); ctx.arc(pScreenX + 4, pScreenY - 32, 8, 0, Math.PI * 2); ctx.fill();

    // Partikel Asap
    particles.forEach(p => {
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
    });
}

function mainLoop() {
    updatePhysics();
    renderCanvas();
    requestAnimationFrame(mainLoop);
}

loadGame();
mainLoop();
