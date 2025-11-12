class Wall extends Entity {
    constructor(x, y, destructible) {
        super(x, y);
        this.destructible = destructible;
    }
 
    render(ctx, sizeCase) {
        if (this.destructible) {
            ctx.fillStyle = '#8B4513';
        } else {
            ctx.fillStyle = '#2c3e50';
        }

        ctx.fillRect(
            this.x * sizeCase,
            this.y * sizeCase,
            sizeCase,
            sizeCase
        );
    }
}
