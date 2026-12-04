// =========================================================================
// 1. STATE UTAMA, KONFIGURASI BENGKEL & AUTO-SAVE (LOCALSTORAGE)
// =========================================================================
let state = {
    money: 35000000,
    bestETs: { "201": 0, "402": 0, "500": 0, "800": 0, "1200": 0 },
    cfg: {
        bike: 'r25', body: 'carbon', bore: 62.0, stroke: 41.4, gasket: 0.5,
        valve: 1, cam: 272, spring: 'racing',
        fuel: 'turbo', carbSize: 36, mj: 135, pj: 42,
        ecu: 'aracer', timing: 32, exhaust: 'freeflow', tire: 'soft', psi: 16,
        frontGear: 14, rearGear: 43
    },
    installed: {
        bike: 'r25', body: 'carbon', bore: 62.0, stroke: 41.4, gasket: 0.5,
        valve: 1, cam: 272, spring: 'racing',
        fuel: 'turbo', carbSize: 36,
        ecu: 'aracer', exhaust: 'freeflow', tire: 'soft'
    }
};

function loadGame() {
    const saved = localStorage.getItem('night_drag_master_v4');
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
    syncUIFromState();
}

function saveGame() {
    localStorage.setItem('night_drag_master_v4', JSON.stringify({
        money: state.money,
        bestETs: state.bestETs,
        installed: state.installed
    }));
    updateHUD();
}

function syncUIFromState() {
    document.getElementById('cfg-bike').value = state.cfg.bike;
    document.getElementById('cfg-body').value = state.cfg.body;
    document.getElementById('cfg-bore').value = state.cfg.bore;
    document.getElementById('cfg-stroke').value = state.cfg.stroke;
    document.getElementById('cfg-gasket').value = state.cfg.gasket;
    document.getElementById('cfg-valve').value = state.cfg.valve;
    document.getElementById('cfg-cam').value = state.cfg.cam;
    document.getElementById('cfg-spring').value = state.cfg.spring;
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
    recalculateEngine();
}

// =========================================================================
// 2. KALKULASI FISIKA MESIN & DIAGNOSA MEKANIK
// =========================================================================
let engineData = {
    cc: 249.7, cr: 11.8, weight: 158, hp: 42.0, tq: 26.5,
    maxRpm: 14500, afr: 12.6, knockRisk: 0, is2Stroke: false, finalRatio: 3.07
};

function recalculateEngine() {
    state.cfg.bike = document.getElementById('cfg-bike').value;
    state.cfg.body = document.getElementById('cfg-body').value;
    state.cfg.bore = parseFloat(document.getElementById('cfg-bore').value);
    state.cfg.stroke = parseFloat(document.getElementById('cfg-stroke').value);
    state.cfg.gasket = parseFloat(document.getElementById('cfg-gasket').value);
    state.cfg.valve = parseInt(document.getElementById('cfg-valve').value);
    state.cfg.cam = parseInt(document.getElementById('cfg-cam').value);
    state.cfg.spring = document.getElementById('cfg-spring').value;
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

    // Update label teks slider
    document.getElementById('lbl-bore').innerText = state.cfg.bore.toFixed(1) + ' mm';
    document.getElementById('lbl-stroke').innerText = state.cfg.stroke.toFixed(1) + ' mm';
    document.getElementById('lbl-gasket').innerText = state.cfg.gasket.toFixed(1) + ' mm';
    document.getElementById('lbl-mj').innerText = state.cfg.mj;
    document.getElementById('lbl-pj').innerText = state.cfg.pj;
    document.getElementById('lbl-timing').innerText = state.cfg.timing + '° BTDC';
    document.getElementById('lbl-psi').innerText = state.cfg.psi + ' PSI';
    document.getElementById('lbl-front-gear').innerText = state.cfg.frontGear + ' Mata';
    document.getElementById('lbl-rear-gear').innerText = state.cfg.rearGear + ' Mata';

    let is2S = (state.cfg.bike === 'ninja2t');
    let cyl = (state.cfg.bike === 'r25' || state.cfg.bike === 'cbr') ? 2 : 1;
    let cc = (Math.PI * Math.pow(state.cfg.bore / 2, 2) * state.cfg.stroke * cyl) / 1000;

    // Bobot dasar motor
    const weights = {
        satria: 105, bebek130: 92, gsx: 131, r15: 142, r25: 166,
        cbr: 168, ninja2t: 134, herex: 112, rebah: 94, ffa: 98
    };
    let weight = weights[state.cfg.bike] || 130;
    if (state.cfg.body === 'carbon') weight -= 8;
    if (state.cfg.body === 'trondol') weight -= 16;
    if (state.cfg.body === 'rebah') weight -= 24;

    // Rasio Kompresi Statis
    let baseCR = is2S ? 6.8 : 9.6;
    let cr = baseCR + (state.cfg.bore - 60) * 0.06 + (0.8 - state.cfg.gasket) * 2.2;
    cr = Math.max(6.5, Math.min(16.5, cr));

    // Perhitungan AFR berdasarkan ukuran karbu vs Main Jet
    let idealMJ = 95 + (cc * 0.16) + (state.cfg.carbSize * 0.5);
    let afr = 12.6 * (idealMJ / state.cfg.mj);
    if (state.cfg.fuel === 'methanol') afr *= 0.55; // Methanol butuh AFR lebih kaya (~6.5)

    // Risiko Knocking (Ngelitik) berdasarkan oktan BBM vs Kompresi & Pengapian
    let maxSafeCR = { pertalite: 10.5, turbo: 12.8, bensol: 14.5, methanol: 16.5 }[state.cfg.fuel];
    let knockRisk = 0;
    if (cr > maxSafeCR) knockRisk += (cr - maxSafeCR) * 25;
    if (state.cfg.timing > 35) knockRisk += (state.cfg.timing - 35) * 6;
    if (state.cfg.fuel !== 'methanol' && afr > 13.8) knockRisk += (afr - 13.8) * 20;
    knockRisk = Math.min(100, Math.max(0, Math.round(knockRisk)));

    // Tenaga Kuda (HP) & Torsi
    let hpMult = is2S ? 0.21 : 0.145;
    let hp = cc * hpMult + (state.cfg.valve * 4.2) + ((state.cfg.cam - 240) * 0.17) + (state.cfg.carbSize * 0.24);
    hp *= (1 + (cr - 10) * 0.025);

    const fuelBoost = { pertalite: 0.94, turbo: 1.05, bensol: 1.14, methanol: 1.28 };
    hp *= fuelBoost[state.cfg.fuel];

    if (state.cfg.exhaust === 'freeflow') hp *= 1.05;
    if (state.cfg.exhaust === 'megaphone') hp *= 1.11;
    if (state.cfg.body === 'carbon') hp *= 1.02;

    // Penalti jika AFR terlalu kering/basah atau knocking
    if (knockRisk > 30) hp *= 0.85;

    let maxRpm = { std: 12000, brt: 14500, aracer: 16500 }[state.cfg.ecu];
    if (state.cfg.spring === 'std' && maxRpm > 13000) maxRpm = 13000;

    let finalRatio = state.cfg.rearGear / state.cfg.frontGear;
    let tq = (hp * 7127) / (maxRpm * 0.82);

    engineData = { cc, cr, weight, hp, tq, maxRpm, afr, knockRisk, is2Stroke: is2S, finalRatio };

    // Update UI Bengkel
    document.getElementById('calc-cc').innerText = cc.toFixed(1) + ' cc';
    document.getElementById('calc-cr').innerText = cr.toFixed(1) + ' : 1';
    document.getElementById('calc-weight').innerText = weight + ' kg';
    document.getElementById('calc-type').innerText = is2S ? '2-Tak Racing' : (cyl > 1 ? `${cyl}-Cyl 4T` : '1-Cyl 4T');
    document.getElementById('tel-limiter').innerText = `Limiter: ${maxRpm.toLocaleString('id-ID')} RPM`;

    document.getElementById('calc-final-ratio').innerText = finalRatio.toFixed(2);
    let gearChar = finalRatio > 3.3 ? 'Akselerasi 201M' : (finalRatio < 2.8 ? 'Top Speed 1200M' : 'Seimbang 500M');
    document.getElementById('calc-gear-char').innerText = gearChar;

    // Hitung Tagihan Part Baru
    let costEngine = (state.cfg.bike !== state.installed.bike ? 6000000 : 0) + (state.cfg.body !== state.installed.body ? 2500000 : 0);
    let costBore = (state.cfg.bore !== state.installed.bore || state.cfg.stroke !== state.installed.stroke) ? 3000000 : 0;
    let costHead = (state.cfg.valve !== state.installed.valve || state.cfg.cam !== state.installed.cam) ? 2200000 : 0;
    let costFuel = (state.cfg.carbSize !== state.installed.carbSize || state.cfg.fuel !== state.installed.fuel) ? 1500000 : 0;
    let costEcu = (state.cfg.ecu !== state.installed.ecu || state.cfg.exhaust !== state.installed.exhaust || state.cfg.tire !== state.installed.tire) ? 2800000 : 0;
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

    if (engineData.knockRisk > 35) {
        warnings.push({ cls: 'err', text: `⚠ Bahaya Knocking (${engineData.knockRisk}%)! Naikkan oktan BBM atau tebalkan paking.` });
    }
    if (state.cfg.fuel !== 'methanol' && engineData.afr > 13.6) {
        warnings.push({ cls: 'warn', text: `⚠ Spuyer terlalu kering (AFR ${engineData.afr.toFixed(1)}). Naikkan angka Main Jet!` });
    }
    if (state.cfg.spring === 'std' && state.cfg.ecu !== 'std') {
        warnings.push({ cls: 'warn', text: `⚠ Per klep standar membatasi RPM maksimal di 13.000 RPM.` });
    }

    if (warnings.length === 0) {
        list.innerHTML = `<li class="ok">✓ Setelan mesin optimal (${engineData.hp.toFixed(1)} HP). Siap turun balap!</li>`;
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
    document.getElementById('ui-cr').innerText = engineData.cr.toFixed(1) + ' : 1';
}

// Event Listener semua input bengkel
document.querySelectorAll('.workshop-panel select, .workshop-panel input').forEach(el => {
    el.addEventListener('input', recalculateEngine);
    el.addEventListener('change', recalculateEngine);
});

// Pembayaran & Pemasangan Part
document.getElementById('btn-apply-parts').addEventListener('click', () => {
    let costEngine = (state.cfg.bike !== state.installed.bike ? 6000000 : 0) + (state.cfg.body !== state.installed.body ? 2500000 : 0);
    let costBore = (state.cfg.bore !== state.installed.bore || state.cfg.stroke !== state.installed.stroke) ? 3000000 : 0;
    let costHead = (state.cfg.valve !== state.installed.valve || state.cfg.cam !== state.installed.cam) ? 2200000 : 0;
    let costFuel = (state.cfg.carbSize !== state.installed.carbSize || state.cfg.fuel !== state.installed.fuel) ? 1500000 : 0;
    let costEcu = (state.cfg.ecu !== state.installed.ecu || state.cfg.exhaust !== state.installed.exhaust || state.cfg.tire !== state.installed.tire) ? 2800000 : 0;
    let totalBill = costEngine + costBore + costHead + costFuel + costEcu;

    if (totalBill === 0) {
        alert('Tidak ada perubahan komponen baru yang perlu dibayar.');
        return;
    }
    if (state.money < totalBill) {
        alert('Kas bengkel tidak mencukupi! Menangkan balapan dulu untuk cari modal.');
        return;
    }

    state.money -= totalBill;
    Object.assign(state.installed, state.cfg);
    recalculateEngine();
    saveGame();
    alert(`Sukses! Part modifikasi terpasang. Kas berkurang Rp ${totalBill.toLocaleString('id-ID')}`);
});

// =========================================================================
// 3. NAVIGASI TAB & UJI DYNOJET 250i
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

    // Grid Dyno
    dCtx.strokeStyle = '#1e293b';
    dCtx.lineWidth = 1;
    for (let i = 1; i < 5; i++) {
        dCtx.beginPath();
        dCtx.moveTo(0, (dCanvas.height / 5) * i);
        dCtx.lineTo(dCanvas.width, (dCanvas.height / 5) * i);
        dCtx.stroke();
    }

    // Kurva Tenaga (HP) - Biru Cyan
    dCtx.strokeStyle = '#38bdf8';
    dCtx.lineWidth = 3;
    dCtx.beginPath();
    for (let x = 0; x < dCanvas.width; x++) {
        let ratio = x / dCanvas.width;
        let curve = Math.sin(ratio * Math.PI * 0.85) * (0.4 + ratio * 0.7);
        let y = dCanvas.height - (curve * (dCanvas.height * 0.8));
        if (x === 0) dCtx.moveTo(x, y); else dCtx.lineTo(x, y);
    }
    dCtx.stroke();

    // Kurva Torsi (Nm) - Kuning Emas
    dCtx.strokeStyle = '#eab308';
    dCtx.lineWidth = 2;
    dCtx.beginPath();
    for (let x = 0; x < dCanvas.width; x++) {
        let ratio = x / dCanvas.width;
        let curve = Math.sin(ratio * Math.PI * 0.95) * (0.85 - ratio * 0.25);
        let y = dCanvas.height - (curve * (dCanvas.height * 0.7));
        if (x === 0) dCtx.moveTo(x, y); else dCtx.lineTo(x, y);
    }
    dCtx.stroke();

    document.getElementById('dyno-hp').innerText = engineData.hp.toFixed(1) + ' HP';
    document.getElementById('dyno-tq').innerText = engineData.tq.toFixed(1) + ' Nm';
    document.getElementById('dyno-rpm').innerText = Math.round(engineData.maxRpm * 0.92).toLocaleString('id-ID') + ' RPM';
    let estET = (500 / (engineData.hp * 0.95) + (engineData.weight / 45)).toFixed(3);
    document.getElementById('dyno-et').innerText = estET + ' s';
});

// =========================================================================
// 4. WEB AUDIO API (SUARA KNALPOT 2-TAK & 4-TAK REAL-TIME)
// =========================================================================
let audioCtx = null, osc1 = null, osc2 = null, gainNode = null;
let audioEnabled = true;

function initAudio() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        osc1 = audioCtx.createOscillator();
        osc2 = audioCtx.createOscillator();
        gainNode = audioCtx.createGain();

        osc1.type = 'sawtooth';
        osc2.type = 'square';
        gainNode.gain.setValueAtTime(0, audioCtx.currentTime);

        osc1.connect(gainNode);
        osc2.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        osc1.start();
        osc2.start();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
}

function updateSound(rpm, throttle, isLimiter) {
    if (!audioEnabled || !audioCtx || !gainNode) return;
    let baseFreq = engineData.is2Stroke ? (55 + (rpm / 15000) * 420) : (38 + (rpm / 15000) * 280);
    if (isLimiter) baseFreq *= (Math.random() > 0.5 ? 0.85 : 1.05); // Efek brebet limiter

    osc1.frequency.setTargetAtTime(baseFreq, audioCtx.currentTime, 0.03);
    osc2.frequency.setTargetAtTime(baseFreq * 1.5, audioCtx.currentTime, 0.03);

    let vol = (raceState === 'IDLE') ? 0 : (0.03 + throttle * 0.14);
    gainNode.gain.setTargetAtTime(vol, audioCtx.currentTime, 0.04);
}

document.getElementById('btn-audio').addEventListener('click', () => {
    audioEnabled = !audioEnabled;
    document.getElementById('btn-audio').innerText = audioEnabled ? '🔊 AUDIO: ON' : '🔇 AUDIO: OFF';
    if (!audioEnabled && gainNode) gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
});

// =========================================================================
// 5. FISIKA BALAPAN, KONTROL & ANIMASI KANVAS 2.5D SINEMATIK
// =========================================================================
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

let raceState = 'IDLE'; // IDLE, COUNTDOWN, RACING, SOLO_TEST, FINISHED
let trackLen = 500;
let isSoloTest = false;
let selectedOpp = 0;

const opponents = [
    { name: 'Satria FU 180cc', topSpeed: 145, power: 26, color: '#38bdf8', style: 'sport' },
    { name: 'Ninja 150 RR 2-Tak', topSpeed: 185, power: 42, color: '#22c55e', style: '2tak' },
    { name: 'Herex Tiger Trondol', topSpeed: 172, power: 38, color: '#eab308', style: 'herex' },
    { name: 'Rangka Rebah 200cc', topSpeed: 196, power: 46, color: '#a855f7', style: 'rebah' },
    { name: 'Sport Fairing R25', topSpeed: 208, power: 52, color: '#f97316', style: 'sport' },
    { name: 'Monster FFA Methanol', topSpeed: 238, power: 68, color: '#ef4444', style: 'rebah' }
];

let player = {
    dist: 0, speed: 0, rpm: 1500, gear: 0,
    throttle: 0, brake: false, wheelie: false, burnout: false,
    wheelieAngle: 0, tireTemp: 32, engineTemp: 78,
    et: 0, startTime: 0, maxGearReached: 0, backfireTimer: 0
};

let opp = { dist: 0, speed: 0, wheelieAngle: 0, finished: false, et: 0 };
let particles = []; // Asap burnout, percikan api knalpot, debu

// Pilihan Lawan & Trek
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

// Kontrol Keyboard & Sentuh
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
    if (dir > 0 && player.gear < 6) {
        player.gear++;
        if (player.rpm > engineData.maxRpm * 0.75) player.backfireTimer = 8; // Api knalpot saat oper gigi atas
    } else if (dir < 0 && player.gear > 0) {
        player.gear--;
    }
    if (player.gear > player.maxGearReached) player.maxGearReached = player.gear;
}

// Start & Reset Balapan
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
        wheelieAngle: 0, tireTemp: 32, engineTemp: 78,
        et: 0, startTime: 0, maxGearReached: 0, backfireTimer: 0
    };
    opp = { dist: 0, speed: 0, wheelieAngle: 0, finished: false, et: 0 };
    particles = [];

    document.getElementById('race-banner').innerText = 'TAHAN REM [S] + BURNOUT [B] UNTUK PANASKAN BAN SEBELUM LAMPU HIJAU!';

    setTimeout(() => document.getElementById('bulb-pre').classList.add('on'), 600);
    setTimeout(() => document.getElementById('bulb-1').classList.add('on'), 1800);
    setTimeout(() => document.getElementById('bulb-2').classList.add('on'), 2600);
    setTimeout(() => document.getElementById('bulb-3').classList.add('on'), 3400);
    setTimeout(() => {
        if (raceState !== 'COUNTDOWN') return;
        document.getElementById('bulb-go').classList.add('on');
        raceState = isSoloTest ? 'SOLO_TEST' : 'RACING';
        player.startTime = performance.now();
        document.getElementById('race-banner').innerText = '🔥 LAMPU HIJAU! OPER GIGI [E] & GAS POL [W]!';
    }, 4200);
}

function resetRace() {
    raceState = 'IDLE';
    document.getElementById('start-tree').style.display = 'none';
    document.getElementById('btn-start-race').style.display = 'inline-block';
    document.getElementById('btn-solo-test').style.display = 'inline-block';
    document.getElementById('btn-reset-race').style.display = 'none';
    document.getElementById('race-banner').innerText = 'BENGKEL SIAP. SILAKAN OPREK ATAU MULAI BALAPAN LAGI.';
    updateSound(1500, 0, false);
}

// =========================================================================
// 6. UPDATE FISIKA & RENDER GRAFIK 2.5D SINEMATIK
// =========================================================================
function updatePhysics() {
    const dt = 0.016;
    const gearRatios = [0, 2.85, 2.05, 1.58, 1.28, 1.08, 0.94];
    let isLimiter = false;

    if (raceState === 'COUNTDOWN' || raceState === 'RACING' || raceState === 'SOLO_TEST') {
        // Burnout memanaskan ban & bikin asap tebal
        if (player.burnout && player.throttle > 0 && player.speed < 15) {
            player.rpm = Math.min(engineData.maxRpm, player.rpm + 450);
            player.tireTemp = Math.min(95, player.tireTemp + 0.35);
            for (let i = 0; i < 3; i++) {
                particles.push({
                    x: 210, y: 285, vx: -2 - Math.random() * 3, vy: -1 - Math.random() * 2,
                    size: 10 + Math.random() * 12, alpha: 0.7, color: '220, 225, 235'
                });
            }
        } else if (player.gear === 0) {
            player.rpm += (player.throttle * 9500 - 450) * dt * 2.5;
        } else {
            let totalRatio = gearRatios[player.gear] * engineData.finalRatio;
            let wheelRpm = (player.speed * 34) * totalRatio;
            player.rpm += (wheelRpm - player.rpm) * 0.15 + (player.throttle * 5200 * dt);
        }

        if (player.rpm >= engineData.maxRpm) {
            player.rpm = engineData.maxRpm - (Math.random() * 250);
            isLimiter = true;
            if (Math.random() > 0.7) player.backfireTimer = 4;
        }
        if (player.rpm < 1400) player.rpm = 1400;

        updateSound(player.rpm, player.throttle, isLimiter);

        // Akselerasi saat lampu hijau
        if ((raceState === 'RACING' || raceState === 'SOLO_TEST') && !player.burnout) {
            if (player.gear > 0 && player.throttle > 0) {
                let totalRatio = gearRatios[player.gear] * engineData.finalRatio;
                let gripBonus = (state.cfg.tire === 'soft' ? 1.15 : 0.92) * (0.8 + (player.tireTemp / 200));
                let thrust = (engineData.hp * 24 * player.throttle * gripBonus) / (totalRatio * 0.55);
                let airDrag = 0.42 * Math.pow(player.speed / 3.6, 2);
                let accel = (thrust - airDrag) / engineData.weight;

                player.speed += accel * dt * 3.6;

                // Efek Jengat (Wheelie) saat akselerasi keras di gigi 1-2
                if (player.gear <= 2 && accel > 6.5 && !player.wheelie) {
                    player.wheelieAngle = Math.min(0.32, player.wheelieAngle + 0.015);
                } else {
                    player.wheelieAngle = Math.max(0, player.wheelieAngle - 0.02);
                }
            } else {
                player.speed = Math.max(0, player.speed - 10 * dt);
                player.wheelieAngle = Math.max(0, player.wheelieAngle - 0.02);
            }

            if (player.brake) player.speed = Math.max(0, player.speed - 45 * dt);

            player.dist += (player.speed / 3.6) * dt;
            player.et = (performance.now() - player.startTime) / 1000;

            // Update Lawan AI
            if (!isSoloTest && !opp.finished) {
                let target = opponents[selectedOpp];
                let oppAccel = (target.power * 0.42);
                if (opp.speed < target.topSpeed) opp.speed += oppAccel * dt;
                opp.dist += (opp.speed / 3.6) * dt;
                if (opp.dist >= trackLen) {
                    opp.finished = true;
                    opp.et = player.et;
                }
            }

            // Cek Finis
            if (player.dist >= trackLen) {
                raceState = 'FINISHED';
                updateSound(1500, 0, false);
                document.getElementById('btn-reset-race').innerText = '↺ KEMBALI';

                if (!state.bestETs[trackLen] || player.et < state.bestETs[trackLen]) {
                    state.bestETs[trackLen] = player.et;
                }

                if (isSoloTest) {
                    let advice = generateSoloAdvice();
                    document.getElementById('race-banner').innerText = `🛠️ SOLO TEST (${player.et.toFixed(3)}s): ${advice}`;
                } else {
                    let bet = parseInt(document.getElementById('bet-amount').value);
                    let won = !opp.finished;
                    if (won) {
                        state.money += bet;
                        document.getElementById('race-banner').innerText = `🏆 MENANG TELAK! Waktu: ${player.et.toFixed(3)}s | Hadiah: +Rp ${bet.toLocaleString('id-ID')}`;
                    } else {
                        state.money = Math.max(0, state.money - bet);
                        document.getElementById('race-banner').innerText = `💥 KALAH TIPIS! Waktu Kamu: ${player.et.toFixed(3)}s vs Lawan: ${opp.et.toFixed(3)}s`;
                    }
                }
                saveGame();
            }
        }
    }

    // Update Partikel Asap
    for (let i = particles.length - 1; i >= 0; i--) {
        let p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.size += 0.4;
        p.alpha -= 0.015;
        if (p.alpha <= 0) particles.splice(i, 1);
    }
    if (player.backfireTimer > 0) player.backfireTimer--;

    // Update Telemetri Cockpit
    document.getElementById('tel-rpm').innerText = Math.round(player.rpm).toLocaleString('id-ID');
    document.getElementById('tel-rpm-bar').style.width = Math.min(100, (player.rpm / engineData.maxRpm) * 100) + '%';
    document.getElementById('tel-speed').innerHTML = `${player.speed.toFixed(1)} <small>km/j</small>`;
    document.getElementById('tel-dist').innerText = `Jarak: ${player.dist.toFixed(1)} / ${trackLen}.0 m`;
    document.getElementById('tel-gear').innerText = player.gear === 0 ? 'N' : player.gear;
    let gripPct = Math.min(100, Math.round(65 + (player.tireTemp - 30) * 0.55));
    document.getElementById('tel-tire-temp').innerText = `Suhu Ban: ${Math.round(player.tireTemp)}°C (Grip ${gripPct}%)`;
    document.getElementById('tel-afr').innerText = `AFR: ${engineData.afr.toFixed(1)} | Knock: ${engineData.knockRisk}%`;
    document.getElementById('gas-state').innerText = Math.round(player.throttle * 100) + '%';
}

function generateSoloAdvice() {
    if (player.maxGearReached < 5 && trackLen >= 500) return "Gigi belum sampai 6! Oper gigi lebih cepat di RPM puncak.";
    if (player.rpm >= engineData.maxRpm * 0.98 && player.gear === 6) return "Nafas habis mentok limiter di gigi 6! Perkecil gir belakang agar top speed naik.";
    if (player.tireTemp < 45) return "Ban masih dingin saat start! Tahan Rem [S] + Burnout [B] sebelum lampu hijau.";
    return "Setelan sudah sangat presisi! Siap adu taruhan melawan bos lintasan.";
}

// =========================================================================
// 7. RENDER VISUAL MOTOR DETAIL & SUASANA BALAP MALAM
// =========================================================================
function drawDetailedBike(x, y, style, primaryColor, angle, isPlayer) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-angle);

    // Sorot Lampu Depan (Headlamp Beam)
    let grad = ctx.createLinearGradient(35, -25, 220, 10);
    grad.addColorStop(0, 'rgba(255, 250, 220, 0.45)');
    grad.addColorStop(1, 'rgba(255, 250, 220, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(35, -26);
    ctx.lineTo(220, -5);
    ctx.lineTo(220, 20);
    ctx.lineTo(35, -18);
    ctx.fill();

    // Roda Belakang & Depan (Velg Racing)
    ctx.fillStyle = '#090d16';
    ctx.beginPath(); ctx.arc(-32, 0, 16, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(36, 0, 16, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(-32, 0, 10, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(36, 0, 10, 0, Math.PI * 2); ctx.stroke();

    // Swingarm & Shock Depan
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-32, 0); ctx.lineTo(-5, -12); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(36, 0); ctx.lineTo(22, -32); ctx.stroke();

    // Knalpot & Api Backfire
    ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(-5, -8); ctx.lineTo(-42, -14); ctx.stroke();
    if (isPlayer && player.backfireTimer > 0) {
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.moveTo(-42, -14); ctx.lineTo(-65, -20); ctx.lineTo(-58, -12); ctx.lineTo(-68, -8);
        ctx.fill();
    }

    // Bodi Motor berdasarkan Gaya (Sport Fairing / Herex / Rangka Rebah)
    ctx.fillStyle = primaryColor;
    if (style === 'rebah') {
        // Rangka Rebah Super Tipis Drag Style
        ctx.fillRect(-28, -22, 54, 7);
        // Joki Nunduk Lurus (Superman Style)
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(-35, -32, 42, 8);
        ctx.beginPath(); ctx.arc(12, -29, 7, 0, Math.PI * 2); ctx.fill();
    } else if (style === 'herex') {
        // Tangki GL / Herex Trondol
        ctx.fillRect(-15, -30, 26, 12);
        ctx.fillStyle = '#1e293b'; ctx.fillRect(-32, -24, 18, 6);
        // Joki Nunduk
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath(); ctx.arc(4, -42, 8, 0, Math.PI * 2); ctx.fill();
        ctx.fillRect(-16, -38, 20, 10);
    } else {
        // Sport Fairing / 2-Tak Full Bodi
        ctx.beginPath();
        ctx.moveTo(-34, -26);
        ctx.lineTo(15, -32);
        ctx.lineTo(40, -20);
        ctx.lineTo(24, -8);
        ctx.lineTo(-15, -10);
        ctx.closePath();
        ctx.fill();
        // Windshield & Helm Joki
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath(); ctx.moveTo(15, -32); ctx.lineTo(28, -40); ctx.lineTo(34, -24); ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(2, -40, 8, 0, Math.PI * 2); ctx.fill();
    }

    ctx.restore();
}

function renderCinematicCanvas() {
    ctx.save();

    // Efek Guncangan Kamera (Screen Shake) saat kecepatan tinggi
    if (player.speed > 140) {
        let shake = (player.speed - 140) * 0.025;
        ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
    }

    // 1. Langit Malam & Kota di Kejauhan
    let skyGrad = ctx.createLinearGradient(0, 0, 0, 210);
    skyGrad.addColorStop(0, '#02040a');
    skyGrad.addColorStop(1, '#0f172a');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Bintang & Lampu Kota Parallax
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 35; i++) {
        let sx = (i * 47 - player.dist * 0.2) % canvas.width;
        if (sx < 0) sx += canvas.width;
        ctx.fillRect(sx, (i * 19) % 130, 1.5, 1.5);
    }

    // 2. Kerumunan Penonton Liaran Malam & Tiang Lampu Jalan
    let poleSpacing = 220;
    let poleOffset = (player.dist * 18) % poleSpacing;
    for (let px = -poleOffset; px < canvas.width + poleSpacing; px += poleSpacing) {
        // Tiang Lampu PJU
        ctx.fillStyle = '#334155';
        ctx.fillRect(px, 110, 4, 110);
        ctx.fillStyle = '#fef08a';
        ctx.beginPath(); ctx.arc(px + 8, 112, 5, 0, Math.PI * 2); ctx.fill();

        // Siluet Penonton Liaran di Pinggir Jalan
        for (let c = 0; c < 6; c++) {
            let cx = px + 25 + c * 28;
            ctx.fillStyle = '#090d16';
            ctx.beginPath(); ctx.arc(cx, 198, 5, 0, Math.PI * 2); ctx.fill();
            ctx.fillRect(cx - 5, 203, 10, 17);
            // Cahaya HP / Flare Penonton
            if ((c + Math.floor(px)) % 4 === 0) {
                ctx.fillStyle = '#ef4444';
                ctx.fillRect(cx + 3, 195, 3, 3);
            }
        }
    }

    // 3. Aspal Jalan Raya Malam (2 Jalur)
    ctx.fillStyle = '#111827';
    ctx.fillRect(0, 220, canvas.width, 170);

    // Pembatas Pinggir Jalan
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 216, canvas.width, 6);

    // Marka Garis Putus-Putus Tengah Jalan Bergerak Cepat
    ctx.fillStyle = '#facc15';
    let dashOffset = (player.dist * 24) % 90;
    for (let dx = -dashOffset; dx < canvas.width; dx += 90) {
        ctx.fillRect(dx, 298, 45, 4);
    }

    // 4. Garis Start & Garis Finis
    let startX = 240 - player.dist * 24;
    if (startX > -50 && startX < canvas.width) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(startX, 222, 6, 168);
    }
    let finishX = 240 + (trackLen - player.dist) * 24;
    if (finishX > -50 && finishX < canvas.width + 50) {
        // Gapura Finis Kotak-kotak
        for (let row = 0; row < 14; row++) {
            ctx.fillStyle = row % 2 === 0 ? '#ffffff' : '#000000';
            ctx.fillRect(finishX, 222 + row * 12, 12, 12);
        }
    }

    // 5. Render Lawan AI (Jika bukan Solo Test)
    if (!isSoloTest) {
        let oppTarget = opponents[selectedOpp];
        let oppScreenX = 240 + (opp.dist - player.dist) * 24;
        if (oppScreenX > -120 && oppScreenX < canvas.width + 120) {
            drawDetailedBike(oppScreenX, 265, oppTarget.style, oppTarget.color, 0, false);
        }
    }

    // 6. Render Motor Player
    let pStyle = (state.cfg.bike === 'ninja2t') ? 'sport' : (state.cfg.body === 'rebah' || state.cfg.bike === 'rebah' ? 'rebah' : (state.cfg.bike === 'herex' || state.cfg.body === 'trondol' ? 'herex' : 'sport'));
    drawDetailedBike(240, 335, pStyle, '#2563eb', player.wheelieAngle, true);

    // 7. Render Partikel Asap Burnout
    particles.forEach(p => {
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
    });

    ctx.restore();
}

function mainLoop() {
    updatePhysics();
    renderCinematicCanvas();
    requestAnimationFrame(mainLoop);
}

// Jalankan Sistem Utama
loadGame();
mainLoop();
