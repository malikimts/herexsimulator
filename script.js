// =========================================================================
// DATABASE 15+ MOTOR (AWAL 2 UNLOCKED: BEAT FI & SATRIA FU) + SPAREPART 15+ OPSI
// =========================================================================
const bikeDatabase = {
    beat:    { name: "Honda Beat Fi 110", stockBore: 50.0, maxSweetBore: 54.5, stockStroke: 55.1, baseWeight: 89, is2S: false, isMatic: true, price: 0, unlocked: true },
    satria:  { name: "Suzuki Satria FU 150", stockBore: 62.0, maxSweetBore: 68.0, stockStroke: 48.8, baseWeight: 105, is2S: false, isMatic: false, price: 0, unlocked: true },
    mio:     { name: "Yamaha Mio M3 125", stockBore: 52.4, maxSweetBore: 58.5, stockStroke: 57.9, baseWeight: 88, is2S: false, isMatic: true, price: 12000000, unlocked: false },
    scoopy:  { name: "Honda Scoopy Prestige", stockBore: 50.0, maxBore: 56.0, stockStroke: 55.1, baseWeight: 92, is2S: false, isMatic: true, price: 14000000, unlocked: false },
    nmax:    { name: "Yamaha NMax 155 VVA", stockBore: 58.0, maxBore: 63.0, stockStroke: 58.7, baseWeight: 127, is2S: false, isMatic: true, price: 28000000, unlocked: false },
    pcx:     { name: "Honda PCX 160", stockBore: 60.0, maxBore: 65.0, stockStroke: 55.5, baseWeight: 130, is2S: false, isMatic: true, price: 31000000, unlocked: false },
    bebek130:{ name: "Bebek 130cc Tune Up", stockBore: 51.0, maxBore: 57.0, stockStroke: 63.1, baseWeight: 92, is2S: false, isMatic: false, price: 9500000, unlocked: false },
    jupiter: { name: "Yamaha Jupiter Z 115", stockBore: 51.0, maxBore: 55.2, stockStroke: 54.0, baseWeight: 94, is2S: false, isMatic: false, price: 8500000, unlocked: false },
    gsx:     { name: "Suzuki GSX-R150", stockBore: 62.0, maxBore: 68.0, stockStroke: 48.8, baseWeight: 131, is2S: false, isMatic: false, price: 24000000, unlocked: false },
    r15:     { name: "Yamaha R15 V4 VVA", stockBore: 58.0, maxBore: 64.0, stockStroke: 58.7, baseWeight: 142, is2S: false, isMatic: false, price: 34000000, unlocked: false },
    cbr:     { name: "Honda CBR250RR 2Cyl", stockBore: 62.0, maxBore: 65.0, stockStroke: 41.4, baseWeight: 168, is2S: false, isMatic: false, price: 55000000, unlocked: false },
    herex:   { name: "GL Herex Tiger SOHC", stockBore: 63.5, maxBore: 76.0, stockStroke: 62.2, baseWeight: 112, is2S: false, isMatic: false, price: 16000000, unlocked: false },
    rxking:  { name: "Yamaha RX-King 135", stockBore: 58.0, maxBore: 65.0, stockStroke: 50.0, baseWeight: 101, is2S: true, isMatic: false, price: 18000000, unlocked: false },
    ninja2t: { name: "Kawasaki Ninja 150 RR", stockBore: 59.0, maxBore: 66.0, stockStroke: 54.4, baseWeight: 134, is2S: true, isMatic: false, price: 32000000, unlocked: false },
    ffa:     { name: "Monster Open FFA 500cc", stockBore: 75.0, maxBore: 92.0, stockStroke: 65.0, baseWeight: 95, is2S: false, isMatic: false, price: 75000000, unlocked: false }
};

// 15+ Opsi Suku Cadang per Kategori
const partOptions = {
    valves: [
        { id: 0, name: "Standar Pabrik", flow: 1.0, price: 0 },
        { id: 1, name: "Semi Porting In/Ex 22/19mm", flow: 1.08, price: 350000 },
        { id: 2, name: "Big Valve Carbon Steel In/Ex 24/21mm", flow: 1.15, price: 650000 },
        { id: 3, name: "Race Valve In/Ex 27/23mm BRT", flow: 1.24, price: 1100000 },
        { id: 4, name: "Titanium Pro Valve 28/24mm", flow: 1.32, price: 1800000 },
        { id: 5, name: "Super Big Valve Albronze 30/26mm", flow: 1.40, price: 2500000 },
        { id: 6, name: "Extreme Drag Competition 32/28mm", flow: 1.50, price: 3400000 },
        { id: 7, name: "Open FFA Custom In/Ex 35/30mm", flow: 1.62, price: 4800000 },
        { id: 8, name: "Beryllium Copper Master Series 36/32mm", flow: 1.75, price: 6500000 },
        { id: 9, name: "Super Flow CNC 4-Valve Conversion", flow: 1.90, price: 9000000 },
        { id: 10, name: "Prototype Liquid Cooled Head In/Ex", flow: 2.05, price: 12000000 },
        { id: 11, name: "Ultra Lightweight Hollow Stem Titanium", flow: 2.15, price: 15000000 },
        { id: 12, name: "Special Drag War Spec 38/34mm", flow: 2.30, price: 18500000 },
        { id: 13, name: "Custom Billet Alloy Head Assembly", flow: 2.45, price: 22000000 },
        { id: 14, name: "Unlimited Open Class Masterpiece Head", flow: 2.65, price: 28000000 }
    ],
    cams: [
        { id: 0, name: "Standar Pabrik", lift: 5.0, duration: 220, price: 0 },
        { id: 1, name: "Noken As Harian Tipe T1", lift: 6.2, duration: 235, price: 300000 },
        { id: 2, name: "Noken As Semi Tipe T2", lift: 7.0, duration: 248, price: 550000 },
        { id: 3, name: "Camshaft Racing BRT S Series", lift: 7.8, duration: 262, price: 850000 },
        { id: 4, name: "Camshaft Kompetisi Tipe R1", lift: 8.4, duration: 274, price: 1200000 },
        { id: 5, name: "Open Drag Race Lift 9.0mm", lift: 9.0, duration: 286, price: 1650000 },
        { id: 6, name: "Custom Grind Master Cam 9.5mm", lift: 9.5, duration: 298, price: 2200000 },
        { id: 7, name: "FFA Drag Monster Lift 10.2mm", lift: 10.2, duration: 310, price: 2900000 },
        { id: 8, name: "Billet Steel High Lift 11.0mm", lift: 11.0, duration: 322, price: 3800000 },
        { id: 9, name: "Extreme Acceleration Profile 11.8mm", lift: 11.8, duration: 335, price: 4800000 },
        { id: 10, name: "Roller Rocker Arm Custom Cam 12.5mm", lift: 12.5, duration: 348, price: 6000000 },
        { id: 11, name: "Titanium Alloy Shaft Racing Cam", lift: 13.2, duration: 360, price: 7500000 },
        { id: 12, name: "Drag War Special Profile 14.0mm", lift: 14.0, duration: 375, price: 9500000 },
        { id: 13, name: "Dyno Monster Custom Cam 15.0mm", lift: 15.0, duration: 390, price: 12000000 },
        { id: 14, name: "Unlimited Open Class Master Cam", lift: 16.5, duration: 410, price: 15000000 }
    ],
    springs: [
        { id: 0, name: "Per Klep Standar", maxRpm: 10000, price: 0 },
        { id: 1, name: "Per Klep Racing SWD 1", maxRpm: 11500, price: 200000 },
        { id: 2, name: "Per Klep Racing SWD 2", maxRpm: 12500, price: 350000 },
        { id: 3, name: "Per Klep Jepang Swedia Original", maxRpm: 13500, price: 550000 },
        { id: 4, name: "Double Valve Spring BRT Pro", maxRpm: 14500, price: 850000 },
        { id: 5, name: "Heavy Duty Racing Spring Racing Boy", maxRpm: 15500, price: 1200000 },
        { id: 6, name: "Titanium Retainer & Dual Spring Set", maxRpm: 16500, price: 1700000 },
        { id: 7, name: "Extreme Anti Floating Spring Kit", maxRpm: 17500, price: 2300000 },
        { id: 8, name: "Drag Competition Heavy Spring", maxRpm: 18500, price: 3000000 },
        { id: 9, name: "Beryllium Alloy High Tension Spring", maxRpm: 19500, price: 3900000 },
        { id: 10, name: "FFA Monster Special Springs", maxRpm: 21000, price: 5000000 },
        { id: 11, name: "Pneumatic Valve Spring Prototype", maxRpm: 23000, price: 7000000 },
        { id: 12, name: "Ultra High RPM Custom Spring Set", maxRpm: 25000, price: 9500000 },
        { id: 13, name: "Drag War Masterpiece Valve Spring", maxRpm: 28000, price: 12000000 },
        { id: 14, name: "Unlimited Class Unbreakable Spring", maxRpm: 32000, price: 15000000 }
    ],
    carbs: [
        { id: 0, name: "Standar Karbu / Injektor Std", size: 22, price: 0 },
        { id: 1, name: "Karburator PE 24mm", size: 24, price: 350000 },
        { id: 2, name: "Karburator PE 28mm King", size: 28, price: 600000 },
        { id: 3, name: "Karburator PWK 32mm Sudco", size: 32, price: 1100000 },
        { id: 4, name: "Karburator PWK 34mm Airstrike", size: 34, price: 1650000 },
        { id: 5, name: "Karburator PWK 38mm AS", size: 38, price: 2400000 },
        { id: 6, name: "Throttle Body BRT 32mm + Injector 160cc", size: 32, price: 1250000 },
        { id: 7, name: "Throttle Body BRT 34mm + Injector 200cc", size: 34, price: 1800000 },
        { id: 8, name: "Throttle Body Moto1 38mm + Injector 250cc", size: 38, price: 2600000 },
        { id: 9, name: "Throttle Body Billet 42mm + Injector 350cc", size: 42, price: 3800000 },
        { id: 10, name: "Flat Slide Megabore 45mm Carb", size: 45, price: 5200000 },
        { id: 11, name: "Dual Injector Setup Racing EFI 48mm", size: 48, price: 7000000 },
        { id: 12, name: "Keihin FCR Oval Special Carb 50mm", size: 50, price: 9500000 },
        { id: 13, name: "Electronic Fuel Injection Pro 54mm", size: 54, price: 12500000 },
        { id: 14, name: "Drag War Unlimited Fuel System 60mm", size: 60, price: 16000000 }
    ],
    ecus: [
        { id: 0, name: "Standar Pabrik (Remap Biasa)", maxRpm: 10500, price: 0 },
        { id: 1, name: "TuneBoss Standar (Remap Limit)", maxRpm: 12000, price: 850000 },
        { id: 2, name: "BRT Juken 5++ Dual Band", maxRpm: 13500, price: 1400000 },
        { id: 3, name: "BRT Juken 6 Racing Turbo", maxRpm: 14800, price: 2100000 },
        { id: 4, name: "Aracer RC Mini X Programmable", maxRpm: 15800, price: 3200000 },
        { id: 5, name: "Aracer RC Super2 Full Table", maxRpm: 17000, price: 4800000 },
        { id: 6, name: "Athena GET Pro ECU Open Map", maxRpm: 18500, price: 6800000 },
        { id: 7, name: "Motec M130 Full Racing ECU", maxRpm: 20000, price: 9500000 },
        { id: 8, name: "Ignitech Racing CDI Programmable 2T/4T", maxRpm: 21500, price: 3500000 },
        { id: 9, name: "Vortex X10 Map ECU", maxRpm: 23000, price: 12500000 },
        { id: 10, name: "Haltech Elite 1500 Pro ECU", maxRpm: 25000, price: 16000000 },
        { id: 11, name: "Link G4X Atom Pro Standalone", maxRpm: 27000, price: 20000000 },
        { id: 12, name: "Drag War Custom Race ECU Master", maxRpm: 29000, price: 25000000 },
        { id: 13, name: "Factory Prototype Telemetry ECU", maxRpm: 32000, price: 32000000 },
        { id: 14, name: "Unlimited Quantum Computing ECU", maxRpm: 38000, price: 45000000 }
    ],
    exhausts: [
        { id: 0, name: "Standar Pabrik (Senyap)", sound: "std", boost: 1.0, price: 0 },
        { id: 1, name: "Bobokan Standar Racing", sound: "bobok", boost: 1.03, price: 250000 },
        { id: 2, name: "Freeflow Stainless Steel Racing", sound: "freeflow", boost: 1.06, price: 600000 },
        { id: 3, name: "Knalpot CLD Racing Oval Series", sound: "cld", boost: 1.09, price: 1100000 },
        { id: 4, name: "R9 H2 Titanium Carbon Exhaust", sound: "r9", boost: 1.13, price: 1800000 },
        { id: 5, name: "Pro Speed Shark Series Drag", sound: "shark", boost: 1.17, price: 2600000 },
        { id: 6, name: "Kolong Cacing 2T / Bebek Nyaring", sound: "kolong2t", boost: 1.21, price: 1500000 },
        { id: 7, name: "Sideways Megaphone Chamber Open Drag", sound: "megaphone", boost: 1.25, price: 3500000 },
        { id: 8, name: "Full Titanium Pro Series Custom", sound: "titanium", boost: 1.30, price: 5000000 },
        { id: 9, name: "Akrapovic Factory Slip-on Modified", sound: "akra", boost: 1.35, price: 7500000 },
        { id: 10, name: "Yoshimura R-77 Open Drag Spec", sound: "yoshi", boost: 1.40, price: 10000000 },
        { id: 11, name: "Billet Aluminum Custom Drag Exhaust", sound: "billet", boost: 1.46, price: 13500000 },
        { id: 12, name: "Drag War Masterpiece Underbelly", sound: "underbelly", boost: 1.52, price: 17500000 },
        { id: 13, name: "Open FFA Megaphone Monster", sound: "ffa", boost: 1.60, price: 22000000 },
        { id: 14, name: "Unlimited Class Custom Titanium Mega", sound: "unlimited", boost: 1.70, price: 28000000 }
    ],
    tires: [
        { id: 0, name: "Ban Harian Standar (Licin)", grip: 0.85, price: 0 },
        { id: 1, name: "IRC Fasti Pro Semi Slick", grip: 0.95, price: 350000 },
        { id: 2, name: "Vee Rubber Drag Slick Soft", grip: 1.08, price: 850000 },
        { id: 3, name: "Mizzle MRX Drag Slick", grip: 1.16, price: 1400000 },
        { id: 4, name: "Pirelli Diablo Supercorsa SC1", grip: 1.25, price: 2500000 },
        { id: 5, name: "Michelin Power Slick Competition", grip: 1.35, price: 3800000 },
        { id: 6, name: "Hoosier Drag Slick US Import", grip: 1.48, price: 5500000 },
        { id: 7, name: "M&H Racemaster Professional Slick", grip: 1.60, price: 7800000 },
        { id: 8, name: "Custom Forged Carbon Lightweight Wheels", grip: 1.72, price: 11000000 },
        { id: 9, name: "Magnesium Marchesini Competition Wheels", grip: 1.85, price: 15000000 },
        { id: 10, name: "Drag War Ultra Wide Slick Special", grip: 2.00, price: 20000000 },
        { id: 11, name: "Special Compound Track Monster Wheels", grip: 2.15, price: 26000000 },
        { id: 12, name: "Titanium Spokes Super Lightweight Set", grip: 2.30, price: 33000000 },
        { id: 13, name: "Factory Prototype Racing Slick", grip: 2.45, price: 42000000 },
        { id: 14, name: "Unlimited Open Class Master Wheels", grip: 2.65, price: 55000000 }
    ]
};

// State Utama & Garasi Multi-Motor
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
        timingMap: [28, 30, 32, 30, 26],
        unlocked: b.unlocked
    };
}

function loadGame() {
    const saved = localStorage.getItem('herex_pro_hardcore_v3');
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
    localStorage.setItem('herex_pro_hardcore_v3', JSON.stringify(state));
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

    // Populate bike select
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
    bSlider.max = bInfo.maxBore;
    sSlider.min = bInfo.stockStroke - 4;
    sSlider.max = bInfo.maxBore * 1.3;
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

    updateSliderLimits();
    document.getElementById('cfg-bore').value = cfg.bore;
    document.getElementById('cfg-stroke').value = cfg.stroke;
    
    buildEcuGrid();
    recalculateEngine();
    renderShowroom();
}

// =========================================================================
// KALKULASI FISIKA REALISTIS & RISIKO MESIN JEBOL / OVERHEAT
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
    cr = Math.max(6.5, Math.min(16.8, cr));

    // Analisis Over-Bore / Sweet Spot (Melewati batas maxSweetBore bikin gampang trouble/jebol)
    let sweetSpot = bInfo.maxSweetBore || (bInfo.stockBore + 4);
    let overBoreDelta = Math.max(0, cfg.bore - sweetSpot);
    let blowRisk = Math.round(overBoreDelta * 22);

    let valveObj = partOptions.valves[cfg.valveId];
    let camObj = partOptions.cams[cfg.camId];
    let carbObj = partOptions.carbs[cfg.carbId];
    let ecuObj = partOptions.ecus[cfg.ecuId];
    let exhObj = partOptions.exhausts[cfg.exhaustId];
    let tireObj = partOptions.tires[cfg.tireId];

    let idealMJ = 90 + (cc * 0.16) + (carbObj.size * 0.35);
    let afr = 12.8 * (idealMJ / cfg.mj);
    if (cfg.fuel === 'methanol') afr *= 0.55;

    let maxSafeCR = { pertalite: 10.5, pertamax: 11.5, turbo: 12.8, bensol: 14.5, methanol: 16.5 }[cfg.fuel];
    let knockRisk = 0;
    if (cr > maxSafeCR) knockRisk += (cr - maxSafeCR) * 25;
    let avgTiming = cfg.timingMap.reduce((a,b)=>a+b,0) / cfg.timingMap.length;
    if (avgTiming > 34) knockRisk += (avgTiming - 34) * 6;
    if (afr > 13.8 || afr < 11.2) knockRisk += 15;
    knockRisk = Math.min(100, Math.max(0, Math.round(knockRisk)));
    blowRisk = Math.min(100, blowRisk + Math.round(knockRisk * 0.6));

    let hpMult = bInfo.is2S ? 0.22 : 0.13;
    let hp = cc * hpMult * valveObj.flow + (camObj.lift * 0.8) + (carbObj.size * 0.2);
    hp *= (1 + (cr - 10) * 0.02);

    const fuelBoost = { pertalite: 0.94, pertamax: 0.98, turbo: 1.05, bensol: 1.14, methanol: 1.28 };
    hp *= fuelBoost[cfg.fuel];
    hp *= exhObj.boost;
    if (knockRisk > 35) hp *= 0.75;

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

// Beli atau Ganti Motor di Showroom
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
    alert('Setingan berhasil disimpan ke gudang motor! Bebas ganti part kapan saja.');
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
}

// =========================================================================
// FISIKA BALAPAN & RENDER KANVAS MOTOR REALISTIS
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
    let bInfo = bikeDatabase[getActiveConfig().key];

    if (raceState === 'RACING' && !player.isBlown) {
        // Cek Overheat & Mesin Jebol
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
            let thrust = (engineData.hp * 22 * player.throttle * engineData.grip) / 1.6;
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
    // Roda
    ctx.fillStyle = '#0f172a';
    ctx.beginPath(); ctx.arc(-22, 12, 12, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(22, 12, 12, 0, Math.PI * 2); ctx.fill();
    // Velg jari-jari
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(-22, 12, 6, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(22, 12, 6, 0, Math.PI * 2); ctx.stroke();
    // Sasis & Bodi Aerodinamis
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(-28, 4);
    ctx.lineTo(-12, -14);
    ctx.lineTo(24, -8);
    ctx.lineTo(30, 8);
    ctx.lineTo(-24, 10);
    ctx.closePath();
    ctx.fill();
    // Joki Nunduk
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath(); ctx.arc(2, -18, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(-8, -14, 18, 8);
    ctx.restore();
}

function renderCanvas() {
    ctx.fillStyle = '#010205';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Bintang & Langit
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 30; i++) {
        let sx = (i * 45 - player.dist * 0.15) % canvas.width;
        if (sx < 0) sx += canvas.width;
        ctx.fillRect(sx, (i * 16) % 110, 1.5, 1.5);
    }

    // Jalan Aspal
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

    // Lawan
    racers.forEach((rc, index) => {
        let rcX = 240 + (rc.dist - player.dist) * 24;
        let laneY = 235 + (index * 24);
        if (rcX > -100 && rcX < canvas.width + 100) {
            renderBikeSprite(rcX, laneY, rc.color);
            ctx.fillStyle = '#ffffff'; ctx.font = '9px sans-serif';
            ctx.fillText(rc.name, rcX - 22, laneY - 18);
        }
    });

    // Player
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
