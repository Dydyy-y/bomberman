class Player extends Entity {
  constructor(x, y) {
    super(x, y);
    this.life = GameConfig.PLAYER.INITIAL_LIVES;
    this.bombRange = GameConfig.PLAYER.INITIAL_BOMB_RANGE;
    this.speed = GameConfig.PLAYER.INITIAL_SPEED;
    this.lastBombPosition = null;
  }

  takeDamage() {
    this.life--;
    console.log(`Joueur blessé ! Vies restantes: ${this.life}`);

    if (this.life <= 0) {
      console.log("Le joueur est mort !");
      return true;  //joueur mort
    }

    return false; //joueur vivant
  }

  canMoveTo(x, y, level, bombs) {
    //verif limite
    if (x < 0 || x >= level.columns || y < 0 || y >= level.rows) {
      return false;
    }

    //verif mur
    if (!level.isWalkable(x, y)) {
      return false;
    }

    //bombe
    const bombAtPosition = bombs.find((b) => b.isAt(x, y));
    if (bombAtPosition) {
      //peut traverser sa bombe
      return (
        this.lastBombPosition &&
        this.lastBombPosition.x === x &&
        this.lastBombPosition.y === y
      );
    }

    return true;
  }

  move(direction, level, bombs) {
    const movements = {
      up: { x: 0, y: -1 },
      down: { x: 0, y: 1 },
      left: { x: -1, y: 0 },
      right: { x: 1, y: 0 },
    };

    const movement = movements[direction];
    if (!movement) return false;

    const newX = this.x + movement.x;
    const newY = this.y + movement.y;

    if (!this.canMoveTo(newX, newY, level, bombs)) {
      return false;
    }

    //libérer la position de la bombe si on s'en éloigne
    if (this.lastBombPosition && !bombs.find((b) => b.isAt(this.x, this.y))) {
      this.lastBombPosition = null;
    }

    this.x = newX;
    this.y = newY;
    console.log(`🚶 Joueur déplacé vers (${this.x}, ${this.y})`);
    return true;
  }

  applyPowerUp(type) {  //applique bonus
    const actions = {
      speed: () => {
        this.speed = Math.min(this.speed + 1, GameConfig.PLAYER.MAX_SPEED);
        console.log(`Vitesse: ${this.speed}`);
      },
      range: () => {
        this.bombRange = Math.min(
          this.bombRange + 1,
          GameConfig.PLAYER.MAX_BOMB_RANGE
        );
        console.log(`Portée: ${this.bombRange}`);
      },
    };

    if (actions[type]) {
      actions[type]();
    }
  }

  render(ctx, sizeCase) {
    const pos = this.getPixelPosition(sizeCase);
    const radius = sizeCase / 3;

    // Effet de lueur
    ctx.shadowColor = GameConfig.COLORS.MATRIX_GREEN;
    ctx.shadowBlur = 20;

    // Corps principal
    ctx.fillStyle = GameConfig.COLORS.MATRIX_GREEN;
    ctx.beginPath();
    ctx.arc(pos.centerX, pos.centerY, radius, 0, Math.PI * 2);
    ctx.fill();

    // Bordure
    ctx.strokeStyle = "#000";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Détail interne
    ctx.fillStyle = "#003300";
    ctx.beginPath();
    ctx.arc(pos.centerX, pos.centerY, radius / 3, 0, Math.PI * 2);
    ctx.fill();
  }

  // Alias pour compatibilité
  draw(ctx, sizeCase) {
    this.render(ctx, sizeCase);
  }
}
