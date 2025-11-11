import { PLAYER } from "./player.js";

export class Bomb {
    constructor(x, y, timer = 2000) {
        this.x = x;
        this.y = y;
        this.timer = timer;
        this.exploded = false;
        this.showExplosion = false;
        this.solid = false; // ⚙️ devient true quand le joueur s’en éloigne

        this.image = new Image();
        this.image.src = "./image/bombe.png";

        this.explosionImage = new Image();
        this.explosionImage.src = "./image/explosion.png";
    }

    draw(ctx, cellSize) {
        if (this.exploded && this.showExplosion) {
            this.explosionCells.forEach(pos => {
                ctx.drawImage(this.explosionImage, pos.x * cellSize, pos.y * cellSize, cellSize, cellSize);
            });
        } else if (!this.exploded && this.image.complete) {
            ctx.drawImage(this.image, this.x * cellSize, this.y * cellSize, cellSize, cellSize);
        }
    }

    explode(map, players) {
        this.exploded = true;
        this.showExplosion = true;
        this.explosionCells = [{ x: this.x, y: this.y }]; // centre

        const dirs = [
            { x: 0, y: -1 }, // haut
            { x: 0, y: 1 },  // bas
            { x: -1, y: 0 }, // gauche
            { x: 1, y: 0 }   // droite
        ];

        dirs.forEach(d => {
            const nx = this.x + d.x;
            const ny = this.y + d.y;

            if (!map[ny]) return; 
            if (map[ny][nx] === "W") return;

            if (map[ny][nx] === "B") {
                map[ny][nx] = " ";
                this.explosionCells.push({ x: nx, y: ny });
                return;
            }

            if (map[ny][nx] === " ") {
                this.explosionCells.push({ x: nx, y: ny });
            }
        });

        players.forEach(player => {
            if (!player.alive) return;

            const hit = this.explosionCells.some(
                cell => cell.x === player.x && cell.y === player.y
            );

            if (hit) {
                player.alive = false;
                console.log(`${player.name} a été éliminé 💀`);
                alert(`${player.name} a perdu !`);
            }
        });

        setTimeout(() => {
            this.showExplosion = false;
        }, 300);
    }
}


export class BombManager {
    constructor(map) {
        this.map = map;
        this.bombs = [];
        this.onChange = null;
    }

    addBomb(x, y) {
        const existing = this.bombs.some(b => b.x === x && b.y === y && !b.exploded);
        if (existing) return;

        const bomb = new Bomb(x, y);
        this.bombs.push(bomb);

        if (this.onChange) this.onChange();

        setTimeout(() => {
            bomb.explode(this.map, PLAYER);
            if (this.onChange) this.onChange();
            
            setTimeout(() => {
                const i = this.bombs.indexOf(bomb);
                if (i !== -1) this.bombs.splice(i, 1);
                if (this.onChange) this.onChange();
            }, 300);
        }, bomb.timer);
    }

    draw(ctx, cellSize) {
        this.bombs.forEach(b => b.draw(ctx, cellSize));
    }
}
