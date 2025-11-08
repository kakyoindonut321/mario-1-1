import { GameObject } from './gameobject.js';

import * as exports from '../script/functions.js';
Object.entries(exports).forEach(([name, exported]) => window[name] = exported);
export class TileObject extends GameObject {
    constructor(x, y, width, height, color, depth = 1, src = "./sprite/wall.png", tiling = false, 
            tilestyle = "repeat", collision = [true, true, true], ceilbounce = false, togglecollision = true, toggledraw = true) {
        super(x, y, width, height, color, depth, collision, ceilbounce, true, togglecollision, toggledraw);
        this.sprite = new Image();
        this.src = src;
        this.sprite.src = this.src;
        this.tile = tiling;
        this.tilestyle = tilestyle;
        this.identifier = "TileObject";
    }

    draw(ctx) { 
        if (!this.tile) {
            ctx.drawImage(this.sprite, this.x, this.y, this.width, this.height);
        } else {
            const pattern = ctx.createPattern(this.sprite, this.tilestyle);
            ctx.fillStyle = pattern;
            ctx.fillRect(this.x, this.y, this.width, this.height);
        }

    }
}
