import { Instance } from './instance.js';
import { bus } from '../engine/bus.js';

export class GameObject extends Instance {
    constructor(x, y, width, height, color, depth = 1, collision = [true, true, true], ceilbounce = false, 
            toggleupdate = true, togglecollision = true, toggledraw = true) {
        super(x, y, width, height, color, depth, toggleupdate, togglecollision, toggledraw);
        this.dx = 0;
        this.dy = 0;
        this.ceilbounce = false;
        if (collision == "none") {
            this.wallcol = false;
            this.ceilcol = false;
            this.floorcol = false;
        } else if (collision == "all") {
            this.wallcol = true;
            this.ceilcol = true;
            this.floorcol = true;
        } else {
            this.wallcol = collision[0];
            this.ceilcol = collision[1];
            this.floorcol = collision[2];
        }
        this.identifier = "GameObject";
        this.interactible = true;
    }

    update(keyState) {

    }
}