class Explosion {
    constructor(x, y, range) {
        this.x = x;
        this.y = y;
        this.range = range; 
        this.createdAt = Date.now();
        this.duration = 500;
    }

    shouldDisappear() {
        const elapsed = Date.now() - this.createdAt;
        return elapsed >= this.duration;
    }

    propagateInDirection(dx, dy, level) {
        const affectedCells = [];

        for (let i = 1; i <= this.range; i++) {
            const newX = this.x + (dx * i);
            const newY = this.y + (dy * i);

            if (newX < 0 || newX >= level.columns || newY < 0 || newY >= level.rows) {
                break;
            }

            const cellType = level.grid[newY][newX];

            if (cellType === "W") {
                break;
            }

            if (cellType === "S") {
                affectedCells.push({ x: newX, y: newY, destroysWall: true });
                break;
            }

            affectedCells.push({ x: newX, y: newY, destroysWall: false });
        }

        return affectedCells;
    }

    getAllAffectedCells(level) {
        const allCells = [{ x: this.x, y: this.y, destroysWall: false }];

        const directions = [
            { dx: 0, dy: -1 },
            { dx: 0, dy: 1 },
            { dx: -1, dy: 0 },
            { dx: 1, dy: 0 }
        ];

        directions.forEach(dir => {
            const cells = this.propagateInDirection(dir.dx, dir.dy, level);
            allCells.push(...cells);
        });

        return allCells;
    }

    renderFull(ctx, sizeCase, level) {
        const allCells = this.getAllAffectedCells(level);
        
        //calcul progression anim
        const elapsed = Date.now() - this.createdAt;
        const progress = elapsed / this.duration;
        const alpha = Math.max(0, 1 - progress);

        allCells.forEach(cell => {
            const x = cell.x * sizeCase;
            const y = cell.y * sizeCase;

            //glow vert
            ctx.shadowColor = "#00ff00";
            ctx.shadowBlur = 30 * alpha;

            //remplissage vert clignotant
            ctx.fillStyle = `rgba(0, 255, 0, ${alpha * 0.8})`; //$ .. : opacité
            ctx.fillRect(x + 2, y + 2, sizeCase - 4, sizeCase - 4);

            //brordure verte 
            ctx.strokeStyle = `rgba(0, 255, 0, ${alpha})`;
            ctx.lineWidth = 3;
            ctx.strokeRect(x + 2, y + 2, sizeCase - 4, sizeCase - 4);

            ctx.shadowBlur = 0;

            //croix verte au centre
            ctx.strokeStyle = `rgba(0, 255, 0, ${alpha})`;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(x + 5, y + 5);
            ctx.lineTo(x + sizeCase - 5, y + sizeCase - 5);
            ctx.moveTo(x + sizeCase - 5, y + 5);
            ctx.lineTo(x + 5, y + sizeCase - 5);
            ctx.stroke();
        });
    }
}
