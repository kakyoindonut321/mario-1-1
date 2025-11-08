export class SpriteObject {
    constructor(x, y, src, width = 16, height = 16, depth = 1, toggledraw = true) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.sprite = new Image();
        this.src = src;
        this.sprite.src = this.src;
        this.depth = depth;
        this.toggledraw = toggledraw;
        this.identifier = "SpriteObject";
    }
    draw(ctx) {
        ctx.drawImage(this.sprite, this.x, this.y, this.width, this.height);

        // PARALLAX BG!!
        // ctx.drawImage(this.sprite, (this.x + bus.camera.x) / 2, this.y, this.width, this.height);
    }
}
