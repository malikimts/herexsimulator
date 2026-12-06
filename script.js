// =========================================================================
// DATABASE 15+ MOTOR INDONESIA & BRAND SPAREPART
// =========================================================================
const bikeDatabase = {
    beat:    { name: "Honda Beat Fi 110", stockBore: 50.0, maxSweetBore: 54.5, stockStroke: 55.1, baseWeight: 89, type: 'matic', price: 0, unlocked: true },
    mio:     { name: "Yamaha Mio M3 125", stockBore: 52.4, maxSweetBore: 58.5, stockStroke: 57.9, baseWeight: 88, type: 'matic', price: 12000000, unlocked: false },
    scoopy:  { name: "Honda Scoopy Prestige", stockBore: 50.0, maxSweetBore: 56.0, stockStroke: 55.1, baseWeight: 92, type: 'matic', price: 14000000, unlocked: false },
    nmax:    { name: "Yamaha NMax 155 VVA", stockBore: 58.0, maxSweetBore: 63.0, stockStroke: 58.7, baseWeight: 127, type: 'matic', price: 28000000, unlocked: false },
    pcx:     { name: "Honda PCX 160", stockBore: 60.0, maxSweetBore: 65.0, stockStroke: 55.5, baseWeight: 130, type: 'matic', price: 31000000, unlocked: false },
    aerox:   { name: "Yamaha Aerox 155 Connected", stockBore: 58.0, maxSweetBore: 64.0, stockStroke: 58.7, baseWeight: 125, type: 'matic', price: 29000000, unlocked: false },
    
    satria:  { name: "Suzuki Satria FU 150 DOHC", stockBore: 62.0, maxSweetBore: 68.0, stockStroke: 48.8, baseWeight: 105, type: 'kopling', price: 0, unlocked: true },
    bebek130:{ name: "Bebek 130cc Tune Up (Jupiter)", stockBore: 51.0, maxSweetBore: 57.0, stockStroke: 63.1, baseWeight: 92, type: 'kopling', price: 9500000, unlocked: false },
    jupiter: { name: "Yamaha Jupiter Z 115", stockBore: 51.0, maxSweetBore: 55.2, stockStroke: 54.0, baseWeight: 94, type: 'kopling', price: 8500000, unlocked: false },
    gsx:     { name: "Suzuki GSX-R150", stockBore: 62.0, maxSweetBore: 68.0, stockStroke: 48.8, baseWeight: 131, type: 'kopling', price: 24000000, unlocked: false },
    r15:     { name: "Yamaha R15 V4 VVA", stockBore: 58.0, maxSweetBore: 64.0, stockStroke: 58.7, baseWeight: 142, type: 'kopling', price: 34000000, unlocked: false },
    herex:   { name: "GL Herex Tiger SOHC", stockBore: 63.5, maxSweetBore: 76.0, stockStroke: 62.2, baseWeight: 112, type: 'kopling', price: 16000000, unlocked: false },
    cbr:     { name: "Honda CBR250RR 2Cyl", stockBore: 62.0, maxSweetBore: 65.0, stockStroke: 41.4, baseWeight: 168, type: 'kopling', price: 55000000, unlocked: false },
    
    rxking:  { name: "Yamaha RX-King 135 (2T)", stockBore: 58.0, maxSweetBore: 65.0, stockStroke: 50.0, baseWeight: 101, type: '2tak', price: 18000000, unlocked: false },
    ninja2t: { name: "Kawasaki Ninja 150 RR (2T)", stockBore: 59.0, maxSweetBore: 66.0, stockStroke: 54.4, baseWeight: 134, type: '2tak', price: 32000000, unlocked: false },
    fizr:    { name: "Yamaha F1ZR Caltex (2T)", stockBore: 52.0, maxSweetBore: 57.5, stockStroke: 45.6, baseWeight: 95, type: '2tak', price: 13000000, unlocked: false },
    ffa:     { name: "Monster Open FFA 500cc", stockBore: 75.0, maxSweetBore: 92.0, stockStroke: 65.0, baseWeight: 95, type: 'kopling', price: 75000000, unlocked: false }
};

const partOptions = {
    valves: Array.from({length: 15}, (_, i) => ({
        id: i, name: i === 0 ? "Standar Pabrik" : `BRT / Uma Racing Valve Pro #${i} (${21+i}mm)`, flow: 1.0 + i*0.07, price: i*350000
    })),
    cams: Array.from({length: 15}, (_, i) => ({
        id: i, name: i === 0 ? "Standar Pabrik" : `Kawahara / TDR Custom Camshaft #${i} (${230+i*10} deg)`, lift: 5.0 + i*0.75, price: i*280000
    })),
    springs: Array.from({length: 15}, (_, i) => ({
        id: i, name: i === 0 ? "Per Klep Standar" : `Swedia / BRT Heavy Duty Spring #${i}`, maxRpm: 10000 + i*1200, price: i*220000
    })),
    carbs: Array.from({length: 15}, (_, i) => ({
        id: i, name: i === 0 ? "Standar Pabrik" : `Keihin / Uma Racing PWK / TB #${i} (${24+i*2}mm)`, size: 22 + i*2, price: i*380000
    })),
    ecus: Array.from({length: 15}, (_, i) => ({
        id: i, name: i === 0 ? "Standar Remap Biasa" : `BRT Juken 5++ / Aracer Super #${i}`, maxRpm: 11000 + i*1400, price: i*500000
    })),
    exhausts: Array.from({length: 15}, (_, i) => ({
        id: i, name: i === 0 ? "Standar Pabrik" : `CLD / R9 / Yoshimura Racing Exhaust #${i}`, boost: 1.0 + i*0.045, price: i*300000
    })),
    tires: Array.from({length: 15}, (_, i) => ({
        id: i, name: i === 0 ? "Ban Harian Standar" : `Vee Rubber / IRC Fasti Soft Slick #${i}`, grip: 0.85 + i*0.11, price: i*250000
    })),
    rollers: Array.from({length: 10}, (_, i) => ({
        id: i, name: i === 0 ? "Roller Standar (14g)" : `TDR / KTC Racing Roller Piringan (${9 + i}g)`, weight: 14 - i*0.5, price: i*150000
    })),
    cvasprings: Array.from({length: 10}, (_, i) => ({
        id: i, name: i === 0 ? "Per CVT Standar (1000 RPM)" : `Mato / TDR Per CVT Racing (${1000 + i*250} RPM)`, stiffness: 1000 + i*250, price: i*180000
    })),
    membrans: Array.from({length: 10}, (_, i) => ({
        id: i, name: i === 0 ? "Membran Standar Lidah Besi" : `V-Force 4 Carbon Reed Valve #${i}`, flow: 1.0 + i*0.1, price: i*450000
    }))
};

let state = {
    money: 20000000,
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
        rollerId: 0, cvaId: 0, membranId: 0,
        fuel: 'turbo', mj: 110, pj: 35,
        fuelCorr: 0, injScale: 1.0, targetAfr: 12.8,
        timingMap: [28, 30, 32, 30, 26],
        features: { launch: true, tc: true, pit: true, backfire: true, qs: true, dual: true, auto: true, shift: true, overheat: true, knock: true, idle: true, vva: true, tps: true, logger: true },
        unlocked: b.unlocked,
        blown: false
    };
}

function loadGame() {
    const saved = localStorage.getItem('herex_juken_studio_v5');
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
    localStorage.setItem('herex_juken_studio_v5', JSON.stringify(state));
    updateHUD();
}

function getActiveConfig() {
    return state.garage[state.activeBike];
}

function populateDropdowns() {
    function fill(id, arr) {
        let el = document.getElementById(id);
        if(!el) return;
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
    fill('cfg-roller', partOptions.rollers);
    fill('cfg-cvaspring', partOptions.cvasprings);
    fill('cfg-membran', partOptions.membrans);

    let bikeSel = document.getElementById('cfg-bike');
    if(bikeSel) {
        bikeSel.innerHTML = '';
        Object.keys(bikeDatabase).forEach(k => {
            let b = bikeDatabase[k];
            let opt = document.createElement('option');
            opt.value = k;
            opt.textContent = `${b.name} ${b.unlocked ? '(Dimiliki)' : '(Beli: Rp ' + b.price.toLocaleString('id-ID') + ')'}`;
            bikeSel.appendChild(opt);
        });
    }
}

function buildEcuGrid() {
    const grid = document.getElementById('ecu-map-grid');
    if(!grid) return;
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
    if(!bSlider || !sSlider) return;

    bSlider.min = bInfo.stockBore - 2;
    bSlider.max = 100;
    sSlider.min = 38;
    sSlider.max = 90;
}

function syncUIFromActiveBike() {
    let cfg = getActiveConfig();
    let bInfo = bikeDatabase[cfg.key];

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

    let maticBox = document.getElementById('box-matic-cvs');
    let takBox = document.getElementById('box-2tak-parts');
    if(maticBox) maticBox.style.display = (bInfo.type === 'matic') ? 'block' : 'none';
    if(takBox) takBox.style.display = (bInfo.type === '2tak') ? 'block' : 'none';

    if(bInfo.type === 'matic') {
        document.getElementById('cfg-roller').value = cfg.rollerId;
        document.getElementById('cfg-cvaspring').value = cfg.cvaId;
    }
    if(bInfo.type === '2tak') {
        document.getElementById('cfg-membran').value = cfg.membranId;
    }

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
    updateAIAssistant();
}

let engineData = {
    cc: 108, cr: 10.5, weight: 89, hp: 14.0, tq: 11.0,
    maxRpm: 10500, afr: 12.8, knockRisk: 0, blowRisk: 0, type: 'matic'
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

    if(bInfo.type === 'matic') {
        cfg.rollerId = parseInt(document.getElementById('cfg-roller').value);
        cfg.cvaId = parseInt(document.getElementById('cfg-cvaspring').value);
    }
    if(bInfo.type === '2tak') {
        cfg.membranId = parseInt(document.getElementById('cfg-membran').value);
    }

    document.getElementById('lbl-bore').innerText = cfg.bore.toFixed(1) + ' mm';
    document.getElementById('lbl-stroke').innerText = cfg.stroke.toFixed(1) + ' mm';

    let cc = (Math.PI * Math.pow(cfg.bore / 2, 2) * cfg.stroke * 1) / 1000;
    let weight = bInfo.baseWeight;
    if (cfg.body === 'carbon') weight -= 8;
    if (cfg.body === 'trondol') weight -= 15;
    if (cfg.body === 'rebah') weight -= 24;

    let baseCR = bInfo.type === '2tak' ? 7.2 : 10.2;
    let cr = baseCR + (cfg.bore - bInfo.stockBore) * 0.08;
    cr = Math.max(6.5, Math.min(17.5, cr));

    let sweetSpot = bInfo.maxSweetBore || (bInfo.stockBore + 5);
    let overBoreDelta = Math.max(0, cfg.bore - sweetSpot);
    let blowRisk = Math.round(overBoreDelta * 28);

    let valveObj = partOptions.valves[cfg.valveId];
    let camObj = partOptions.cams[cfg.camId];
    let carbObj = partOptions.carbs[cfg.carbId];
    let ecuObj = partOptions.ecus[cfg.ecuId];
    let exhObj = partOptions.exhausts[cfg.exhaustId];
    let tireObj = partOptions.tires[cfg.tireId];

    let idealMJ = 90 + (cc * 0.16) + (carbObj.size * 0.35);
    let afr = (12.8 * (idealMJ / cfg.mj)) * (1 - cfg.fuelCorr / 100);
    if (cfg.fuel === 'methanol') afr *= 0.55;

    let maxSafeCR = { pertalite: 10.5, pertamax: 11.5, turbo: 12.8, bensol: 14.5, methanol: 17.0 }[cfg.fuel];
    let knockRisk = 0;
    if (cr > maxSafeCR) knockRisk += (cr - maxSafeCR) * 28;
    let avgTiming = cfg.timingMap.reduce((a,b)=>a+b,0) / cfg.timingMap.length;
    if (avgTiming > 34) knockRisk += (avgTiming - 34) * 7;
    if (Math.abs(afr - cfg.targetAfr) > 1.2) knockRisk += 20;
    knockRisk = Math.min(100, Math.max(0, Math.round(knockRisk)));
    blowRisk = Math.min(100, blowRisk + Math.round(knockRisk * 0.65));

    let hpMult = bInfo.type === '2tak' ? 0.28 : (bInfo.type === 'matic' ? 0.12 : 0.15);
    let hp = cc * hpMult * (bInfo.type === '2tak' ? (1 + cfg.membranId*0.08) : valveObj.flow) + (camObj.lift * 0.8) + (carbObj.size * 0.2);
    hp *= (1 + (cr - 10) * 0.02);

    const fuelBoost = { pertalite: 0.93, pertamax: 0.98, turbo: 1.05, bensol: 1.15, methanol: 1.30 };
    hp *= fuelBoost[cfg.fuel];
    hp *= exhObj.boost;
    if (cfg.features.tc) hp *= 1.03;
    if (knockRisk > 30) hp *= 0.70;

    let maxRpm = Math.min(ecuObj.maxRpm, partOptions.springs[cfg.springId].maxRpm);
    let tq = (hp * 7127) / (maxRpm * 0.82);

    engineData = {
        cc, cr, weight, hp, tq, maxRpm, afr, knockRisk,
        blowRisk, type: bInfo.type, grip: tireObj.grip
    };

    document.getElementById('calc-cc').innerText = cc.toFixed(1) + ' cc';
    document.getElementById('calc-cr').innerText = cr.toFixed(1) + ' : 1';
    document.getElementById('calc-weight').innerText = weight + ' kg';
    
    let riskEl = document.getElementById('calc-risk');
    if (cfg.blown) {
        riskEl.innerText = "MESIN JEBOL (Butuh Ganti Mesin)"; riskEl.style.color = "var(--red)";
    } else if (blowRisk > 45) {
        riskEl.innerText = "EKSTREM (Rawan Piston Pecah)"; riskEl.style.color = "var(--red)";
    } else if (blowRisk > 18) {
        riskEl.innerText = "Waspada Overheat"; riskEl.style.color = "var(--yellow)";
    } else {
        riskEl.innerText = "Aman Sentosa"; riskEl.style.color = "var(--green)";
    }

    document.getElementById('ui-active-motor').innerText = bInfo.name;
    updateHUD();
    updateAIAssistant();
}

function updateAIAssistant() {
    const aiList = document.getElementById('audit-list');
    if(!aiList) return;
    aiList.innerHTML = '';
    let cfg = getActiveConfig();
    let bInfo = bikeDatabase[cfg.key];
    let msgs = [];

    if(cfg.blown) {
        msgs.push({cls: 'err', text: `🤖 AI Mekanik: Wah parah bos! Mesin jebol total (stang seher putus). Segera lakukan 'REBUILD / GANTI MESIN BARU' di garasi!`});
    } else {
        if(engineData.blowRisk > 40) {
            msgs.push({cls: 'err', text: `🤖 AI Mekanik: Peringatan keras! Ukuran bore ${cfg.bore}mm melebihi batas sweet spot ${bInfo.maxSweetBore}mm. Risiko piston pecah di lintasan sangat tinggi!`});
        }
        if(engineData.afr < 11.5) {
            msgs.push({cls: 'warn', text: `🤖 AI Mekanik: Spuyer terlalu basah (AFR ${engineData.afr.toFixed(1)}). Mesin mberbet dan tenaga ngempos di putaran atas.`});
        } else if(engineData.afr > 14.0) {
            msgs.push({cls: 'warn', text: `🤖 AI Mekanik: Spuyer terlalu kering (AFR ${engineData.afr.toFixed(1)}). Suhu melonjak drastis, rawan piston bolong!`});
        }
        if(engineData.knockRisk > 25) {
            msgs.push({cls: 'warn', text: `🤖 AI Mekanik: Terdeteksi ngelitik (Detonasi). Turunkan derajat pengapian di menu Juken atau naikkan oktan bahan bakar.`});
        }
        if(msgs.length === 0) {
            msgs.push({cls: 'ok', text: `🤖 AI Mekanik: Setingan mantap bos! AFR ideal (${engineData.afr.toFixed(1)}), kompresi padat (${engineData.cr.toFixed(1)}:1), siap turun liaran malam ini!`});
        }
    }

    msgs.forEach(m => {
        let li = document.createElement('li');
        li.className = m.cls;
        li.innerText = m.text;
        aiList.appendChild(li);
    });
}

function updateHUD() {
    document.getElementById('ui-money').innerText = 'Rp ' + state.money.toLocaleString('id-ID');
    let cfg = getActiveConfig();
    let healthEl = document.getElementById('ui-health');
    if(cfg.blown) {
        healthEl.innerText = "0% (JEBOL / PECAH)";
        healthEl.style.color = "var(--red)";
    } else {
        let health = Math.max(100 - engineData.blowRisk, 10);
        healthEl.innerText = `${health}% (Prima)`;
        healthEl.style.color = health < 50 ? "var(--yellow)" : "var(--green)";
    }
}

document.querySelectorAll('.j-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.j-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.j-content').forEach(c => c.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(btn.dataset.jtab).classList.add('active');
    });
});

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
    if(!grid) return;
    grid.innerHTML = '';
    Object.keys(bikeDatabase).forEach(k => {
        let b = bikeDatabase[k];
        let cfg = state.garage[k];
        let card = document.createElement('div');
        card.className = `garage-card ${k === state.activeBike ? 'active' : ''}`;
        card.innerHTML = `
            <strong>${b.name}</strong>
            <p style="font-size:10px; color:var(--text-muted);">${b.type.toUpperCase()} | Bore Std: ${b.stockBore}mm | Status: ${cfg.blown ? '<span style="color:var(--red)">JEBOL</span>' : 'Sehat'}</p>
            <div style="margin-top:4px; display:flex; gap:4px;">
                ${b.unlocked ? 
                    `<button class="btn-primary" style="padding:4px; flex:1;" onclick="selectMotor('${k}')">${k === state.activeBike ? 'Dipakai' : 'Pilih'}</button>` :
                    `<button class="btn-primary" style="padding:4px; flex:1; background:var(--yellow); color:#000;" onclick="buyMotor('${k}')">Beli: Rp ${b.price.toLocaleString('id-ID')}</button>`
                }
                ${cfg.blown ? `<button class="btn-danger" style="padding:4px; flex:1;" onclick="rebuildEngine('${k}')">Rebuild (Rp 5 Juta)</button>` : ''}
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

function rebuildEngine(k) {
    let cost = 5000000;
    if(state.money < cost) {
        alert('Kas bengkel kurang untuk biaya rebuild mesin (Rp 5 Juta)!');
        return;
    }
    state.money -= cost;
    state.garage[k].blown = false;
    saveGame();
    syncUIFromActiveBike();
    alert('Mesin berhasil direbuild total! Blok dan piston baru terpasang.');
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
let dynoElGas = document.getElementById('btn-dyno-gas');
let dynoElStop = document.getElementById('btn-dyno-stop');
if(dynoElGas) dynoElGas.addEventListener('mousedown', () => dynoActive = true);
if(dynoElStop) dynoElStop.addEventListener('click', () => { dynoActive = false; dynoThrottle = 0; });

function runDyno() {
    const dCanvas = document.getElementById('dynoCanvas');
    if(!dCanvas) return;
    const dCtx = dCanvas.getContext('2d');
    dCtx.fillStyle = '#010205';
    dCtx.fillRect(0, 0, dCanvas.width, dCanvas.height);

    let cfg = getActiveConfig();
    if(dynoActive && !cfg.blown) {
        dynoThrottle = Math.min(1, dynoThrottle + 0.04);
        dynoRpm = Math.min(engineData.maxRpm, dynoRpm + dynoThrottle * 300);
        if(dynoRpm > engineData.maxRpm * 0.95 && engineData.blowRisk > 50 && Math.random() < 0.03) {
            cfg.blown = true;
            dynoActive = false;
            alert('💥 MESIN JEBOL SAAT DYNO! Piston pecah dan stang seher keluar blok. Segera lakukan Rebuild.');
            syncUIFromActiveBike();
        }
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
    if(afrStatEl) {
        if (Math.abs(engineData.afr - getActiveConfig().targetAfr) < 0.6) {
            afrStatEl.innerText = `Ideal (${engineData.afr.toFixed(1)})`;
            afrStatEl.style.color = "var(--green)";
        } else {
            afrStatEl.innerText = `Mberbet/Kering (${engineData.afr.toFixed(1)})`;
            afrStatEl.style.color = "var(--red)";
        }
    }
}

// =========================================================================
// FISIKA BALAPAN & RENDER KANVAS 2.5D SINEMATIK
// =========================================================================
const canvas = document.getElementById('gameCanvas');
const ctx = canvas ? canvas.getContext('2d') : null;

let raceState = 'IDLE';
let trackLen = 500;
let racers = [];
let player = {
    dist: 0, speed: 0, rpm: 1500, gear: 1,
    throttle: 0, brake: false, wheelie: false, burnout: false,
    tireTemp: 30, engineTemp: 75, et: 0, startTime: 0
};

window.addEventListener('keydown', (e) => {
    if (e.code === 'KeyW') { player.throttle = 1; let el = document.getElementById('ctrl-gas'); if(el) el.classList.add('active'); }
    if (e.code === 'KeyS') { player.brake = true; let el = document.getElementById('ctrl-brake'); if(el) el.classList.add('active'); }
    if (e.code === 'KeySpace') { player.wheelie = true; let el = document.getElementById('ctrl-wheelie'); if(el) el.classList.add('active'); e.preventDefault(); }
    if (e.code === 'KeyB') { player.burnout = true; let el = document.getElementById('ctrl-burnout'); if(el) el.classList.add('active'); }
});

window.addEventListener('keyup', (e) => {
    if (e.code === 'KeyW') { player.throttle = 0; let el = document.getElementById('ctrl-gas'); if(el) el.classList.remove('active'); }
    if (e.code === 'KeyS') { player.brake = false; let el = document.getElementById('ctrl-brake'); if(el) el.classList.remove('active'); }
    if (e.code === 'KeySpace') { player.wheelie = false; let el = document.getElementById('ctrl-wheelie'); if(el) el.classList.remove('active'); }
    if (e.code === 'KeyB') { player.burnout = false; let el = document.getElementById('ctrl-burnout'); if(el) el.classList.remove('active'); }
});

let startBtn = document.getElementById('btn-start-race');
if(startBtn) {
    startBtn.addEventListener('click', () => {
        let cfg = getActiveConfig();
        if(cfg.blown) {
            alert('Tidak bisa balapan! Mesin motor kamu jebol. Lakukan Rebuild / Ganti Mesin di menu Garasi.');
            return;
        }
        trackLen = parseInt(document.getElementById('sel-track-len').value);
        raceState = 'COUNTDOWN';

        document.getElementById('btn-start-race').style.display = 'none';
        document.getElementById('btn-reset-race').style.display = 'inline-block';
        document.getElementById('start-tree').style.display = 'flex';
        document.querySelectorAll('.bulb').forEach(b => b.classList.remove('on'));

        player = { dist: 0, speed: 0, rpm: 1500, gear: 1, throttle: 0, brake: false, wheelie: false, burnout: false, tireTemp: 30, engineTemp: 75, et: 0, startTime: 0 };
        
        racers = [];
        let mode = document.getElementById('sel-race-mode').value;
        let count = (mode === 'liaran') ? 5 : 1;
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
}

let resetBtn = document.getElementById('btn-reset-race');
if(resetBtn) {
    resetBtn.addEventListener('click', () => {
        raceState = 'IDLE';
        document.getElementById('start-tree').style.display = 'none';
        document.getElementById('btn-start-race').style.display = 'inline-block';
        document.getElementById('btn-reset-race').style.display = 'none';
        document.getElementById('race-banner').innerText = 'GARASI SIAP.';
    });
}

function updatePhysics() {
    const dt = 0.016;
    let cfg = getActiveConfig();
    let bInfo = bikeDatabase[cfg.key];

    if (raceState === 'RACING' && !cfg.blown) {
        player.engineTemp += (player.throttle * (player.rpm / engineData.maxRpm) * 0.12) * dt;
        if (player.engineTemp > 120 || (engineData.blowRisk > 42 && player.rpm >= engineData.maxRpm * 0.98 && Math.random() < 0.03)) {
            cfg.blown = true;
            document.getElementById('ui-health').innerText = "JEBOL (Stang Seher Putus)";
            document.getElementById('ui-health').style.color = "var(--red)";
            document.getElementById('race-banner').innerText = `💥 MESIN JEBOL DI LINTASAN! Suhu ${Math.round(player.engineTemp)}°C / Detonasi ekstrem. Motor harus direbuild di garasi!`;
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
            state.money += 5000000;
            saveGame();
            document.getElementById('race-banner').innerText = `🏆 FINIS! Waktu: ${player.et.toFixed(3)}s | Hadiah Liaran +Rp 5 Juta`;
        }
    }

    let rpmEl = document.getElementById('tel-rpm');
    if(rpmEl) rpmEl.innerText = Math.round(player.rpm).toLocaleString('id-ID');
    let rpmBar = document.getElementById('tel-rpm-bar');
    if(rpmBar) rpmBar.style.width = Math.min(100, (player.rpm / engineData.maxRpm) * 100) + '%';
    let speedEl = document.getElementById('tel-speed');
    if(speedEl) speedEl.innerHTML = `${player.speed.toFixed(1)} <small>km/j</small>`;
    let distEl = document.getElementById('tel-dist');
    if(distEl) distEl.innerText = `Jarak: ${player.dist.toFixed(1)} / ${trackLen}m`;
    let gearEl = document.getElementById('tel-gear');
    if(gearEl) gearEl.innerText = bInfo.type === 'matic' ? 'AT' : 'M';
    let tempEl = document.getElementById('tel-temp');
    if(tempEl) tempEl.innerText = Math.round(player.engineTemp) + '°C';
    let knockEl = document.getElementById('tel-knock');
    if(knockEl) knockEl.innerText = `${engineData.knockRisk}%`;
    let gasEl = document.getElementById('gas-state');
    if(gasEl) gasEl.innerText = Math.round(player.throttle * 100) + '%';
}

function renderBikeSprite(x, y, color) {
    if(!ctx) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = '#0f172a';
    ctx.beginPath(); ctx.arc(-24, 12, 12, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(24, 12, 12, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(-24, 12, 6, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(24, 12, 6, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(-32, 4);
    ctx.lineTo(-14, -16);
    ctx.lineTo(26, -8);
    ctx.lineTo(34, 8);
    ctx.lineTo(-28, 10);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath(); ctx.arc(2, -20, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(-8, -15, 20, 8);
    ctx.restore();
}

function renderCanvas() {
    if(!ctx || !canvas) return;
    ctx.fillStyle = '#010205';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 35; i++) {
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
