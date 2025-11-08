import { bus } from "../engine/bus.js";

export class ParallaxBackground {
    constructor(x, y, src, width = 16, height = 16, depth = 1, distance) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.sprite = new Image();
        this.src = src;
        this.sprite.src = this.src;
        this.depth = depth;
        this.distance = distance;
        this.identifier = "ParallaxBackground";
    }

    draw(ctx) {
        // the bigger the this.distance, the slower it follows the camera
        ctx.drawImage(this.sprite, (this.x + bus.camera.x) / this.distance, this.y, this.width, this.height);
    }
}
