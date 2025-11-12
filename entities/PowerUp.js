class PowerUp extends Entity {
  constructor(x, y, type) {
    super(x, y);
    this.type = type;
    this.animationTime = 0;
    this.config = this.getConfig();
  }

  getConfig() {
    const configs = {
      speed: { color: GameConfig.COLORS.POWERUP_CYAN, symbol: "⚡" },
      bomb: { color: GameConfig.COLORS.POWERUP_YELLOW, symbol: "💣" },
      range: { color: GameConfig.COLORS.POWERUP_MAGENTA, symbol: "🔥" },
    };
    return configs[this.type] || configs.speed;
  }

  update(deltaTime) {
    this.animationTime += 0.1;
  }

  render(ctx, sizeCase) {
    const pos = this.getPixelPosition(sizeCase);
    const size = sizeCase / 2 - 5;
    const pulse = Math.sin(this.animationTime) * 0.2 + 0.8;

    // Effet de lueur
    ctx.shadowColor = this.config.color;
    ctx.shadowBlur = 15 * pulse;

    // Carré
    ctx.fillStyle = this.config.color;
    ctx.fillRect(pos.centerX - size / 2, pos.centerY - size / 2, size, size);

    // Bordure
    ctx.strokeStyle = "#000";
    ctx.lineWidth = 2;
    ctx.strokeRect(pos.centerX - size / 2, pos.centerY - size / 2, size, size);
    ctx.shadowBlur = 0;

    // Symbole
    ctx.font = `${size * 0.8}px Arial`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(this.config.symbol, pos.centerX, pos.centerY);
  }
}
