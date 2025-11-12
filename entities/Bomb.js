class Bomb extends Entity {
  constructor(x, y, range) {
    super(x, y);
    this.range = range;
    this.timer = GameConfig.BOMB.TIMER;
    this.creationTime = Date.now();
    this.hasExploded = false;
  }

  shouldExplode() {
    return Date.now() - this.creationTime >= this.timer && !this.hasExploded;
  }

  getTimeLeft() {
    return Math.max(0, this.timer - (Date.now() - this.creationTime));
  }

  getProgress() {
    return this.getTimeLeft() / this.timer;
  }

  getBlinkSpeed() { //controle la vitesse de clignotement bombe
    const progress = this.getProgress();
    if (progress > 0.5) return 500;
    if (progress > 0.2) return 200;
    return 100;
  }

  getColor() {
    const progress = this.getProgress();
    const elapsed = Date.now() - this.creationTime;
    const blink = Math.floor(elapsed / this.getBlinkSpeed()) % 2 === 0;

    if (progress > 0.5) return blink ? "#9370DB" : "#7B68EE"; 
    if (progress > 0.2) return blink ? "#FF8C00" : "#FFA500";
    return blink ? "#FF0000" : "#FF4500";
  }

  render(ctx, sizeCase) {
    const pos = this.getPixelPosition(sizeCase);
    const color = this.getColor();
    const elapsed = Date.now() - this.creationTime;
    const blink = Math.floor(elapsed / this.getBlinkSpeed()) % 2 === 0;

    //corps bombe
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(pos.centerX, pos.centerY, sizeCase / 3, 0, Math.PI * 2);
    ctx.fill();

    //effet lueur
    ctx.shadowColor = color;
    ctx.shadowBlur = 15;
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.shadowBlur = 0;

    //meche
    if (blink) {
      ctx.fillStyle = "#FFD700";
      ctx.beginPath();
      ctx.arc(pos.centerX, pos.y + sizeCase / 4, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    //compteur
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 14px 'Courier New'";
    ctx.textAlign = "center";
    ctx.fillText(Math.ceil(this.getTimeLeft() / 1000), pos.centerX, pos.centerY + 5);
  }
}
