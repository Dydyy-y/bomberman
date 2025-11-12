class Entity {
    constructor(x, y) {
        this.x = x; 
        this.y = y;
        this.isActive = true;
    }

    update(deltaTime, game) {
    }

    render(ctx, sizeCase) {
    }

    isAt(x, y) {    //verifie si l'entite est en x,y
        return this.x === x && this.y === y;
    }

    getPixelPosition(sizeCase) {
        return {
            x: this.x * sizeCase,
            y: this.y * sizeCase,
            centerX: this.x * sizeCase + sizeCase / 2,
            centerY: this.y * sizeCase + sizeCase / 2
        };
    }

    collidesWith(other) {
        return this.x === other.x && this.y === other.y;
    }
}
