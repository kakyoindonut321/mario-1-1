import { bus } from "/engine/bus.js";


export class Instance {
    constructor(x, y, width, height, color, depth = 1, toggleupdate = true, togglecollision = true, toggledraw = true) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.color = color;
        this.dx = 0;
        this.dy = 0;
        this.speed = 5;
        this.bx = x + width;
        this.by = y + height;
        this.depth = depth;

        this.toggleupdate = toggleupdate;
        this.togglecollision = togglecollision;
        this.toggledraw = toggledraw;
        this.sequencePaused = false;
        this.identifier = "Instance";
    }

    draw(ctx) {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }

    update(keyState) {

    }

    // tp(tx, ty) {
    //     const relativity = [0, 0];
    //     if (tx[0] == "~") relativity[0] = (tx.length > 1) ? tx.slice(1) : 0;
    //     if (ty[0] == "~") relativity[1] = (ty.length > 1) ? ty.slice(1) : 0;

    //     this.x = (tx[0] == "~") ? this.x + parseFloat(relativity[0]) : tx;
    //     this.y = (ty[0] == "~") ? this.y + parseFloat(relativity[1]) : ty;
    // }

    // coor() {
    //     return [this.x, this.y];
    // }
}

export class InstanceAnimate {
    constructor(x, y, depth = 1, toggleupdate = true, togglecollision = true, toggledraw = true) {
        this.x = x;
        this.y = y;
        this.depth = depth;

        this.toggleupdate = toggleupdate;
        this.togglecollision = togglecollision;
        this.toggledraw = toggledraw;
        this.sequencePaused = false;
        this.identifier = "InstanceAnimate";
    }

    draw(ctx) {}

    update() {}

    destroy() {
        bus.orderedRender.remove(this);
        bus.updateObjects.remove(this);
    }
}

export class InstanceEnemy {
    constructor(x, y, width, height, color, depth = 1, enemytype, toggleupdate = true, togglecollision = true, toggledraw = true) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.color = color;
        this.dx = 0;
        this.dy = 0;
        this.speed = 5;
        this.bx = x + width;
        this.by = y + height;
        this.depth = depth;
        this.enemytype = enemytype;

        this.toggleupdate = toggleupdate;
        this.togglecollision = togglecollision;
        this.toggledraw = toggledraw;
        this.sequencePaused = false;
        this.identifier = "InstanceEnemy";
    }

    draw(ctx) {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }

    update(keyState) {

    }

    // tp(tx, ty) {
    //     const relativity = [0, 0];
    //     if (tx[0] == "~") relativity[0] = (tx.length > 1) ? tx.slice(1) : 0;
    //     if (ty[0] == "~") relativity[1] = (ty.length > 1) ? ty.slice(1) : 0;

    //     this.x = (tx[0] == "~") ? this.x + parseFloat(relativity[0]) : tx;
    //     this.y = (ty[0] == "~") ? this.y + parseFloat(relativity[1]) : ty;
    // }
}

export class InstanceItem {
    constructor(x, y, width, height, color, depth = 1, toggleupdate = true, togglecollision = true, toggledraw = true) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.color = color;
        this.dx = 0;
        this.dy = 0;
        this.speed = 5;
        this.bx = x + width;
        this.by = y + height;
        this.depth = depth;

        this.toggleupdate = toggleupdate;
        this.togglecollision = togglecollision;
        this.toggledraw = toggledraw;
        this.sequencePaused = false;
        this.identifier = "InstanceItem";
    }

    draw(ctx) {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }

    update(keyState) {

    }

    // tp(tx, ty) {
    //     const relativity = [0, 0];
    //     if (tx[0] == "~") relativity[0] = (tx.length > 1) ? tx.slice(1) : 0;
    //     if (ty[0] == "~") relativity[1] = (ty.length > 1) ? ty.slice(1) : 0;

    //     this.x = (tx[0] == "~") ? this.x + parseFloat(relativity[0]) : tx;
    //     this.y = (ty[0] == "~") ? this.y + parseFloat(relativity[1]) : ty;
    // }
}

