import { InstanceAnimate } from '../object/instance.js';
import { bus } from "/engine/bus.js";

import * as exports from '../script/functions.js';
Object.entries(exports).forEach(([name, exported]) => window[name] = exported);

export class CoinToss extends InstanceAnimate {
    constructor(x, y, depth) {
        super(x, y, depth);
        this.coin_sprite = new Image();
        this.coin_velocity = -5;
        this.gravity = 0.3; 
        this.maxheight = amp(3);
        this.initialframe = 0;
        this.initialY = y;
        this.identifier = "CoinToss";
        // this.coin_sprite.src = "../sprite/coin/coin1.png";
    }

    draw(ctx) {
        this.coin_sprite.src = animation_sequence(
        [
            "../sprite/coin/coin1.png",
            "../sprite/coin/coin2.png",
            "../sprite/coin/coin3.png",
            "../sprite/coin/coin4.png",
        ], bus.globalCounter, 5, this.sequencePaused);
                        
        ctx.drawImage(this.coin_sprite, this.x + 4, this.y, 8, 16);
    }

    update() {
        // if (this.initialframe % 6 == 0) {
        //     this.timer -= 1;
        // }

        
        this.y += this.coin_velocity;
        this.coin_velocity += this.gravity;
        this.initialframe += 1;
        if (this.coin_velocity > 0 && this.y > this.initialY) {
            // console.log("ever run?")
            addEffect(new ScoreEffect(this.x, this.initialY - amp(1), 3, "score_2.png"));
            this.destroy();
        }
    }
}


export class BrickBreak extends InstanceAnimate {
    constructor(x, y, depth) {
        super(x, y, depth);
        this.brick_sprite = [new Image(), new Image(), new Image(), new Image()];
        this.brick_velocities = [-4, -3];
        this.gravity = 0.3; 
        this.maxheight = amp(3);
        this.initialframe = 0;
        this.initialY = y;
        this.order = [
            [
            "../sprite/brickbreak/break_top_left.png",
            "../sprite/brickbreak/break_top_right.png",
            "../sprite/brickbreak/break_bottom_right.png",
            "../sprite/brickbreak/break_bottom_left.png",
            ],
            [
            "../sprite/brickbreak/break_bottom_left.png",
            "../sprite/brickbreak/break_top_left.png",
            "../sprite/brickbreak/break_top_right.png",
            "../sprite/brickbreak/break_bottom_right.png",
            ],
            [
            "../sprite/brickbreak/break_bottom_left.png",
            "../sprite/brickbreak/break_top_left.png",
            "../sprite/brickbreak/break_top_right.png",
            "../sprite/brickbreak/break_bottom_right.png",
            ],
            [
            "../sprite/brickbreak/break_bottom_left.png",
            "../sprite/brickbreak/break_top_left.png",
            "../sprite/brickbreak/break_top_right.png",
            "../sprite/brickbreak/break_bottom_right.png",
            ]   
        ];
        this.topY = this.y;
        this.bottomY = this.y;
        this.spreadX = [this.x, this.x, this.x, this.x];
        this.identifier = "BrickBreak";
    }

    draw(ctx) {
        this.brick_sprite[0].src = animation_sequence(this.order[0], bus.globalCounter, 8, this.sequencePaused);   
        ctx.drawImage(this.brick_sprite[0], this.spreadX[0] + 4, this.topY, 8, 8);
        this.brick_sprite[1].src = animation_sequence(this.order[1], bus.globalCounter, 8, this.sequencePaused);   
        ctx.drawImage(this.brick_sprite[1], this.spreadX[1] + 4, this.topY, 8, 8);
        
        this.brick_sprite[2].src = animation_sequence(this.order[2], bus.globalCounter, 8, this.sequencePaused);   
        ctx.drawImage(this.brick_sprite[2], this.spreadX[2] + 4, this.bottomY, 8, 8);
        this.brick_sprite[3].src = animation_sequence(this.order[3], bus.globalCounter, 8, this.sequencePaused);   
        ctx.drawImage(this.brick_sprite[3], this.spreadX[3] + 4, this.bottomY, 8, 8);
    }

    update() {
        // if (this.initialframe % 6 == 0) {
        //     this.timer -= 1;
        // }

        this.spreadX[0] += 0.5;
        this.spreadX[1] -= 0.5;
        this.spreadX[2] += 0.5;
        this.spreadX[3] -= 0.5;

        this.topY += this.brick_velocities[0];
        this.bottomY += this.brick_velocities[1];
        this.brick_velocities[0] += this.gravity;
        this.brick_velocities[1] += this.gravity;
        this.initialframe += 1;
        if (this.topY > bus.mapHeight) {
            // console.log("ever run?")
            this.destroy();
        }
    }
}

export class MarioDead extends InstanceAnimate {
    constructor(x, y, depth) {
        super(x, y, depth);
        this.sprite = new Image();
        this.sprite.src = "../sprite/mario/mario_dead.png";   
        this.velocity = -7;
        this.gravity = 0.3; 
        this.maxheight = amp(3);
        this.initialframe = 0;
        this.initialY = y;
        this.identifier = "MarioDead";
    }

    draw(ctx) {
        ctx.drawImage(this.sprite, this.x, this.y, 16, 16);
    }

    update() {

        // if (this.initialframe % 6 == 0) {
        //     this.timer -= 1;
        // }

        this.y += this.velocity;
        this.velocity += this.gravity;
        this.initialframe += 1;
        if (this.topY > bus.mapHeight) {
            // console.log("ever run?")
            this.destroy();
        }
    }
}


export class SquashedGoomba extends InstanceAnimate {
    constructor(x, y, depth) {
        super(x, y, depth);
        this.sprite = new Image();
        this.sprite.src = "../sprite/enemy/goomba/goomba_squashed.png";
        this.timer = 30;   
        this.identifier = "SquashedGoomba";
    }

    draw(ctx) {
        ctx.drawImage(this.sprite, this.x, this.y, 16, 16);
    }

    update() {
        if (this.timer < 0) {
            this.destroy();
        } else {
            this.timer -= 1;
        }
    }
}

export class FlippedGoomba extends InstanceAnimate {
    constructor(x, y, depth) {
        super(x, y, depth);
        this.sprite = new Image();
        this.sprite.src = "../sprite/enemy/goomba/goombaflipped.png";   
        this.velocity = -4;
        this.gravity = 0.2; 
        this.maxheight = amp(3);
        this.initialframe = 0;
        this.initialY = y;
        this.thrownSpeed = 1;
        this.thrownDir = Math.random() < 0.5 ? -1 : 1;;
        this.identifier = "FlippedGoomba";
    }

    draw(ctx) {
        ctx.drawImage(this.sprite, this.x, this.y, 16, 16);
    }

    update() {

        // if (this.initialframe % 6 == 0) {
        //     this.timer -= 1;
        // }
        this.x += this.thrownSpeed * this.thrownDir;

        this.y += this.velocity;
        this.velocity += this.gravity;
        this.initialframe += 1;
        if (this.topY > bus.mapHeight) {
            // console.log("ever run?")
            this.destroy();
        }
    }
}

export class ScoreEffect extends InstanceAnimate {
    constructor(x, y, depth, srcimage, height = amp(1), speed = -0.5) {
        super(x, y, depth);
        this.sprite = new Image();
        this.src = "../sprite/UI/score/" + srcimage;
        this.sprite.src = this.src;   
        this.velocity = speed;
        this.maxheight = height;
        // this.initialframe = 0;
        this.initialY = y;
        this.identifier = "ScoreEffect";
    }

    draw(ctx) {
        ctx.drawImage(this.sprite, this.x, this.y, 16, 8);
    }

    update() {

        // if (this.initialframe % 6 == 0) {
        //     this.timer -= 1;
        // }

        this.y += this.velocity;
        if (this.y < this.initialY - this.maxheight) {
            // console.log("ever run?")
            this.destroy();
        }
    }
}

export class BigMarioTransition extends InstanceAnimate {
    constructor(x, y, depth, specialcallback) {
        super(x, y, depth);
        this.sprite = new Image();
        this.src = "../sprite/mario/transition/bigmario/" + (bus.player.facingDirection == -1) ? "left" : "right";
        this.sprite.src = this.src;
        this.identifier = "BigMarioTransition";
        this.timer = 60;
        this.specialcallback = specialcallback;
    }

    draw(ctx) {
        let dir = (bus.player.facingDirection == -1) ? "left" : "right";
        this.sprite.src = animation_sequence([
            `../sprite/mario/transition/bigmario/${dir}/mario1.png`,
            `../sprite/mario/transition/bigmario/${dir}/mario2.png`,
            `../sprite/mario/transition/bigmario/${dir}/mario3.png`,
        ], bus.globalCounter, 10, this.sequencePaused);
        ctx.drawImage(this.sprite, this.x, this.y, 16, 32);
    }

    update() {
        this.timer -= 1;
        if (this.timer < 0) {
            this.specialcallback();
            this.destroy();
        }
    }
}

export class SmallMarioTransition extends InstanceAnimate {
    constructor(x, y, depth, specialcallback) {
        super(x, y, depth);
        this.sprite = new Image();
        this.src = "../sprite/mario/transition/bigmario/" + (bus.player.facingDirection == -1) ? "left" : "right";
        this.sprite.src = this.src; 
        this.identifier = "BigMarioTransition";
        this.timer = 60;
        this.specialcallback = specialcallback;
    }

    draw(ctx) {
        let dir = (bus.player.facingDirection == -1) ? "left" : "right";
        this.sprite.src = animation_sequence([
            `../sprite/mario/transition/bigmario/${dir}/mario3.png`,
            `../sprite/mario/transition/bigmario/${dir}/mario2.png`,
            `../sprite/mario/transition/bigmario/${dir}/mario1.png`,
        ], bus.globalCounter, 10, this.sequencePaused);
        ctx.drawImage(this.sprite, this.x, this.y, 16, 32);
    }

    update() {
        this.timer -= 1;
        if (this.timer < 0) {
            this.specialcallback();
            this.destroy();
        }
    }
}

export class SpawnItemSprite extends InstanceAnimate {
    constructor(x, y, depth, item, specialcallback) {
        super(x, y, depth);
        this.sprite = new Image();
        this.src = item;
        this.sprite.src = this.src; 
        this.identifier = "SpawnItemSprite";
        this.vel = 0.5;
        this.initialY = y;
        this.specialcallback = specialcallback;
    }

    draw(ctx) {
        ctx.drawImage(this.sprite, this.x, this.y, 16, 16);
    }

    update() {
        this.y -= this.vel;
        if (this.y < this.initialY - amp(1)) {
            this.specialcallback();
            this.destroy();
        }
    }
}

export class FlagRaise extends InstanceAnimate {
    constructor(x, y, depth) {
        super(x, y, depth);
        this.sprite = new Image();
        this.sprite.src = "../sprite/castle_flag.png";
        this.timer = 1000;
        this.vel = 0.5;
        this.initialY = y;
        this.identifier = "FlagRaise";
    }

    draw(ctx) {
        ctx.drawImage(this.sprite, this.x, this.y, 16, 16);
    }

    update() {
        if (this.y > this.initialY - 8) {
            this.y -= this.vel;
        }

        if (this.timer > 0) {
            this.timer -= 1;
        } else {
            this.destroy();
        }
    }
}