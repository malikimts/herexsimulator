// =========================================================================
// DATABASE 15+ MOTOR & 15+ OPSI SPAREPART
// =========================================================================
const bikeDatabase = {
    beat:    { name: "Honda Beat Fi 110", stockBore: 50.0, maxSweetBore: 54.5, stockStroke: 55.1, baseWeight: 89, is2S: false, isMatic: true, price: 0, unlocked: true },
    satria:  { name: "Suzuki Satria FU 150", stockBore: 62.0, maxSweetBore: 68.0, stockStroke: 48.8, baseWeight: 105, is2S: false, isMatic: false, price: 0, unlocked: true },
    mio:     { name: "Yamaha Mio M3 125", stockBore: 52.4, maxSweetBore: 58.5, stockStroke: 57.9, baseWeight: 88, is2S: false, isMatic: true, price: 12000000, unlocked: false },
    scoopy:  { name: "Honda Scoopy Prestige", stockBore: 50.0, maxSweetBore: 56.0, stockStroke: 55.1, baseWeight: 92, is2S: false, isMatic: true, price: 14000000, unlocked: false },
    nmax:    { name: "Yamaha NMax 155 VVA", stockBore: 58.0, maxSweetBore: 63.0, stockStroke: 58.7, baseWeight: 127, is2S: false, isMatic: true, price: 28000000, unlocked: false },
    pcx:     { name: "Honda PCX 160", stockBore: 60.0, maxSweetBore: 65.0, stockStroke: 55.5, baseWeight: 130, is2S: false, isMatic: true, price: 31000000, unlocked: false },
    bebek130:{ name: "Bebek 130cc Tune Up", stockBore: 51.0, maxSweetBore: 57.0, stockStroke: 63.1, baseWeight: 92, is2S: false, isMatic: false, price: 9500000, unlocked: false },
    jupiter: { name: "Yamaha Jupiter Z 115", stockBore: 51.0, maxSweetBore: 55.2, stockStroke: 54.0, baseWeight: 94, is2S: false, isMatic: false, price: 8500000, unlocked: false },
    gsx:     { name: "Suzuki GSX-R150", stockBore: 62.0, maxSweetBore: 68.0, stockStroke: 48.8, baseWeight: 131, is2S: false, isMatic: false, price: 24000000, unlocked: false },
    r15:     { name: "Yamaha R15 V4 VVA", stockBore: 58.0, maxSweetBore: 64.0, stockStroke: 58.7, baseWeight: 142, is2S: false, isMatic: false, price: 34000000, unlocked: false },
    cbr:     { name: "Honda CBR250RR 2Cyl", stockBore: 62.0, maxSweetBore: 65.0, stockStroke: 41.4, baseWeight: 168, is2S: false, isMatic: false, price: 55000000, unlocked: false },
    herex:   { name: "GL Herex Tiger SOHC", stockBore: 63.5, maxSweetBore: 76.0, stockStroke: 62.2, baseWeight: 112, is2S: false, isMatic: false, price: 16000000, unlocked: false },
    rxking:  { name: "Yamaha RX-King 135", stockBore: 58.0, maxSweetBore: 65.0, stockStroke: 50.0, baseWeight: 101, is2S: true, isMatic: false, price: 18000000, unlocked: false },
    ninja2t: { name: "Kawasaki Ninja 150 RR", stockBore: 59.0, maxSweetBore: 66.0, stockStroke: 54.4, baseWeight: 134, is2S: true, isMatic: false, price: 32000000, unlocked: false },
    ffa:     { name: "Monster Open FFA 500cc", stockBore: 75.0, maxSweetBore: 92.0, stockStroke: 65.0, baseWeight: 95, is2S: false, isMatic: false, price: 75000000, unlocked: false }
};

const partOptions = {
    valves: Array.from({length: 15}, (_, i) => ({
        id: i, name: i === 0 ? "Standar Pabrik" : `Varian Klep Pro #${i} (${21+i}mm)`, flow: 1.0 + i*0.08, price: i*350000
    })),
    cams: Array.from({length: 15}, (_, i) => ({
        id: i, name: i === 0 ? "Standar Pabrik" : `Noken As Racing Custom #${i} (${230+i*10}°ഗത)`, lift: 5.0 + i*0.8, price: i*280000
    })),
    springs: Array.from({length: 15}, (_, i) => ({
        id: i, name: i === 0 ? "Per Klep Standar" : `Per Klep Swedia / Jepang #${i}`, maxRpm: 10000 + i*1200, price: i*220000
    })),
    carbs: Array.from({length: 15}, (_, i) => ({
        id: i, name: i === 0 ? "Standar Pabrik" : `Karbu / TB Racing #${i} (${24+i*2}mm)`, size: 22 + i*2, price: i*380000
    })),
    ecus: Array.from({length: 15}, (_, i) => ({
        id: i, name: i === 0 ? "Standar Remap Biasa" : `BRT Juken 5++ / Aracer Series #${i}`, maxRpm: 11000 + i*1400, price: i*500000
    })),
    exhausts: Array.from({length: 15}, (_, i) => ({
        id: i, name: i === 0 ? "Standar Pabrik" : `Knalpot Racing Freeflow / Kolong #${i}`, boost: 1.0 + i*0.05, price: i*300000
    })),
    tires: Array.from({length: 15}, (_, i) => ({
        id: i, name: i === 0 ? "Ban Harian Standar" : `Drag Slick Soft Compound #${i}`, grip: 0.85 + i*0.12, price: i*250000
    }))
};

let state = {
    money: 15000000,
    activeBike: 'beat',
    garage: {},
    bestETs: { "201": 0, "402": 0, "500": 0, "1200": 0 }
};

function getDefaultBikeState(bikeKey) {
    let b = bikeDatabase[bikeKey];
    return {
        key: bikeKey,
        body: 'trondol', bore: b.stockBore, stroke: b.stockStroke, gasket: 0.5,
        valveId: 0, camId: 0, springId: 0, carbId: 0, ecuId: 0, exhaustId: 0, tireId: 0,
        fuel: 'turbo', mj: 110, pj: 35,
        fuelCorr: 0, injScale: 1.0, targetAfr: 12.8,
        timingMap: [28, 30, 32, 30, 26],
        features: { launch: true, tc: true, pit: true, backfire: true, qs: true, dual: true, auto: true, shift: true, overheat: true, knock: true, idle: true, vva: true, tps: true, logger: true },
        unlocked: b.unlocked
    };
}

function loadGame() {
    const saved = localStorage.getItem('herex_juken_studio_v4');
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            if (parsed.money !== undefined) state.money = parsed.money;
            if (parsed.activeBike) state.activeBike = parsed.activeBike;
            if (parsed.garage) state.garage = parsed.garage;
            if (parsed.bestETs) state.bestETs = parsed.bestETs;
        } catch (e) {}
    }
    Object.keys(bikeDatabase).forEach(k => {
        if (!state.garage[k]) state.garage[k] = getDefaultBikeState(k);
    });
    populateDropdowns();
    buildEcuGrid();
    syncUIFromActiveBike();
}

function saveGame() {
    localStorage.setItem('herex_juken_studio_v4', JSON.stringify(state));
    updateHUD();
}

function getActiveConfig() {
    return state.garage[state.activeBike];
}

function populateDropdowns() {
    function fill(id, arr) {
        let el = document.getElementById(id);
        el.innerHTML = '';
        arr.forEach(p => {
            let opt = document.createElement('option');
            opt.value = p.id;
            opt.textContent = `${p.name} (Rp ${p.price.toLocaleString('id-ID')})`;
            el.appendChild(opt);
        });
    }
    fill('cfg-valve', partOptions.valves);
    fill('cfg-cam', partOptions.cams);
    fill('cfg-spring', partOptions.springs);
    fill('cfg-carb', partOptions.carbs);
    fill('cfg-ecu', partOptions.ecus);
    fill('cfg-exhaust', partOptions.exhausts);
    fill('cfg-tire', partOptions.tires);

    let bikeSel = document.getElementById('cfg-bike');
    bikeSel.innerHTML = '';
    Object.keys(bikeDatabase).forEach(k => {
        let b = bikeDatabase[k];
        let opt = document.createElement('option');
        opt.value = k;
        opt.textContent = `${b.name} ${b.unlocked ? '(Dimiliki)' : '(Beli: Rp ' + b.price.toLocaleString('id-ID') + ')'}`;
        bikeSel.appendChild(opt);
    });
}

function buildEcuGrid() {
    const grid = document.getElementById('ecu-map-grid');
    grid.innerHTML = '';
    let cfg = getActiveConfig();
    let rpmLabels = ['4000 RPM', '7000 RPM', '10000 RPM', '13000 RPM', '16000 RPM'];
    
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
    bSlider.max = 100;
    sSlider.min = 38;
    sSlider.max = 90;
}

function syncUIFromActiveBike() {
    let cfg = getActiveConfig();
    document.getElementById('cfg-bike').value = cfg.key;
    document.getElementById('cfg-body').value = cfg.body;
    document.getElementById('cfg-valve').value = cfg.valveId;
    document.getElementById('cfg-cam').value = cfg.camId;
    document.getElementById('cfg-spring').value = cfg.springId;
    document.getElementById('cfg-carb').value = cfg.carbId;
    document.getElementById('cfg-ecu').value = cfg.ecuId;
    document.getElementById('cfg-exhaust').value = cfg.exhaustId;
    document.getElementById('cfg-tire').value = cfg.tireId;
    document.getElementById('cfg-fuel').value = cfg.fuel;
    document.getElementById('cfg-mj').value = cfg.mj;
    document.getElementById('cfg-pj').value = cfg.pj;

    document.getElementById('cfg-fuel-corr').value = cfg.fuelCorr;
    document.getElementById('lbl-fuel-corr').innerText = cfg.fuelCorr + '%';
    document.getElementById('cfg-inj-scale').value = cfg.injScale;
    document.getElementById('lbl-inj-scale').innerText = cfg.injScale.toFixed(2) + 'ms';
    document.getElementById('cfg-target-afr').value = cfg.targetAfr;
    document.getElementById('lbl-target-afr').innerText = cfg.targetAfr.toFixed(1);

    if (cfg.features) {
        Object.keys(cfg.features).forEach(fk => {
            let chk = document.getElementById(`feat-${fk}`);
            if (chk) chk.checked = cfg.features[fk];
        });
    }

    updateSliderLimits();
    document.getElementById('cfg-bore').value = cfg.bore;
    document.getElementById('cfg-stroke').value = cfg.stroke;
    
    buildEcuGrid();
    recalculateEngine();
    renderShowroom();
}

// =========================================================================
// KALKULASI FISIKA & RISIKO JEBOL
// =========================================================================
let engineData = {
    cc: 108, cr: 10.5, weight: 89, hp: 14.0, tq: 11.0,
    maxRpm: 10500, afr: 12.8, knockRisk: 0, blowRisk: 0, is2S: false, isMatic: true
};

function recalculateEngine() {
    let cfg = getActiveConfig();
    let bInfo = bikeDatabase[cfg.key];

    cfg.body = document.getElementById('cfg-body').value;
    cfg.bore = parseFloat(document.getElementById('cfg-bore').value);
    cfg.stroke = parseFloat(document.getElementById('cfg-stroke').value);
    cfg.valveId = parseInt(document.getElementById('cfg-valve').value);
    cfg.camId = parseInt(document.getElementById('cfg-cam').value);
    cfg.springId = parseInt(document.getElementById('cfg-spring').value);
    cfg.carbId = parseInt(document.getElementById('cfg-carb').value);
    cfg.ecuId = parseInt(document.getElementById('cfg-ecu').value);
    cfg.exhaustId = parseInt(document.getElementById('cfg-exhaust').value);
    cfg.tireId = parseInt(document.getElementById('cfg-tire').value);
    cfg.fuel = document.getElementById('cfg-fuel').value;
    cfg.mj = parseInt(document.getElementById('cfg-mj').value);
    cfg.pj = parseInt(document.getElementById('cfg-pj').value);

    document.getElementById('lbl-bore').innerText = cfg.bore.toFixed(1) + ' mm';
    document.getElementById('lbl-stroke').innerText = cfg.stroke.toFixed(1) + ' mm';

    let cc = (Math.PI * Math.pow(cfg.bore / 2, 2) * cfg.stroke * 1) / 1000;
    let weight = bInfo.baseWeight;
    if (cfg.body === 'carbon') weight -= 8;
    if (cfg.body === 'trondol') weight -= 15;
    if (cfg.body === 'rebah') weight -= 24;

    let baseCR = bInfo.is2S ? 7.0 : 10.2;
    let cr = baseCR + (cfg.bore - bInfo.stockBore) * 0.09;
    cr = Math.max(6.5, Math.min(17.0, cr));

    let sweetSpot = bInfo.maxSweetBore || (bInfo.stockBore + 5);
    let overBoreDelta = Math.max(0, cfg.bore - sweetSpot);
    let blowRisk = Math.round(overBoreDelta * 25);

    let valveObj = partOptions.valves[cfg.valveId];
    let camObj = partOptions.cams[cfg.camId];
    let carbObj = partOptions.carbs[cfg.carbId];
    let ecuObj = partOptions.ecus[cfg.ecuId];
    let exhObj = partOptions.exhausts[cfg.exhaustId];
    let tireObj = partOptions.tires[cfg.tireId];

    let idealMJ = 90 + (cc * 0.16) + (carbObj.size * 0.35);
    let afr = (12.8 * (idealMJ / cfg.mj)) * (1 - cfg.fuelCorr / 100);
    if (cfg.fuel === 'methanol') afr *= 0.55;

    let maxSafeCR = { pertalite: 10.5, pertamax: 11.5, turbo: 12.8, bensol: 14.5, methanol: 16.5 }[cfg.fuel];
    let knockRisk = 0;
    if (cr > maxSafeCR) knockRisk += (cr - maxSafeCR) * 25;
    let avgTiming = cfg.timingMap.reduce((a,b)=>a+b,0) / cfg.timingMap.length;
    if (avgTiming > 34) knockRisk += (avgTiming - 34) * 6;
    if (Math.abs(afr - cfg.targetAfr) > 1.2) knockRisk += 18;
    knockRisk = Math.min(100, Math.max(0, Math.round(knockRisk)));
    blowRisk = Math.min(100, blowRisk + Math.round(knockRisk * 0.6));

    let hpMult = bInfo.is2S ? 0.22 : 0.13;
    let hp = cc * hpMult * valveObj.flow + (camObj.lift * 0.85) + (carbObj.size * 0.22);
    hp *= (1 + (cr - 10) * 0.022);

    const fuelBoost = { pertalite: 0.94, pertamax: 0.98, turbo: 1.05, bensol: 1.14, methanol: 1.28 };
    hp *= fuelBoost[cfg.fuel];
    hp *= exhObj.boost;
    if (cfg.features.tc) hp *= 1.03; // traction control optimiasi power
    if (knockRisk > 35) hp *= 0.72;

    let maxRpm = Math.min(ecuObj.maxRpm, partOptions.springs[cfg.springId].maxRpm);
    let tq = (hp * 7127) / (maxRpm * 0.82);

    engineData = {
        cc, cr, weight, hp, tq, maxRpm, afr, knockRisk,
        blowRisk, is2S: bInfo.is2S, isMatic: bInfo.isMatic, grip: tireObj.grip
    };

    document.getElementById('calc-cc').innerText = cc.toFixed(1) + ' cc';
    document.getElementById('calc-cr').innerText = cr.toFixed(1) + ' : 1';
    document.getElementById('calc-weight').innerText = weight + ' kg';
    
    let riskEl = document.getElementById('calc-risk');
    if (blowRisk > 50) { riskEl.innerText = "EKSTREM (Rawan Jebol)"; riskEl.style.color = "var(--red)"; }
    else if (blowRisk > 20) { riskEl.innerText = "Waspada Overheat"; riskEl.style.color = "var(--yellow)"; }
    else { riskEl.innerText = "Aman / Normal"; riskEl.style.color = "var(--green)"; }

    document.getElementById('ui-active-motor').innerText = bikeDatabase[cfg.key].name;
    updateHUD();
}

function updateHUD() {
    document.getElementById('ui-money').innerText = 'Rp ' + state.money.toLocaleString('id-ID');
}

// Juken Sidebar Navigation
document.querySelectorAll('.j-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.j-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.j-content').forEach(c => c.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(btn.dataset.jtab).classList.add('active');
    });
});

// Input listeners for Remap & Features
document.getElementById('cfg-fuel-corr').addEventListener('input', (e) => {
    let cfg = getActiveConfig();
    cfg.fuelCorr = parseInt(e.target.value);
    document.getElementById('lbl-fuel-corr').innerText = cfg.fuelCorr + '%';
    recalculateEngine();
});
document.getElementById('cfg-inj-scale').addEventListener('input', (e) => {
    let cfg = getActiveConfig();
    cfg.injScale = parseFloat(e.target.value);
    document.getElementById('lbl-inj-scale').innerText = cfg.injScale.toFixed(2) + 'ms';
    recalculateEngine();
});
document.getElementById('cfg-target-afr').addEventListener('input', (e) => {
    let cfg = getActiveConfig();
    cfg.targetAfr = parseFloat(e.target.value);
    document.getElementById('lbl-target-afr').innerText = cfg.targetAfr.toFixed(1);
    recalculateEngine();
});

// Feature Checkboxes
document.querySelectorAll('.features-grid input').forEach(chk => {
    chk.addEventListener('change', (e) => {
        let cfg = getActiveConfig();
        let featKey = e.target.id.replace('feat-', '');
        cfg.features[featKey] = e.target.checked;
        recalculateEngine();
    });
});

function renderShowroom() {
    const grid = document.getElementById('showroom-motor-list');
    grid.innerHTML = '';
    Object.keys(bikeDatabase).forEach(k => {
        let b = bikeDatabase[k];
        let card = document.createElement('div');
        card.className = `garage-card ${k === state.activeBike ? 'active' : ''}`;
        card.innerHTML = `
            <strong>${b.name}</strong>
            <p style="font-size:10px; color:var(--text-muted);">${b.isMatic ? 'Matic CVT' : (b.is2S ? '2-Tak' : '4-Tak')} | Bore Std: ${b.stockBore}mm</p>
            <div style="margin-top:4px;">
                ${b.unlocked ? 
                    `<button class="btn-primary" style="padding:4px; width:100%;" onclick="selectMotor('${k}')">${k === state.activeBike ? 'Sedang Dipakai' : 'Pilih Motor'}</button>` :
                    `<button class="btn-primary" style="padding:4px; width:100%; background:var(--yellow); color:#000;" onclick="buyMotor('${k}')">Beli: Rp ${b.price.toLocaleString('id-ID')}</button>`
                }
            </div>
        `;
        grid.appendChild(card);
    });
}

function selectMotor(k) {
    state.activeBike = k;
    syncUIFromActiveBike();
}

function buyMotor(k) {
    let b = bikeDatabase[k];
    if (state.money < b.price) {
        alert('Kas bengkel kurang untuk membeli motor ini!');
        return;
    }
    state.money -= b.price;
    b.unlocked = true;
    state.activeBike = k;
    saveGame();
    syncUIFromActiveBike();
    alert(`Berhasil membeli ${b.name}!`);
}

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
    alert('Setingan Juken ECU & part berhasil disimpan permanen ke gudang!');
});

document.querySelectorAll('.workshop-panel select, .workshop-panel input').forEach(el => {
    el.addEventListener('input', recalculateEngine);
    el.addEventListener('change', recalculateEngine);
});

// =========================================================================
// INTERACTIVE DYNO BENCH
// =========================================================================
let dynoActive = false, dynoThrottle = 0, dynoRpm = 1500;
document.getElementById('btn-dyno-gas').addEventListener('mousedown', () => dynoActive = true);
document.getElementById('btn-dyno-stop').addEventListener('click', () => { dynoActive = false; dynoThrottle = 0; });

function runDyno() {
    const dCanvas = document.getElementById('dynoCanvas');
    const dCtx = dCanvas.getContext('2d');
    dCtx.fillStyle = '#010205';
    dCtx.fillRect(0, 0, dCanvas.width, dCanvas.height);

    if (dynoActive) {
        dynoThrottle = Math.min(1, dynoThrottle + 0.04);
        dynoRpm = Math.min(engineData.maxRpm, dynoRpm + dynoThrottle * 300);
    } else {
        dynoThrottle = Math.max(0, dynoThrottle - 0.06);
        dynoRpm = Math.max(1500, dynoRpm - 350);
    }

    dCtx.strokeStyle = '#38bdf8';
    dCtx.lineWidth = 3;
    dCtx.beginPath();
    for (let x = 0; x < dCanvas.width; x++) {
        let r = x / dCanvas.width;
        let hpVal = engineData.hp * Math.sin(r * Math.PI * 0.88) * (1 - Math.abs(r - 0.7));
        let y = dCanvas.height - (hpVal / (engineData.hp * 1.3)) * dCanvas.height;
        if (x === 0) dCtx.moveTo(x, y); else dCtx.lineTo(x, y);
    }
    dCtx.stroke();

    document.getElementById('dyno-hp').innerText = (engineData.hp * dynoThrottle).toFixed(1) + ' HP';
    document.getElementById('dyno-tq').innerText = (engineData.tq * dynoThrottle).toFixed(1) + ' Nm';
    document.getElementById('dyno-peak-rpm').innerText = Math.round(dynoRpm).toLocaleString() + ' RPM';
    
    let afrStatEl = document.getElementById('dyno-afr-status');
    if (Math.abs(engineData.afr - getActiveConfig().targetAfr) < 0.6) {
        afrStatEl.innerText = `Ideal (${engineData.afr.toFixed(1)})`;
        afrStatEl.style.color = "var(--green)";
    } else {
        afrStatEl.innerText = `Mberbet/Kering (${engineData.afr.toFixed(1)})`;
        afrStatEl.style.color = "var(--red)";
    }
}

// =========================================================================
// FISIKA BALAPAN & RENDER KANVAS
// =========================================================================
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

let raceState = 'IDLE';
let trackLen = 500;
let racers = [];
let player = {
    dist: 0, speed: 0, rpm: 1500, gear: 1,
    throttle: 0, brake: false, wheelie: false, burnout: false,
    tireTemp: 30, engineTemp: 75, isBlown: false, et: 0, startTime: 0
};

window.addEventListener('keydown', (e) => {
    if (e.code === 'KeyW') { player.throttle = 1; document.getElementById('ctrl-gas').classList.add('active'); }
    if (e.code === 'KeyS') { player.brake = true; document.getElementById('ctrl-brake').classList.add('active'); }
    if (e.code === 'KeySpace') { player.wheelie = true; document.getElementById('ctrl-wheelie').classList.add('active'); e.preventDefault(); }
    if (e.code === 'KeyB') { player.burnout = true; document.getElementById('ctrl-burnout').classList.add('active'); }
});

window.addEventListener('keyup', (e) => {
    if (e.code === 'KeyW') { player.throttle = 0; document.getElementById('ctrl-gas').classList.remove('active'); }
    if (e.code === 'KeyS') { player.brake = false; document.getElementById('ctrl-brake').classList.remove('active'); }
    if (e.code === 'KeySpace') { player.wheelie = false; document.getElementById('ctrl-wheelie').classList.remove('active'); }
    if (e.code === 'KeyB') { player.burnout = false; document.getElementById('ctrl-burnout').classList.remove('active'); }
});

document.getElementById('btn-start-race').addEventListener('click', () => {
    trackLen = parseInt(document.getElementById('sel-track-len').value);
    raceState = 'COUNTDOWN';

    document.getElementById('btn-start-race').style.display = 'none';
    document.getElementById('btn-reset-race').style.display = 'inline-block';
    document.getElementById('start-tree').style.display = 'flex';
    document.querySelectorAll('.bulb').forEach(b => b.classList.remove('on'));

    player = { dist: 0, speed: 0, rpm: 1500, gear: 1, throttle: 0, brake: false, wheelie: false, burnout: false, tireTemp: 30, engineTemp: 75, isBlown: false, et: 0, startTime: 0 };
    
    racers = [];
    let count = document.getElementById('sel-race-mode').value === 'liaran' ? 5 : 1;
    for (let i = 0; i < count; i++) {
        racers.push({ name: `Lawan #${i+1}`, dist: 0, speed: 0, topSpeed: 140 + i * 18, power: 25 + i * 8, color: ['#38bdf8','#22c55e','#eab308','#a855f7','#ef4444'][i], finished: false });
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
        document.getElementById('race-banner').innerText = '🔥 GO! GAS POL!';
    }, 3800);
});

document.getElementById('btn-reset-race').addEventListener('click', () => {
    raceState = 'IDLE';
    document.getElementById('start-tree').style.display = 'none';
    document.getElementById('btn-start-race').style.display = 'inline-block';
    document.getElementById('btn-reset-race').style.display = 'none';
    document.getElementById('race-banner').innerText = 'GARASI SIAP.';
});

function updatePhysics() {
    const dt = 0.016;
    let cfg = getActiveConfig();
    let bInfo = bikeDatabase[cfg.key];

    if (raceState === 'RACING' && !player.isBlown) {
        player.engineTemp += (player.throttle * (player.rpm / engineData.maxRpm) * 0.1) * dt;
        if (player.engineTemp > 125 || (engineData.blowRisk > 45 && player.rpm >= engineData.maxRpm * 0.98 && Math.random() < 0.025)) {
            player.isBlown = true;
            document.getElementById('ui-health').innerText = "JEBOL (Piston Pecah)";
            document.getElementById('ui-health').style.color = "var(--red)";
            document.getElementById('race-banner').innerText = `💥 MESIN JEBOL! Setingan bore terlalu ekstrem atau overheat (${Math.round(player.engineTemp)}°C).`;
            return;
        }

        if (player.burnout && player.throttle > 0 && player.speed < 12) {
            player.rpm = Math.min(engineData.maxRpm, player.rpm + 400);
            player.tireTemp = Math.min(85, player.tireTemp + 0.3);
        } else {
            let targetRpm = 1800 + (player.speed * 60);
            player.rpm += (targetRpm - player.rpm) * 0.15 + (player.throttle * 5000 * dt);
        }

        if (player.rpm > engineData.maxRpm) player.rpm = engineData.maxRpm - 200;

        if (player.throttle > 0) {
            let launchBoost = (cfg.features.launch && player.dist < 15) ? 1.15 : 1.0;
            let thrust = (engineData.hp * 22 * player.throttle * engineData.grip * launchBoost) / 1.6;
            let drag = 0.4 * Math.pow(player.speed / 3.6, 2);
            let accel = (thrust - drag) / engineData.weight;
            player.speed += accel * dt * 3.6;
        } else {
            player.speed = Math.max(0, player.speed - 10 * dt);
        }

        if (player.brake) player.speed = Math.max(0, player.speed - 45 * dt);
        player.dist += (player.speed / 3.6) * dt;
        player.et = (performance.now() - player.startTime) / 1000;

        racers.forEach(rc => {
            if (!rc.finished) {
                if (rc.speed < rc.topSpeed) rc.speed += (rc.power * 0.38) * dt;
                rc.dist += (rc.speed / 3.6) * dt;
                if (rc.dist >= trackLen) rc.finished = true;
            }
        });

        if (player.dist >= trackLen) {
            raceState = 'FINISHED';
            state.money += 4000000;
            saveGame();
            document.getElementById('race-banner').innerText = `🏆 FINIS! Waktu: ${player.et.toFixed(3)}s | Hadiah +Rp 4 Juta`;
        }
    }

    document.getElementById('tel-rpm').innerText = Math.round(player.rpm).toLocaleString('id-ID');
    document.getElementById('tel-rpm-bar').style.width = Math.min(100, (player.rpm / engineData.maxRpm) * 100) + '%';
    document.getElementById('tel-speed').innerHTML = `${player.speed.toFixed(1)} <small>km/j</small>`;
    document.getElementById('tel-dist').innerText = `Jarak: ${player.dist.toFixed(1)} / ${trackLen}m`;
    document.getElementById('tel-gear').innerText = bInfo.isMatic ? 'AT' : 'M';
    document.getElementById('tel-temp').innerText = Math.round(player.engineTemp) + '°C';
    document.getElementById('tel-knock').innerText = `${engineData.knockRisk}%`;
    document.getElementById('gas-state').innerText = Math.round(player.throttle * 100) + '%';
}

function renderBikeSprite(x, y, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = '#0f172a';
    ctx.beginPath(); ctx.arc(-22, 12, 12, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(22, 12, 12, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(-22, 12, 6, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(22, 12, 6, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(-28, 4);
    ctx.lineTo(-12, -14);
    ctx.lineTo(24, -8);
    ctx.lineTo(30, 8);
    ctx.lineTo(-24, 10);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath(); ctx.arc(2, -18, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(-8, -14, 18, 8);
    ctx.restore();
}

function renderCanvas() {
    ctx.fillStyle = '#010205';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 30; i++) {
        let sx = (i * 45 - player.dist * 0.15) % canvas.width;
        if (sx < 0) sx += canvas.width;
        ctx.fillRect(sx, (i * 16) % 110, 1.5, 1.5);
    }

    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 210, canvas.width, 180);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 206, canvas.width, 6);

    ctx.fillStyle = '#facc15';
    let dashOffset = (player.dist * 22) % 80;
    for (let dx = -dashOffset; dx < canvas.width; dx += 80) {
        ctx.fillRect(dx, 295, 40, 4);
    }

    let finishX = 240 + (trackLen - player.dist) * 24;
    if (finishX > -50 && finishX < canvas.width + 50) {
        for (let row = 0; row < 15; row++) {
            ctx.fillStyle = row % 2 === 0 ? '#ffffff' : '#000000';
            ctx.fillRect(finishX, 210 + row * 12, 12, 12);
        }
    }

    racers.forEach((rc, index) => {
        let rcX = 240 + (rc.dist - player.dist) * 24;
        let laneY = 235 + (index * 24);
        if (rcX > -100 && rcX < canvas.width + 100) {
            renderBikeSprite(rcX, laneY, rc.color);
            ctx.fillStyle = '#ffffff'; ctx.font = '9px sans-serif';
            ctx.fillText(rc.name, rcX - 22, laneY - 18);
        }
    });

    renderBikeSprite(240, 325, '#2563eb');
}

function mainLoop() {
    updatePhysics();
    renderCanvas();
    runDyno();
    requestAnimationFrame(mainLoop);
}

loadGame();
mainLoop();
