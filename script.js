const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');

const gridSize = 20;
const tileCount = canvas.width / gridSize;

let pacman = {
    x: 1,
    y: 1,
    dx: 0,
    dy: 0,
    speed: 0.1
};

let enemies = [
    { x: 18, y: 10, dx: 0, dy: 0, speed: 0.1, directionTimer: 0 },
    { x: 5, y: 1, dx: 0, dy: 0, speed: 0.1, directionTimer: 0 }
];

let dots = [];
let score = 0;

// 初始化點
for (let i = 0; i < tileCount; i++) {
    for (let j = 0; j < tileCount; j++) {
        if (Math.random() > 0.7) { // 隨機放置點
            dots.push({ x: i, y: j });
        }
    }
}

// 繪製遊戲
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 繪製點
    ctx.fillStyle = 'yellow';
    dots.forEach(dot => {
        ctx.beginPath();
        ctx.arc(dot.x * gridSize + gridSize / 2, dot.y * gridSize + gridSize / 2, 3, 0, Math.PI * 2);
        ctx.fill();
    });

    // 繪製吃豆人
    ctx.fillStyle = 'yellow';
    ctx.beginPath();
    ctx.arc(pacman.x * gridSize + gridSize / 2, pacman.y * gridSize + gridSize / 2, gridSize / 2 - 2, 0, Math.PI * 2);
    ctx.fill();

    // 繪製敵人
    ctx.fillStyle = 'red';
    enemies.forEach(enemy => {
        ctx.beginPath();
        ctx.arc(enemy.x * gridSize + gridSize / 2, enemy.y * gridSize + gridSize / 2, gridSize / 2 - 2, 0, Math.PI * 2);
        ctx.fill();
    });
}

// 更新遊戲狀態
function update() {
    pacman.x += pacman.dx * pacman.speed;
    pacman.y += pacman.dy * pacman.speed;

    // 邊界檢查
    if (pacman.x < 0) pacman.x = tileCount - 1;
    if (pacman.x >= tileCount) pacman.x = 0;
    if (pacman.y < 0) pacman.y = tileCount - 1;
    if (pacman.y >= tileCount) pacman.y = 0;

    // 移動敵人
    enemies.forEach(enemy => {
        enemy.directionTimer++;
        if (enemy.directionTimer >= 10) {  // 每10幀更新方向
            enemy.directionTimer = 0;
            let dirX = pacman.x - enemy.x;
            let dirY = pacman.y - enemy.y;
            if (Math.abs(dirX) > Math.abs(dirY)) {
                enemy.dx = dirX > 0 ? 1 : -1;
                enemy.dy = 0;
            } else {
                enemy.dx = 0;
                enemy.dy = dirY > 0 ? 1 : -1;
            }
        }
        enemy.x += enemy.dx * enemy.speed;
        enemy.y += enemy.dy * enemy.speed;

        // 敵人邊界檢查
        if (enemy.x < 0) enemy.x = tileCount - 1;
        if (enemy.x >= tileCount) enemy.x = 0;
        if (enemy.y < 0) enemy.y = tileCount - 1;
        if (enemy.y >= tileCount) enemy.y = 0;
    });

    // 檢查吃點
    dots = dots.filter(dot => {
        if (Math.floor(pacman.x) === dot.x && Math.floor(pacman.y) === dot.y) {
            score++;
            scoreElement.textContent = `分數: ${score}`;
            return false;
        }
        return true;
    });

    // 檢查碰到敵人
    enemies.forEach(enemy => {
        if (Math.abs(pacman.x - enemy.x) < 0.5 && Math.abs(pacman.y - enemy.y) < 0.5) {
            alert('遊戲結束！你被敵人抓到了！');
            resetGame();
        }
    });

    // 檢查遊戲結束
    if (dots.length === 0) {
        alert('恭喜！你吃掉了所有點！');
        resetGame();
    }
}

// 重置遊戲
function resetGame() {
    pacman = { x: 1, y: 1, dx: 0, dy: 0, speed: 0.1 };
    enemies = [
        { x: 18, y: 18, dx: 0, dy: 0, speed: 0.1, directionTimer: 0 },
        { x: 1, y: 18, dx: 0, dy: 0, speed: 0.1, directionTimer: 0 }
    ];
    dots = [];
    score = 0;
    scoreElement.textContent = `分數: ${score}`;
    for (let i = 0; i < tileCount; i++) {
        for (let j = 0; j < tileCount; j++) {
            if (Math.random() > 0.7) {
                dots.push({ x: i, y: j });
            }
        }
    }
}

// 處理鍵盤輸入
document.addEventListener('keydown', (e) => {
    switch (e.key) {
        case 'ArrowUp':
            pacman.dx = 0;
            pacman.dy = -1;
            break;
        case 'ArrowDown':
            pacman.dx = 0;
            pacman.dy = 1;
            break;
        case 'ArrowLeft':
            pacman.dx = -1;
            pacman.dy = 0;
            break;
        case 'ArrowRight':
            pacman.dx = 1;
            pacman.dy = 0;
            break;
    }
});

// 遊戲循環
function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

resetGame();
gameLoop();