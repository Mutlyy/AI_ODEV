const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Oyuncu araba
let player = {
    x: 180,
    y: 520,
    width: 40,
    height: 70,
    speed: 5
};

let keys = {};

// Trafik arabaları
let enemies = [];
let enemySpeed = 4;

// Skor
let score = 0;
let gameOver = false;

// Klavye kontrol
document.addEventListener("keydown", (e) => keys[e.code] = true);
document.addEventListener("keyup", (e) => keys[e.code] = false);

// Yeni araba üret
function spawnEnemy() {
    let laneX = [80, 160, 240, 320];
    enemies.push({
        x: laneX[Math.floor(Math.random() * laneX.length)],
        y: -100,
        width: 40,
        height: 70
    });
}

setInterval(spawnEnemy, 800);

function update() {
    if (gameOver) return;

    // Oyuncu arabası sağ–sol
    if (keys["ArrowLeft"] && player.x > 20)
        player.x -= player.speed;
    if (keys["ArrowRight"] && player.x < 340)
        player.x += player.speed;

    // Düşman arabalarını hareket ettir
    enemies.forEach(e => e.y += enemySpeed);

    // Çarpışma kontrol
    enemies.forEach(e => {
        if (
            player.x < e.x + e.width &&
            player.x + player.width > e.x &&
            player.y < e.y + e.height &&
            player.y + player.height > e.y
        ) {
            gameOver = true;
        }
    });

    // Ekrandan çıkanları sil ve puan ver
    enemies = enemies.filter(e => {
        if (e.y > 650) {
            score++;
            enemySpeed += 0.03; // her skor hız artsın
            return false;
        }
        return true;
    });
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Yol çizgileri
    ctx.strokeStyle = "yellow";
    ctx.lineWidth = 5;
    ctx.setLineDash([20, 20]);
    ctx.beginPath();
    ctx.moveTo(200, 0);
    ctx.lineTo(200, 600);
    ctx.stroke();
    ctx.setLineDash([]);

    // Oyuncu arabası
    ctx.fillStyle = "red";
    ctx.fillRect(player.x, player.y, player.width, player.height);

    // Düşman arabaları
    ctx.fillStyle = "white";
    enemies.forEach(e => {
        ctx.fillRect(e.x, e.y, e.width, e.height);
    });

    // Skor
    ctx.fillStyle = "yellow";
    ctx.font = "22px Arial";
    ctx.fillText("Skor: " + score, 20, 40);

    // Game Over
    if (gameOver) {
        ctx.fillStyle = "white";
        ctx.font = "40px Arial";
        ctx.fillText("GAME OVER", 80, 250);
        ctx.font = "20px Arial";
        ctx.fillText("Yeniden başlatmak için F5 bas", 75, 300);
    }
}

function loop() {
    update();
    draw();
    requestAnimationFrame(loop);
}

loop();
