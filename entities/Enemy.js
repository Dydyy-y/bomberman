class Enemy extends Entity {
  constructor(x, y, speed = 0.5, type = "basic") {
    super(x, y); 
    this.speed = speed;
    this.type = type;
    this.direction = this.getRandomDirection();

    this.moveTimer = 0;
    this.moveInterval = 1;
    this.nextMoveTime = Math.random() * this.moveInterval;

    this.animationTime = 0;
    this.animationSpeed = 5;
  }

  getRandomDirection() {
    const directions = ["up", "down", "left", "right"];
    return directions[Math.floor(Math.random() * directions.length)];
  }

  update(deltaTime, level, player) {  //appelé chaque frame : mettre a jour action ennemi
    this.moveTimer += deltaTime;
    this.animationTime += deltaTime;

    if (this.moveTimer >= this.nextMoveTime) {
      this.direction = this.getRandomDirection();
      this.nextMoveTime = this.moveTimer + this.moveInterval + Math.random();
    }

    this.move(level);

    if (this.x === player.x && this.y === player.y) {
      return true;
    }

    return false;
  }

  move(level) {
    let newX = this.x;
    let newY = this.y;

    switch (this.direction) {
      case "up":
        newY -= 1;
        break;
      case "down":
        newY += 1;
        break;
      case "left":
        newX -= 1;
        break;
      case "right":
        newX += 1;
        break;
    }

    if (level.isWalkable(newX, newY)) {
      this.x = newX;
      this.y = newY;
    } else {
      this.direction = this.getRandomDirection();
    }
  }

  render(ctx, sizeCase) {
    const centerX = this.x * sizeCase + sizeCase / 2;
    const centerY = this.y * sizeCase + sizeCase / 2;
    const radius = sizeCase / 2 - 5;

    // Effet de pulsation
    const pulse = Math.sin(this.animationTime * this.animationSpeed) * 0.15 + 0.85;

    // Glow rouge
    ctx.shadowColor = "#ff0000";
    ctx.shadowBlur = 20;
    
    // Corps principal rouge
    ctx.fillStyle = "#ff0000";
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius * pulse, 0, Math.PI * 2);
    ctx.fill();
    
    // Bordure
    ctx.strokeStyle = "#ff8888";
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // Réinitialiser le shadow
    ctx.shadowBlur = 0;
    
    // Détail interne
    ctx.fillStyle = "#330000";
    ctx.beginPath();
    ctx.arc(centerX, centerY, (radius - 5) * pulse, 0, Math.PI * 2);
    ctx.fill();
  }
}
