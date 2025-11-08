export class Tile {
    constructor(x, y, src, width = 16, height = 16, depth = 1, toggledraw = true) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.sprite = new Image();
        this.src = src;
        this.sprite.src = this.src;
        this.depth = depth;
        this.toggledraw = true;
        this.identifier = "Tile";
    }

    draw(ctx) {
        ctx.drawImage(this.sprite, this.x, this.y, this.width, this.height);
    }
}
