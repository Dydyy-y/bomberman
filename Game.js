class Game {
  constructor() {
    this.initCanvas();
    this.initGameState();
    this.initUI();
    this.setupControls();
    this.gameLoop();
  }

  initCanvas() {
    this.canvas = document.getElementById("canvas");
    if (!this.canvas) {
      console.error("Canvas non trouvé !");
      return;
    }
    this.ctx = this.canvas.getContext("2d");
    this.canvas.width = GameConfig.GRID.COLUMNS * GameConfig.GRID.SIZE_CASE;
    this.canvas.height = GameConfig.GRID.ROWS * GameConfig.GRID.SIZE_CASE;
  }

  initGameState() {
    this.level = new Level(
      GameConfig.GRID.COLUMNS,
      GameConfig.GRID.ROWS,
      GameConfig.GRID.SIZE_CASE
    );
    this.player = new Player(
      GameConfig.PLAYER.START_X,
      GameConfig.PLAYER.START_Y
    );
    this.bombs = [];
    this.explosions = [];
    this.powerUps = [];
    this.maxBombs = GameConfig.BOMB.INITIAL_MAX;
    this.gameOver = false;
    this.win = false;
    this.startTime = Date.now();
  }

  initUI() {
    this.restartButton = document.getElementById("restartButton");
    if (this.restartButton) {
      this.restartButton.addEventListener("click", () => this.restart());
    }
  }

  setupControls() {
    const keyMap = {
      ArrowUp: "up",
      z: "up",
      Z: "up",
      ArrowDown: "down",
      s: "down",
      S: "down",
      ArrowLeft: "left",
      q: "left",
      Q: "left",
      ArrowRight: "right",
      d: "right",
      D: "right",
    };

    document.addEventListener("keydown", (event) => {
      // ✅ Bloquer toutes les touches si le jeu est terminé
      if (this.gameOver || this.win) {
        return;
      }

      if (event.key === " ") {
        event.preventDefault();
        this.placeBomb();
        return;
      }

      const direction = keyMap[event.key];
      if (direction) {
        event.preventDefault();
        if (this.player.move(direction, this.level, this.bombs)) {
          this.render();
        }
      }
    });
  }

  placeBomb() {
    //pas poser bombe si le jeu est terminé
    if (this.gameOver || this.win) {
      return;
    }

    if (this.bombs.length >= this.maxBombs) {
      console.log("Maximum de bombes atteint !");
      return;
    }

    if (this.bombs.some((b) => b.isAt(this.player.x, this.player.y))) {
      console.log("Une bombe existe déjà ici !");
      return;
    }

    const bomb = new Bomb(this.player.x, this.player.y, this.player.bombRange);
    this.bombs.push(bomb);
    this.player.lastBombPosition = { x: bomb.x, y: bomb.y };
    console.log(`Bombe posée à (${bomb.x}, ${bomb.y})`);
  }

  createExplosion(x, y, range) {
    const explosion = new Explosion(x, y, range);
    this.explosions.push(explosion);

    explosion.getAllAffectedCells(this.level).forEach((cell) => {
      this.handleExplosionCell(cell);
    });

    console.log(`Explosion créée à (${x}, ${y})`);
  }

  handleExplosionCell(cell) {
    if (cell.destroysWall) {
      this.level.grid[cell.y][cell.x] = ".";
      this.spawnPowerUp(cell.x, cell.y);
    }

    if (this.player.isAt(cell.x, cell.y)) {
      const isDead = this.player.takeDamage();
      if (isDead) {
        this.gameOver = true;
        console.log("GAME OVER !");
      }
    }
  }

  spawnPowerUp(x, y) {
    if (Math.random() < GameConfig.POWERUP.SPAWN_CHANCE) {
      const types = GameConfig.POWERUP.TYPES;
      const type = types[Math.floor(Math.random() * types.length)];
      this.powerUps.push(new PowerUp(x, y, type));
      console.log(`✨ PowerUp ${type} apparu à (${x}, ${y})`);
    }
  }

  checkPowerUpCollection() {
    this.powerUps = this.powerUps.filter((powerUp) => {
      if (powerUp.collidesWith(this.player)) {
        this.collectPowerUp(powerUp);
        return false;
      }
      return true;
    });
  }

  collectPowerUp(powerUp) {
    console.log(`Power-up ${powerUp.type} collecté !`);

    if (powerUp.type === "bomb") {
      this.maxBombs = Math.min(this.maxBombs + 1, GameConfig.BOMB.MAX_LIMIT);
      console.log(`Bombes max: ${this.maxBombs}`);
    } else {
      this.player.applyPowerUp(powerUp.type);
    }
  }

  update() {
    if (this.gameOver || this.win) return;

    this.checkPowerUpCollection();
    this.updateBombs();
    this.updateExplosions();
    this.checkWinCondition();
  }

  updateBombs() {
    this.bombs = this.bombs.filter((bomb) => {
      if (bomb.shouldExplode()) {
        this.createExplosion(bomb.x, bomb.y, bomb.range);

        if (
          this.player.lastBombPosition &&
          bomb.isAt(
            this.player.lastBombPosition.x,
            this.player.lastBombPosition.y
          )
        ) {
          this.player.lastBombPosition = null;
        }
        return false;
      }
      return true;
    });
  }

  updateExplosions() {
    this.explosions = this.explosions.filter((exp) => !exp.shouldDisappear());
  }

  checkWinCondition() {
    const hasDestructibleWalls = this.level.grid.some((row) =>
      row.some((cell) => cell === "S")
    );

    if (!hasDestructibleWalls) {
      this.win = true;
      console.log("Victoire !");
    }
  }

  render() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    this.level.render(this.ctx, GameConfig.GRID.SIZE_CASE);
    this.explosions.forEach((e) =>
      e.renderFull(this.ctx, GameConfig.GRID.SIZE_CASE, this.level)
    );
    this.powerUps.forEach((p) => p.render(this.ctx, GameConfig.GRID.SIZE_CASE));
    this.bombs.forEach((b) => b.render(this.ctx, GameConfig.GRID.SIZE_CASE));
    this.player.render(this.ctx, GameConfig.GRID.SIZE_CASE);

    this.renderUI();
  }

  renderUI() {
    document.getElementById("lives").textContent = this.player.life;
    document.getElementById("bombs").textContent = `${
      this.maxBombs - this.bombs.length
    }/${this.maxBombs}`;
    document.getElementById("range").textContent = this.player.bombRange;

    const elapsed = Math.floor((Date.now() - this.startTime) / 1000);
    const minutes = Math.floor(elapsed / 60)
      .toString()
      .padStart(2, "0");
    const seconds = (elapsed % 60).toString().padStart(2, "0");
    document.getElementById("time").textContent = `${minutes}:${seconds}`;
  }

  showEndScreen(isVictory) {
    //effacer canvas
    this.ctx.fillStyle = "rgba(0, 0, 0, 0.95)";
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    const color = isVictory ? "#00ff00" : "#ff0000";
    const title = isVictory ? "MISSION COMPLETE" : "SYSTEM FAILURE";
    const subtitle = isVictory ? this.getTimeText() : "Connection Lost";

    //titre
    this.ctx.shadowColor = color;
    this.ctx.shadowBlur = 30;
    this.ctx.fillStyle = color;
    this.ctx.font = "bold 64px 'Courier New'";
    this.ctx.textAlign = "center";
    this.ctx.fillText(
      title,
      this.canvas.width / 2,
      this.canvas.height / 2 - 20
    );

    //sous titre
    this.ctx.font = "bold 24px 'Courier New'";
    this.ctx.fillStyle = isVictory ? "#88ff00" : "#ff8800";
    this.ctx.fillText(
      subtitle,
      this.canvas.width / 2,
      this.canvas.height / 2 + 30
    );

    this.ctx.shadowBlur = 0;

    //button restart
    this.restartButton.style.display = "block";

    console.log("🎮 Cliquez sur 'Redémarrer' pour rejouer");
  }

  getTimeText() {
    const elapsed = Math.floor((Date.now() - this.startTime) / 1000);
    const minutes = Math.floor(elapsed / 60)
      .toString()
      .padStart(2, "0");
    const seconds = (elapsed % 60).toString().padStart(2, "0");
    return `Time: ${minutes}:${seconds}`;
  }

  showGameOverScreen() {
    this.showEndScreen(false);
  }

  showVictoryScreen() {
    this.showEndScreen(true);
  }

  gameLoop() {
    //si jeu terminé, afficher l'écran
    if (this.gameOver) {
      this.showGameOverScreen();
      return;
    }

    if (this.win) {
      this.showVictoryScreen();
      return
    }

    //continuer jeu
    this.update();
    this.render();

    //verifie si le jeu c'est terminé
    if (this.gameOver) {
      this.showGameOverScreen();
      return;
    }

    if (this.win) {
      this.showVictoryScreen();
      return;
    }

    //continuer boucle
    setTimeout(() => this.gameLoop(), GameConfig.TIMING.GAME_LOOP_INTERVAL);
  }

  restart() {
    console.log("🔄 Redémarrage du jeu...");

    //reinitialiser les variables du jeu
    this.bombs = [];
    this.explosions = [];
    this.powerUps = [];
    this.gameOver = false;
    this.win = false;

    //recreer niveau
    this.initGameState();

    //cacher restart
    if (this.restartButton) {
      this.restartButton.style.display = "none";
    }

    //effacer canva
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    console.log("✅ Nouvelle partie lancée !");

    //relancer boucle
    this.gameLoop();
  }
}

window.addEventListener("DOMContentLoaded", () => new Game());
