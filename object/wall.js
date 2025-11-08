import { GameObject } from './gameobject.js';

import * as exports from '../script/functions.js';
Object.entries(exports).forEach(([name, exported]) => window[name] = exported);
export class Wall extends GameObject {
    constructor(x, y, width, height, color, depth = 1, collision = [true, true, true], ceilbounce = false, togglecollision = true, toggledraw = true) {
        super(x, y, width, height, color, depth, collision, ceilbounce, true, togglecollision, toggledraw);
        this.identifier = "Wall";
    }
}
