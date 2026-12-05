// =========================================================================
// DATABASE MOTOR LENGKAP (BEBEK, MATIC, SPORT, HEREX, 2T, FFA)
// =========================================================================
const bikeDatabase = {
    beat:    { name: "Honda Beat Fi 110", stockBore: 50.0, maxBore: 58.0, stockStroke: 55.1, maxStroke: 66.0, baseWeight: 89, cyl: 1, is2S: false, isMatic: true },
    mio:     { name: "Yamaha Mio M3 125", stockBore: 52.4, maxBore: 63.0, stockStroke: 57.9, maxStroke: 68.0, baseWeight: 88, cyl: 1, is2S: false, isMatic: true },
    nmax:    { name: "Yamaha NMax 155", stockBore: 58.0, maxBore: 65.0, stockStroke: 58.7, maxStroke: 70.0, baseWeight: 127, cyl: 1, is2S: false, isMatic: true },
    bebek130:{ name: "Bebek 130cc TU", stockBore: 51.0, maxBore: 57.0, stockStroke: 63.1, maxStroke: 70.0, baseWeight: 92, cyl: 1, is2S: false, isMatic: false },
    satria:  { name: "Satria FU 150", stockBore: 62.0, maxBore: 74.0, stockStroke: 48.8, maxStroke: 64.0, baseWeight: 105, cyl: 1, is2S: false, isMatic: false },
    gsx:     { name: "Suzuki GSX-R150", stockBore: 62.0, maxBore: 72.0, stockStroke: 48.8, maxStroke: 60.0, baseWeight: 131, cyl: 1, is2S: false, isMatic: false },
    r15:     { name: "Yamaha R15 V4 VVA", stockBore: 58.0, maxBore: 67.0, stockStroke: 58.7, maxStroke: 70.0, baseWeight: 142, cyl: 1, is2S: false, isMatic: false },
    herex:   { name: "GL Herex Tiger", stockBore: 63.5, maxBore: 82.0, stockStroke: 62.2, maxStroke: 88.0, baseWeight: 112, cyl: 1, is2S: false, isMatic: false },
    ninja2t: { name: "Ninja 150 RR 2T", stockBore: 59.0, maxBore: 70.0, stockStroke: 54.4, maxStroke: 66.0, baseWeight: 134, cyl: 1, is2S: true, isMatic: false },
    ffa:     { name: "Monster Open FFA", stockBore: 75.0, maxBore: 95.0, stockStroke: 60.0, maxStroke: 95.0, baseWeight: 95, cyl: 1, is2S: false, isMatic: false }
};

// State Utama & Garasi Multi-Motor (Setingan tersimpan per motor)
let state = {
    money: 65000000,
    activeBike: 'satria',
    garage: {},
    bestETs: { "201": 0, "402": 0, "500": 0, "1200": 0 }
};

function getDefaultBikeState(bikeKey) {
    let b = bikeDatabase[bikeKey];
    return {
        key: bikeKey,
        unlocked: true,
        body: 'trondol', bore: b.stockBore, stroke: b.stockStroke, gasket: 0.5,
        valve: 1, cam: 268, spring: 'swedia',
        fuelSys: 'carb', fuel: 'turbo', carbSize: 34, mj: 125, pj: 38,
        ecu: 'aracer', timingMap: [28, 30, 32, 30, 26],
        exhaust: 'freeflow', velg: 'rossi', tire: 'soft', psi: 16,
        partsOwned: ['body', 'bore', 'valve', 'cam', 'carb', 'ecu', 'exhaust', 'velg', 'tire']
    };
}

function loadGame() {
    const saved = localStorage.getItem('ultimate_garage_sim_v2');
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            if (parsed.money !== undefined) state.money = parsed.money;
            if (parsed.activeBike) state.activeBike = parsed.activeBike;
            if (parsed.garage) state.garage = parsed.garage;
            if (parsed.bestETs) state.bestETs = parsed.bestETs;
        } catch (e) {}
    }
    // Pastikan semua motor di garasi terinisialisasi
    Object.keys(bikeDatabase).forEach(k => {
        if (!state.garage[k]) state.garage[k] = getDefaultBikeState(k);
    });
    buildEcuGrid();
    syncUIFromActiveBike();
}

function saveGame() {
    localStorage.setItem('ultimate_garage_sim_v2', JSON.stringify(state));
    updateHUD();
}

function getActiveConfig() {
    return state.garage[state.activeBike];
}

function buildEcuGrid() {
    const grid = document.getElementById('ecu-map-grid');
    grid.innerHTML = '';
    let cfg = getActiveConfig();
    let rpmLabels = ['4000 RPM', '7000 RPM', '10000 RPM', '13000 RPM', '15500 RPM'];
    
    rpmLabels.forEach((lbl, idx) => {
        let cell = document.createElement('div');
        cell.className = 'map-cell';
        cell.innerHTML = `<span>${lbl}</span><input type="number" min="15" max="45" value="${cfg.timingMap[idx]}" data-index="${idx}">`;
        grid.appendChild(cell);
    });

    grid.querySelectorAll('input').forEach(inp => {
        inp.addEventListener('input', (e) => {
            let idx = parseInt(e.target.dataset.index);
            cfg.timingMap[idx] = parseFloat(e.target.value) || 30;
            recalculateEngine();
        });
    });
}

function updateSliderLimits() {
    let cfg = getActiveConfig();
    let bInfo = bikeDatabase[cfg.key];
    let bSlider = document.getElementById('cfg-bore');
    let sSlider = document.getElementById('cfg-stroke');

    bSlider.min = bInfo.stockBore - 2;
    bSlider.max = bInfo.maxBore;
    sSlider.min = bInfo.stockStroke - 4;
    sSlider.max = bInfo.maxStroke;
}

function syncUIFromActiveBike() {
    let cfg = getActiveConfig();
    document.getElementById('cfg-bike').value = cfg.key;
    document.getElementById('cfg-body').value = cfg.body;
    document.getElementById('cfg-valve').value = cfg.valve;
    document.getElementById('cfg-cam').value = cfg.cam;
    document.getElementById('cfg-spring').value = cfg.spring;
    document.getElementById('cfg-fuel-sys').value = cfg.fuelSys;
    document.getElementById('cfg-fuel').value = cfg.fuel;
    document.getElementById('cfg-carb-size').value = cfg.carbSize;
    document.getElementById('cfg-mj').value = cfg.mj;
    document.getElementById('cfg-pj').value = cfg.pj;
    document.getElementById('cfg-ecu').value = cfg.ecu;
    document.getElementById('cfg-exhaust').value = cfg.exhaust;
    document.getElementById('cfg-velg').value = cfg.velg;
    document.getElementById('cfg-tire').value = cfg.tire;
    
    updateSliderLimits();
    document.getElementById('cfg-bore').value = cfg.bore;
    document.getElementById('cfg-stroke').value = cfg.stroke;
    
    buildEcuGrid();
    recalculateEngine();
    renderGarageList();
}

// =========================================================================
// KALKULASI FISIKA MESIN REALISTIS & SUPYER AFR
// =========================================================================
let engineData = {
    cc: 147.3, cr: 11.5, weight: 105, hp: 35.0, tq: 22.0,
    maxRpm: 14000, afr: 12.8, knockRisk: 0, blowRisk: 0, is2S: false, isMatic: false
};

function recalculateEngine() {
    let cfg = getActiveConfig();
    let bInfo = bikeDatabase[cfg.key];

    cfg.body = document.getElementById('cfg-body').value;
    cfg.bore = parseFloat(document.getElementById('cfg-bore').value);
    cfg.stroke = parseFloat(document.getElementById('cfg-stroke').value);
    cfg.valve = parseInt(document.getElementById('cfg-valve').value);
    cfg.cam = parseInt(document.getElementById('cfg-cam').value);
    cfg.spring = document.getElementById('cfg-spring').value;
    cfg.fuelSys = document.getElementById('cfg-fuel-sys').value;
    cfg.fuel = document.getElementById('cfg-fuel').value;
    cfg.carbSize = parseInt(document.getElementById('cfg-carb-size').value);
    cfg.mj = parseInt(document.getElementById('cfg-mj').value);
    cfg.pj = parseInt(document.getElementById('cfg-pj').value);
    cfg.ecu = document.getElementById('cfg-ecu').value;
    cfg.exhaust = document.getElementById('cfg-exhaust').value;
    cfg.velg = document.getElementById('cfg-velg').value;
    cfg.tire = document.getElementById('cfg-tire').value;

    document.getElementById('lbl-bore').innerText = cfg.bore.toFixed(1) + ' mm';
    document.getElementById('lbl-stroke').innerText = cfg.stroke.toFixed(1) + ' mm';

    let cc = (Math.PI * Math.pow(cfg.bore / 2, 2) * cfg.stroke * bInfo.cyl) / 1000;
    let weight = bInfo.baseWeight;
    if (cfg.body === 'carbon') weight -= 8;
    if (cfg.body === 'trondol') weight -= 15;
    if (cfg.body === 'rebah') weight -= 24;
    if (cfg.velg === 'rossi') weight -= 4;

    let baseCR = bInfo.is2S ? 7.0 : 10.5;
    let cr = baseCR + (cfg.bore - bInfo.stockBore) * 0.08;
    cr = Math.max(6.5, Math.min(16.5, cr));

    let idealMJ = 95 + (cc * 0.17) + (cfg.carbSize * 0.4);
    let afr = 12.8 * (idealMJ / cfg.mj);
    if (cfg.fuel === 'methanol') afr *= 0.58;

    let maxSafeCR = { pertalite: 10.5, turbo: 12.8, bensol: 14.5, methanol: 16.5 }[cfg.fuel];
    let knockRisk = 0;
    if (cr > maxSafeCR) knockRisk += (cr - maxSafeCR) * 28;
    let avgTiming = cfg.timingMap.reduce((a,b)=>a+b,0) / cfg.timingMap.length;
    if (avgTiming > 33) knockRisk += (avgTiming - 33) * 7;
    knockRisk = Math.min(100, Math.max(0, Math.round(knockRisk)));

    let hpMult = bInfo.is2S ? 0.23 : 0.15;
    let hp = cc * hpMult + (cfg.valve * 3.8) + ((cfg.cam - 235) * 0.15) + (cfg.carbSize * 0.22);
    hp *= (1 + (cr - 10) * 0.024);

    const fuelBoost = { pertalite: 0.95, turbo: 1.06, bensol: 1.15, methanol: 1.30 };
    hp *= fuelBoost[cfg.fuel];
    if (cfg.exhaust === 'freeflow') hp *= 1.05;
    if (cfg.exhaust === 'megaphone') hp *= 1.11;
    if (cfg.exhaust === 'titanium') hp *= 1.13;
    if (knockRisk > 30) hp *= 0.82;

    let maxRpm = { std: 11500, tuneboost: 13000, brt: 14500, aracer: 16500 }[cfg.ecu];
    let tq = (hp * 7127) / (maxRpm * 0.84);

    engineData = {
        cc, cr, weight, hp, tq, maxRpm, afr, knockRisk,
        blowRisk: knockRisk, is2S: bInfo.is2S, isMatic: bInfo.isMatic
    };

    document.getElementById('calc-cc').innerText = cc.toFixed(1) + ' cc';
    document.getElementById('calc-cr').innerText = cr.toFixed(1) + ' : 1';
    document.getElementById('calc-weight').innerText = weight + ' kg';
    
    let riskEl = document.getElementById('calc-risk');
    if (knockRisk > 40) { riskEl.innerText = "BAHAYA DETONASI!"; riskEl.style.color = "var(--red)"; }
    else if (knockRisk > 15) { riskEl.innerText = "Ngelitik Sikit"; riskEl.style.color = "var(--yellow)"; }
    else { riskEl.innerText = "Aman Sentosa"; riskEl.style.color = "var(--green)"; }

    document.getElementById('ui-active-motor').innerText = bInfo.name;
    updateHUD();
}

function updateHUD() {
    document.getElementById('ui-money').innerText = 'Rp ' + state.money.toLocaleString('id-ID');
}

// Ganti Motor (Garasi)
document.getElementById('cfg-bike').addEventListener('change', (e) => {
    state.activeBike = e.target.value;
    syncUIFromActiveBike();
});

function renderGarageList() {
    const list = document.getElementById('garage-motor-list');
    list.innerHTML = '';
    Object.keys(bikeDatabase).forEach(k => {
        let b = bikeDatabase[k];
        let card = document.createElement('div');
        card.className = `garage-card ${k === state.activeBike ? 'active' : ''}`;
        card.innerHTML = `
            <strong>${b.name}</strong>
            <p style="font-size:10px; color:var(--text-muted);">${b.isMatic ? 'Transmisi CVT Matic' : (b.is2S ? '2-Tak Manual' : '4-Tak Manual')}</p>
            <button class="btn-primary" style="margin-top:4px; padding:4px;" onclick="switchGarageMotor('${k}')">${k === state.activeBike ? 'Sedang Dipakai' : 'Pilih Motor'}</button>
        `;
        list.appendChild(card);
    });
}

function switchGarageMotor(k) {
    state.activeBike = k;
    syncUIFromActiveBike();
}

// Navigasi Mode (Track / Dyno / Garage)
document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.view-section').forEach(v => v.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(`view-${btn.dataset.mode}`).classList.add('active');
    });
});

document.querySelectorAll('.ws-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.ws-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.ws-content').forEach(c => c.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById(tab.dataset.tab).classList.add('active');
    });
});

document.getElementById('btn-apply-parts').addEventListener('click', () => {
    saveGame();
    alert('Setingan motor berhasil disimpan di garasi! Tidak ada biaya tambahan karena barang sudah terbeli.');
});

// =========================================================================
// INTERACTIVE DYNO ROOM (Tahan Gas & Cari Peak Power)
// =========================================================================
let dynoActive = false;
let dynoThrottle = 0;
let dynoRpm = 1500;

document.getElementById('btn-dyno-gas').addEventListener('mousedown', () => dynoActive = true);
document.getElementById('btn-dyno-stop').addEventListener('click', () => { dynoActive = false; dynoThrottle = 0; });

function runDynoSimulation() {
    const dCanvas = document.getElementById('dynoCanvas');
    const dCtx = dCanvas.getContext('2d');
    dCtx.fillStyle = '#010307';
    dCtx.fillRect(0, 0, dCanvas.width, dCanvas.height);

    if (dynoActive) {
        dynoThrottle = Math.min(1, dynoThrottle + 0.05);
        dynoRpm = Math.min(engineData.maxRpm, dynoRpm + dynoThrottle * 350);
    } else {
        dynoThrottle = Math.max(0, dynoThrottle - 0.08);
        dynoRpm = Math.max(1500, dynoRpm - 400);
    }

    // Gambar kurva dyno secara live
    dCtx.strokeStyle = '#38bdf8';
    dCtx.lineWidth = 3;
    dCtx.beginPath();
    for (let x = 0; x < dCanvas.width; x++) {
        let r = x / dCanvas.width;
        let hpVal = engineData.hp * Math.sin(r * Math.PI * 0.88) * (1 - Math.abs(r - 0.72));
        let y = dCanvas.height - (hpVal / (engineData.hp * 1.25)) * dCanvas.height;
        if (x === 0) dCtx.moveTo(x, y); else dCtx.lineTo(x, y);
    }
    dCtx.stroke();

    document.getElementById('dyno-hp').innerText = (engineData.hp * dynoThrottle).toFixed(1) + ' HP';
    document.getElementById('dyno-tq').innerText = (engineData.tq * dynoThrottle).toFixed(1) + ' Nm';
    document.getElementById('dyno-peak-rpm').innerText = Math.round(dynoRpm).toLocaleString() + ' RPM';
}

// =========================================================================
// WEB AUDIO API (KARAKTER SUARA KNALPOT BERBEDA DI TIAP OPSI)
// =========================================================================
let audioCtx = null, osc1 = null, gainNode = null;
let audioEnabled = true;

function initAudio() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        osc1 = audioCtx.createOscillator();
        gainNode = audioCtx.createGain();
        let cfg = getActiveConfig();
        // Karakter osilator sesuai knalpot
        osc1.type = cfg.exhaust === 'kolong' ? 'square' : (cfg.exhaust === 'titanium' ? 'triangle' : 'sawtooth');
        gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
        osc1.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        osc1.start();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
}

function updateSound(rpm, throttle) {
    if (!audioEnabled || !audioCtx || !gainNode) return;
    let cfg = getActiveConfig();
    let baseFreq = bikeDatabase[cfg.key].is2S ? (70 + (rpm/15000)*450) : (40 + (rpm/16000)*300);
    if (cfg.exhaust === 'std') baseFreq *= 0.8;
    osc1.frequency.setTargetAtTime(baseFreq, audioCtx.currentTime, 0.04);
    gainNode.gain.setTargetAtTime(raceState === 'IDLE' ? 0 : 0.03 + throttle * 0.12, audioCtx.currentTime, 0.04);
}

// =========================================================================
// FISIKA BALAPAN 1 VS 1 & DRAG WAR LIAR 6 MOTOR SEKALIGUS
// =========================================================================
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

let raceState = 'IDLE';
let trackLen = 500;
let racers = [];

const liaranOpponents = [
    { name: 'Mio Karbu Bore-Up', topSpeed: 135, power: 22, color: '#38bdf8' },
    { name: 'Satria FU Jambret', topSpeed: 165, power: 36, color: '#22c55e' },
    { name: 'Ninja 150 RR King', topSpeed: 185, power: 42, color: '#eab308' },
    { name: 'GL Herex Jahat', topSpeed: 175, power: 39, color: '#a855f7' },
    { name: 'Monster FFA Open', topSpeed: 230, power: 65, color: '#ef4444' }
];

let player = {
    dist: 0, speed: 0, rpm: 1500, gear: 0,
    throttle: 0, brake: false, wheelie: false, burnout: false,
    tireTemp: 30, engineTemp: 75, et: 0, startTime: 0
};

const gearRatios = [0, 2.9, 2.0, 1.5, 1.25, 1.05, 0.90];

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

function shiftGear(dir) {
    let cfg = getActiveConfig();
    let bInfo = bikeDatabase[cfg.key];
    if (bInfo.isMatic) return; // Matic tanpa oper gigi

    if (dir > 0 && player.gear < 6) {
        player.gear++;
        let oldR = gearRatios[player.gear-1] || 1;
        let newR = gearRatios[player.gear];
        player.rpm = Math.max(1500, player.rpm * (newR / oldR));
    } else if (dir < 0 && player.gear > 0) {
        player.gear--;
    }
}

document.getElementById('btn-start-race').addEventListener('click', () => {
    initAudio();
    trackLen = parseInt(document.getElementById('sel-track-len').value);
    let mode = document.getElementById('sel-race-mode').value;
    raceState = 'COUNTDOWN';

    document.getElementById('btn-start-race').style.display = 'none';
    document.getElementById('btn-reset-race').style.display = 'inline-block';
    document.getElementById('start-tree').style.display = 'flex';
    document.querySelectorAll('.bulb').forEach(b => b.classList.remove('on'));

    player = { dist: 0, speed: 0, rpm: 1500, gear: bInfoIsMatic() ? 1 : 0, throttle: 0, brake: false, wheelie: false, burnout: false, tireTemp: 30, engineTemp: 75, et: 0, startTime: 0 };
    
    racers = [];
    let count = (mode === 'liaran') ? 5 : 1;
    for (let i = 0; i < count; i++) {
        let oppDef = liaranOpponents[i % liaranOpponents.length];
        racers.push({ name: oppDef.name, dist: 0, speed: 0, topSpeed: oppDef.topSpeed, power: oppDef.power, color: oppDef.color, finished: false });
    }

    document.getElementById('race-banner').innerText = 'PERHATIKAN LAMPU START...';

    setTimeout(() => document.getElementById('bulb-pre').classList.add('on'), 500);
    setTimeout(() => document.getElementById('bulb-1').classList.add('on'), 1400);
    setTimeout(() => document.getElementById('bulb-2').classList.add('on'), 2200);
    setTimeout(() => document.getElementById('bulb-3').classList.add('on'), 3000);
    setTimeout(() => {
        if (raceState !== 'COUNTDOWN') return;
        document.getElementById('bulb-go').classList.add('on');
        raceState = 'RACING';
        player.startTime = performance.now();
        document.getElementById('race-banner').innerText = '🔥 GO! GAS POL SAMPAI FINIS!';
    }, 3800);
});

function bInfoIsMatic() {
    let cfg = getActiveConfig();
    return bikeDatabase[cfg.key].isMatic;
}

document.getElementById('btn-reset-race').addEventListener('click', resetRace);

function resetRace() {
    raceState = 'IDLE';
    document.getElementById('start-tree').style.display = 'none';
    document.getElementById('btn-start-race').style.display = 'inline-block';
    document.getElementById('btn-reset-race').style.display = 'none';
    document.getElementById('race-banner').innerText = 'GARASI SIAP. SILAKAN MULAI KEMBALI.';
    updateSound(1500, 0);
}

function updatePhysics() {
    const dt = 0.016;
    let cfg = getActiveConfig();
    let bInfo = bikeDatabase[cfg.key];

    if (bInfo.isMatic && (raceState === 'RACING')) {
        player.gear = 1;
        player.rpm = 2000 + (player.speed * 65);
        if (player.rpm > engineData.maxRpm) player.rpm = engineData.maxRpm;
    }

    if (raceState === 'COUNTDOWN' || raceState === 'RACING') {
        if (player.burnout && player.throttle > 0 && player.speed < 12) {
            player.rpm = Math.min(engineData.maxRpm, player.rpm + 400);
            player.tireTemp = Math.min(85, player.tireTemp + 0.3);
        } else if (!bInfo.isMatic && player.gear === 0) {
            player.rpm += (player.throttle * 7500 - 400) * dt;
        } else if (!bInfo.isMatic) {
            let totalRatio = gearRatios[player.gear] * 3.0;
            let targetRpm = (player.speed * 35) * totalRatio;
            player.rpm += (targetRpm - player.rpm) * 0.15 + (player.throttle * 5000 * dt);
        }

        if (player.rpm > engineData.maxRpm) player.rpm = engineData.maxRpm - 200;
        if (player.rpm < 1400) player.rpm = 1400;

        updateSound(player.rpm, player.throttle);

        if (raceState === 'RACING') {
            if ((bInfo.isMatic || player.gear > 0) && player.throttle > 0) {
                let thrust = (engineData.hp * 22 * player.throttle) / 1.5;
                let drag = 0.42 * Math.pow(player.speed / 3.6, 2);
                let accel = (thrust - drag) / engineData.weight;
                player.speed += accel * dt * 3.6;
            } else {
                player.speed = Math.max(0, player.speed - 10 * dt);
            }

            if (player.brake) player.speed = Math.max(0, player.speed - 45 * dt);
            player.dist += (player.speed / 3.6) * dt;
            player.et = (performance.now() - player.startTime) / 1000;

            // Lawan Liaran (3-6 motor)
            racers.forEach(rc => {
                if (!rc.finished) {
                    if (rc.speed < rc.topSpeed) rc.speed += (rc.power * 0.38) * dt;
                    rc.dist += (rc.speed / 3.6) * dt;
                    if (rc.dist >= trackLen) rc.finished = true;
                }
            });

            if (player.dist >= trackLen) {
                raceState = 'FINISHED';
                updateSound(1500, 0);
                document.getElementById('btn-reset-race').innerText = '↺ KEMBALI';
                state.money += 5000000;
                saveGame();
                document.getElementById('race-banner').innerText = `🏆 FINIS! Waktu: ${player.et.toFixed(3)}s | Hadiah Liaran +Rp 5 Juta`;
            }
        }
    }

    document.getElementById('tel-rpm').innerText = Math.round(player.rpm).toLocaleString('id-ID');
    document.getElementById('tel-rpm-bar').style.width = Math.min(100, (player.rpm / engineData.maxRpm) * 100) + '%';
    document.getElementById('tel-speed').innerHTML = `${player.speed.toFixed(1)} <small>km/j</small>`;
    document.getElementById('tel-dist').innerText = `Jarak: ${player.dist.toFixed(1)} / ${trackLen}.0 m`;
    document.getElementById('tel-gear').innerText = bInfo.isMatic ? 'AT' : (player.gear === 0 ? 'N' : player.gear);
    document.getElementById('tel-temp').innerText = Math.round(player.engineTemp) + '°C';
    document.getElementById('tel-afr').innerText = `AFR: ${engineData.afr.toFixed(1)}`;
    document.getElementById('gas-state').innerText = Math.round(player.throttle * 100) + '%';
}

function renderCanvas() {
    ctx.fillStyle = '#010307';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Langit & Bintang
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 35; i++) {
        let sx = (i * 42 - player.dist * 0.15) % canvas.width;
        if (sx < 0) sx += canvas.width;
        ctx.fillRect(sx, (i * 15) % 110, 1.5, 1.5);
    }

    // Aspal Jalan HD
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 210, canvas.width, 180);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 206, canvas.width, 6);

    // Garis Tengah Jalan
    ctx.fillStyle = '#facc15';
    let dashOffset = (player.dist * 22) % 80;
    for (let dx = -dashOffset; dx < canvas.width; dx += 80) {
        ctx.fillRect(dx, 295, 40, 4);
    }

    // Garis Finis
    let finishX = 240 + (trackLen - player.dist) * 24;
    if (finishX > -50 && finishX < canvas.width + 50) {
        for (let row = 0; row < 15; row++) {
            ctx.fillStyle = row % 2 === 0 ? '#ffffff' : '#000000';
            ctx.fillRect(finishX, 210 + row * 12, 12, 12);
        }
    }

    // Render Semua Pembalap Liar (3-6 Motor)
    racers.forEach((rc, index) => {
        let rcScreenX = 240 + (rc.dist - player.dist) * 24;
        let laneY = 240 + (index * 22);
        if (rcScreenX > -100 && rcScreenX < canvas.width + 100) {
            ctx.fillStyle = rc.color;
            ctx.fillRect(rcScreenX - 14, laneY, 26, 34);
            ctx.fillStyle = '#ffffff';
            ctx.font = '9px sans-serif';
            ctx.fillText(rc.name, rcScreenX - 20, laneY - 4);
        }
    });

    // Player Bike di Jalur Utama
    let pX = 240, pY = 325;
    ctx.fillStyle = '#2563eb';
    ctx.fillRect(pX - 16, pY - 20, 32, 40);
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath(); ctx.arc(pX + 4, pY - 28, 8, 0, Math.PI * 2); ctx.fill();
}

function mainLoop() {
    updatePhysics();
    renderCanvas();
    runDynoSimulation();
    requestAnimationFrame(mainLoop);
}

loadGame();
mainLoop();
