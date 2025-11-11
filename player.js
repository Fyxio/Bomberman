const CELLSIZE = 60;
const ROWSIZE = 13;
const COLSIZE = 15;

export const PLAYER1 = [
    {x: 1, y: 1},
    {x: 1, y: 2},
    {x: 2, y: 1},
];

export const PLAYER2 = [
    {x: COLSIZE - 2, y: ROWSIZE - 2},
    {x: COLSIZE - 2, y: ROWSIZE - 3},
    {x: COLSIZE - 3, y: ROWSIZE - 2},
];

export const PLAYER3 = [
    {x: 1, y: ROWSIZE - 2},
    {x: 1, y: ROWSIZE - 3},
    {x: 2, y: ROWSIZE - 2},
];

export const PLAYER4 = [
    {x: COLSIZE - 2, y: 1},
    {x: COLSIZE - 2, y: 2},
    {x: COLSIZE - 3, y: 1},
];

export const ALL_PLAYER = [PLAYER1, PLAYER2, PLAYER3, PLAYER4];



export class Player {
    constructor(x, y, sprite, controls, name) {
        this.x = x;
        this.y = y;
        this.sprite = sprite;
        this.controls = controls;
        this.name = name;
        this.alive = true;
        this.image = new Image();
        this.image.src = sprite;
    }

    draw(ctx, cellSize) {
        if (!this.alive) return;
        if (this.image.complete) {
            ctx.drawImage(this.image, this.x * cellSize, this.y * cellSize, cellSize, cellSize);
        } else {
            this.image.onload = () => {
                ctx.drawImage(this.image, this.x * cellSize, this.y * cellSize, cellSize, cellSize);
            };
        }
    }


    move(direction, map, bombManager) {
        if (!this.alive) return;

        let newX = this.x;
        let newY = this.y;

        if (direction === "up") newY--;
        if (direction === "down") newY++;
        if (direction === "left") newX--;
        if (direction === "right") newX++;

        if (!(map[newY] && map[newY][newX] === " ")) return;

        const bombHere = bombManager.bombs.some(
            b => b.x === newX && b.y === newY && b.solid === true
        );
        if (bombHere) return; // bloque le déplacement

        this.x = newX;
        this.y = newY;

        bombManager.bombs.forEach(b => {
            if (b.x === this.x && b.y === this.y) {
                b.solid = false; // encore dessus
            } else {
                b.solid = true;  // n’est plus dessus
            }
        });
    }

    placeBomb(bombManager) {
        if (!this.alive) return;
        bombManager.addBomb(this.x, this.y);
    }
}



export const PLAYER = [
    new Player(1, 1, "./image/Player1.png", {
        up: "z",
        down: "s",
        left: "q",
        right: "d",
        bomb: "e",
    }, "Joueur 1"),

    new Player(COLSIZE - 2, ROWSIZE - 2, "./image/Player2.png", {
        up: "ArrowUp",
        down: "ArrowDown",
        left: "ArrowLeft",
        right: "ArrowRight",
        bomb: "Enter",
    }, "Joueur 2"),
];
