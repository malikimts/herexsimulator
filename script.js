const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

let game = {
    money: 25000000,
    speed: 0,
    rpm: 1500,
    gear: 0,
    distance: 0,
    maxDistance: 500,
    throttle: false,
    racing: false
};

// Kontrol Tombol & Keyboard
window.addEventListener('keydown', (e) => {
    if (e.code === 'KeyW') game.throttle = true;
    if (e.code === 'KeyE') shiftGear();
});
window.addEventListener('keyup', (e) => {
    if (e.code === 'KeyW') game.throttle = false;
});

document.getElementById('btn-gas').addEventListener('mousedown', () => game.throttle = true);
document.getElementById('btn-gas').addEventListener('mouseup', () => game.throttle = false);
document.getElementById('btn-shift').addEventListener('click', () => shiftGear());
document.getElementById('btn-reset').addEventListener('click', () => resetGame());

function shiftGear() {
    if (game.gear < 5) game.gear++;
    else game.gear = 0;
    document.getElementById('txt-gear').innerText = game.gear === 0 ? 'N' : game.gear;
}

function resetGame() {
    game.speed = 0;
    game.rpm = 1500;
    game.gear = 0;
    game.distance = 0;
    game.racing = false;
    document.getElementById('txt-gear').innerText = 'N';
    document.getElementById('info-banner').innerText = 'Game di-reset. Tekan Gas untuk mulai!';
}

// Loop Utama Game & Animasi Kanvas Mulus
function update() {
    if (game.throttle) {
        game.racing = true;
        if (game.gear > 0) {
            if (game.speed < game.gear * 50) game.speed += 0.4;
            game.rpm = 3000 + (game.speed * 40);
        } else {
            game.rpm += 150;
            if (game.rpm > 12000) game.rpm = 12000;
        }
    } else {
        if (game.speed > 0) game.speed -= 0.3;
        game.rpm -= 100;
        if (game.rpm < 1500) game.rpm = 1500;
    }

    if (game.speed > 0) {
        game.distance += (game.speed / 3.6) * 0.016;
    }

    if (game.distance >= game.maxDistance && game.racing) {
        game.racing = false;
        game.money += 1000000;
        document.getElementById('txt-money').innerText = 'Rp ' + game.money.toLocaleString('id-ID');
        document.getElementById('info-banner').innerText = 'FINIS! Kamu dapat hadiah Rp 1 Juta. Tekan Reset.';
    }

    // Update Teks UI
    document.getElementById('txt-rpm').innerText = Math.round(game.rpm).toLocaleString();
    document.getElementById('txt-speed').innerText = game.speed.toFixed(1) + ' km/j';
}

function render() {
    ctx.fillStyle = '#020617';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Garis Jalan Malam Bergerak
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    let offset = (game.distance * 20) % 40;
    for (let x = -offset; x < canvas.width; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, canvas.height / 2);
        ctx.lineTo(x + 20, canvas.height / 2);
        ctx.stroke();
    }

    // Motor (Kotak Sederhana yang Mulus)
    let bikeX = 150 + Math.min(400, (game.distance / game.maxDistance) * 400);
    ctx.fillStyle = '#3b82f6';
    ctx.fillRect(bikeX, canvas.height / 2 - 20, 40, 20); // Bodi
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(bikeX + 5, canvas.height / 2, 10, 10);  // Roda Blk
    ctx.fillRect(bikeX + 25, canvas.height / 2, 10, 10); // Roda Depan

    // Garis Finis
    let finishX = 150 + 400;
    ctx.fillStyle = '#facc15';
    ctx.fillRect(finishX, canvas.height / 2 - 40, 6, 60);
}

function loop() {
    update();
    render();
    requestAnimationFrame(loop);
}

loop();
