class Level {
  constructor(columns, rows, sizeCase) {
    this.columns = columns;
    this.rows = rows;
    this.sizeCase = sizeCase || 40;
    this.grid = [];

    this.createGrid();
  }

  createGrid() {
    for (let row = 0; row < this.rows; row++) {
      this.grid[row] = [];

      for (let column = 0; column < this.columns; column++) {
        if (
          row === 0 ||
          row === this.rows - 1 ||
          column === 0 ||
          column === this.columns - 1
        ) {
          this.grid[row][column] = "W";
        } else if (row % 2 === 0 && column % 2 === 0) {
          this.grid[row][column] = "W";
        } else if (
          (row === 1 && column === 1) ||
          (row === 1 && column === 2) ||
          (row === 2 && column === 1)
        ) {
          this.grid[row][column] = ".";
        } else {
          if (Math.random() < 0.7) {
            this.grid[row][column] = "S";
          } else {
            this.grid[row][column] = ".";
          }
        }
      }
    }
  }

  isWalkable(x, y) {
    if (y < 0 || y >= this.rows || x < 0 || x >= this.columns) {
      return false;
    }
    return this.grid[y][x] === ".";
  }

  isDestructible(x, y) {
    return this.grid[y] && this.grid[y][x] === "S";
  }

  isIndestructible(x, y) {
    return this.grid[y] && this.grid[y][x] === "W";
  }

  // ✅ MÉTHODE RENDER CORRIGÉE
  render(ctx, sizeCase) {
    for (let y = 0; y < this.rows; y++) {
      for (let x = 0; x < this.columns; x++) {
        const cell = this.grid[y][x];

        if (cell === ".") {
          // Case vide - style Matrix
          ctx.fillStyle = "#001a00";
          ctx.fillRect(x * sizeCase, y * sizeCase, sizeCase, sizeCase);

          // Bordure verte néon
          ctx.strokeStyle = "#003300";
          ctx.lineWidth = 1;
          ctx.strokeRect(x * sizeCase, y * sizeCase, sizeCase, sizeCase);

          // Point central
          ctx.fillStyle = "#00ff0020";
          ctx.fillRect(
            x * sizeCase + sizeCase / 2 - 2,
            y * sizeCase + sizeCase / 2 - 2,
            4,
            4
          );
        } else if (cell === "W") {
          // Mur indestructible
          ctx.fillStyle = "#00ff00";
          ctx.fillRect(
            x * sizeCase + 2,
            y * sizeCase + 2,
            sizeCase - 4,
            sizeCase - 4
          );

          ctx.shadowColor = "#00ff00";
          ctx.shadowBlur = 10;
          ctx.strokeStyle = "#00ff00";
          ctx.lineWidth = 2;
          ctx.strokeRect(
            x * sizeCase + 2,
            y * sizeCase + 2,
            sizeCase - 4,
            sizeCase - 4
          );
          ctx.shadowBlur = 0;
        } else if (cell === "S") {
          // Mur destructible
          ctx.fillStyle = "#004400";
          ctx.fillRect(x * sizeCase, y * sizeCase, sizeCase, sizeCase);

          ctx.strokeStyle = "#00aa00";
          ctx.lineWidth = 2;
          ctx.strokeRect(
            x * sizeCase + 2,
            y * sizeCase + 2,
            sizeCase - 4,
            sizeCase - 4
          );

          // Motif Matrix
          ctx.fillStyle = "#00ff0040";
          for (let i = 0; i < 3; i++) {
            ctx.fillRect(
              x * sizeCase + 10 + i * 8,
              y * sizeCase + 10,
              2,
              sizeCase - 20
            );
          }
        }
      }
    }
  }
}
