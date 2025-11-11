import { PLAYER } from "./player.js";
import { ALL_PLAYER } from "./player.js";
import { BombManager } from "./bombe.js"; 

const CELLSIZE = 60;
const ROWSIZE = 13;
const COLSIZE = 15;
const BRICK_SPAWN_RATE = 50;

const contexte = document.getElementById("mur");
const ctx = contexte.getContext("2d");
contexte.width = COLSIZE * CELLSIZE;
contexte.height = ROWSIZE * CELLSIZE;


function isProtected(i, j, players) {
    return players.some(player => player.some(pos => pos.x === j && pos.y === i));
}

function createLevel() {
    const level = [];
    for (let i = 0; i < ROWSIZE; i++) {
        const row = [];
        for (let j = 0; j < COLSIZE; j++) {
            if (i === 0 || i === ROWSIZE - 1 || j === 0 || j === COLSIZE - 1) {
                row.push("W");
            } else if (i % 2 === 0 && j % 2 === 0) {
                row.push("W");
            } else if (Math.random() * 100 < BRICK_SPAWN_RATE && !isProtected(i, j, ALL_PLAYER)) {
                row.push("B");
            } else {
                row.push(" ");
            }
        }
        level.push(row);
    }
    return level;
}

const map = createLevel();
const bombManager = new BombManager(map); 


const brickImage = new Image();
brickImage.src = "./image/brick2.png";

const wallImage = new Image();
wallImage.src = "./image/WWW.png";

const grassImage = new Image();
grassImage.src = "./image/grass.png";

Promise.all([
    new Promise(r => brickImage.onload = r),
    new Promise(r => wallImage.onload = r),
    new Promise(r => grassImage.onload = r),
    ...PLAYER.map(p => new Promise(r => p.image.onload = r))
]).then(() => {
    drawLevel(map);
    drawPlayers();
    bombManager.draw(ctx, CELLSIZE);
});

function drawLevel(map) {
    for (let i = 0; i < ROWSIZE; i++) {
        for (let j = 0; j < COLSIZE; j++) {
            const cell = map[i][j];
            if (cell === "B") {
                ctx.drawImage(brickImage, j * CELLSIZE, i * CELLSIZE, CELLSIZE, CELLSIZE);
            } else if (cell === "W") {
                ctx.drawImage(wallImage, j * CELLSIZE, i * CELLSIZE, CELLSIZE, CELLSIZE);
            } else {
                ctx.drawImage(grassImage, j * CELLSIZE, i * CELLSIZE, CELLSIZE, CELLSIZE);
            }
        }
    }
}

function drawPlayers() {
    PLAYER.forEach(p => p.draw(ctx, CELLSIZE));
}

document.addEventListener("keydown", (e) => {
    let redraw = false;

    PLAYER.forEach(p => {
        if (e.key === p.controls.up) {
            p.move("up", map, bombManager);
            redraw = true;
        }
        if (e.key === p.controls.down) {
            p.move("down", map, bombManager);
            redraw = true;
        }
        if (e.key === p.controls.left) {
            p.move("left", map, bombManager);
            redraw = true;
        }
        if (e.key === p.controls.right) {
            p.move("right", map, bombManager);
            redraw = true;
        }
        if (e.key === p.controls.bomb) {
            p.placeBomb(bombManager);
            redraw = true;
        }
    });

    if (redraw) {
        drawLevel(map);
        drawPlayers();
        bombManager.draw(ctx, CELLSIZE);
    }
});

